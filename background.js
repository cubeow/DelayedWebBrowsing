// Listen for changes to the browser history state (URL changes in SPAs)
chrome.webNavigation.onHistoryStateUpdated.addListener((details) => {
  chrome.tabs.sendMessage(details.tabId, { action: "trigger_delay" }).catch(() => {});
});