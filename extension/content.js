// Applies volume commands from the service worker to the Amazon Music player.
(() => {
  const STEP = 0.05;
  const DEFAULT_UNMUTE_VOLUME = 0.2;
  const SLIDER_SELECTOR = 'input[data-testid="VolumeSlider_RangeInput"]';

  const clamp = (v) => Math.min(1, Math.max(0, Math.round(v * 100) / 100));

  // Volume to restore on unmute. Mute is implemented as "slider to 0" so the
  // player UI always shows the real volume.
  let volumeBeforeMute = null;

  const nextVolume = (action, current) => {
    if (action === "toggle-mute") {
      if (current > 0) {
        volumeBeforeMute = current;
        return 0;
      }
      const restored = volumeBeforeMute ?? DEFAULT_UNMUTE_VOLUME;
      volumeBeforeMute = null;
      return restored;
    }
    volumeBeforeMute = null;
    return clamp(current + (action === "volume-up" ? STEP : -STEP));
  };

  const label = (action, volume) =>
    action === "toggle-mute" && volume === 0 ? "Muted" : `Volume ${Math.round(volume * 100)}%`;

  // Drive the player's own volume slider so its state (and UI) stays in sync.
  // The player is a React app, so set the value through the native setter and
  // dispatch the events React listens to.
  const setSlider = (slider, volume) => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(slider, String(volume));
    slider.dispatchEvent(new Event("input", { bubbles: true }));
    slider.dispatchEvent(new Event("change", { bubbles: true }));
  };

  const apply = (action) => {
    const slider = document.querySelector(SLIDER_SELECTOR);
    if (slider) {
      const volume = nextVolume(action, Number(slider.value));
      setSlider(slider, volume);
      return label(action, volume);
    }
    // Fallback when the slider is not rendered: set the media element directly.
    const media = [...document.querySelectorAll("audio, video")];
    if (media.length === 0) return null;
    const volume = nextVolume(action, media[0].muted ? 0 : media[0].volume);
    media.forEach((m) => {
      m.volume = volume;
      m.muted = false;
    });
    return label(action, volume);
  };

  let toast;
  let hideTimer;
  const showToast = (text) => {
    if (!toast) {
      toast = document.createElement("div");
      Object.assign(toast.style, {
        position: "fixed",
        top: "16px",
        left: "50%",
        transform: "translateX(-50%)",
        padding: "6px 14px",
        borderRadius: "8px",
        background: "rgba(0, 0, 0, 0.75)",
        color: "#fff",
        font: "13px -apple-system, sans-serif",
        zIndex: "2147483647",
        pointerEvents: "none",
      });
      document.documentElement.appendChild(toast);
    }
    toast.textContent = text;
    toast.style.display = "block";
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => (toast.style.display = "none"), 1000);
  };

  chrome.runtime.onMessage.addListener((message) => {
    if (message?.type !== "volume-command") return;
    showToast(apply(message.command) ?? "No player found");
  });
})();
