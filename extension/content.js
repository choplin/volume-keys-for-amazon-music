// Volume shortcuts for the Amazon Music web player, matching YouTube Music:
//   "=" volume up, "-" volume down, "m" toggle mute.
(() => {
  const STEP = 0.05;

  const isEditable = (el) =>
    el instanceof HTMLElement &&
    (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));

  const mediaElements = () => [...document.querySelectorAll("audio, video")];

  const actionFor = (event) => {
    if (event.code === "Equal" || event.key === "=" || event.key === "+") return "up";
    if (event.code === "Minus" || event.key === "-") return "down";
    if (event.code === "KeyM" || event.key === "m" || event.key === "M") return "mute";
    return null;
  };

  const apply = (action, media) => {
    if (action === "mute") {
      const muted = !media.some((m) => m.muted);
      media.forEach((m) => (m.muted = muted));
      return muted ? "Muted" : `Volume ${Math.round(media[0].volume * 100)}%`;
    }
    const delta = action === "up" ? STEP : -STEP;
    const next = Math.min(1, Math.max(0, media[0].volume + delta));
    media.forEach((m) => {
      m.volume = next;
      m.muted = false;
    });
    return `Volume ${Math.round(next * 100)}%`;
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

  window.addEventListener(
    "keydown",
    (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditable(event.target)) return;
      const action = actionFor(event);
      if (!action) return;
      const media = mediaElements();
      if (media.length === 0) {
        showToast("No player found");
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      showToast(apply(action, media));
    },
    true,
  );
})();
