// Forwards keyboard shortcut commands to the Amazon Music tabs, wherever they
// are, so the shortcut works no matter which Chrome window has focus.
const PLAYER_URLS = ["https://music.amazon.co.jp/*", "https://music.amazon.com/*"];

chrome.commands.onCommand.addListener(async (command) => {
  const tabs = await chrome.tabs.query({ url: PLAYER_URLS });
  await Promise.allSettled(
    tabs.map((tab) => chrome.tabs.sendMessage(tab.id, { type: "volume-command", command })),
  );
});
