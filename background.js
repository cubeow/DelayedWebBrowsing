// Listen for changes to the browser history state (URL changes in SPAs)
chrome.webNavigation.onHistoryStateUpdated.addListener((details) => {
  // Send a message to the active tab to trigger the delay
  chrome.tabs.sendMessage(details.tabId, { action: "url_changed" }).catch(() => {
     // Fails silently if the content script hasn't fully loaded yet, 
     // which is fine since the initial load will catch it anyway.
  });
});