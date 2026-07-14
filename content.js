let isDelaying = false;

function triggerDelay() {
  // Prevent duplicate overlays if triggered multiple times quickly
  if (isDelaying) return;
  isDelaying = true;

  // Create the full-screen overlay
  const overlay = document.createElement('div');
  overlay.id = 'five-second-delay-overlay';
  
  // Style the overlay
  Object.assign(overlay.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100vw',
    height: '100vh',
    backgroundColor: '#ffffff',
    zIndex: '2147483647', // Stay on top of everything
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'sans-serif',
    color: '#333',
    userSelect: 'none'
  });

  const message = document.createElement('h1');
  message.innerText = 'Loading delayed...';
  overlay.appendChild(message);

  const countdownText = document.createElement('h2');
  overlay.appendChild(countdownText);

  // Disable scrolling
  const originalOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';

  document.documentElement.appendChild(overlay);

  // 5-second countdown
  let timeLeft = 5;
  countdownText.innerText = timeLeft;

  const interval = setInterval(() => {
    timeLeft--;
    if (timeLeft > 0) {
      countdownText.innerText = timeLeft;
    } else {
      clearInterval(interval);
      overlay.remove();
      document.documentElement.style.overflow = originalOverflow; // Restore scrolling
      isDelaying = false;
    }
  }, 1000);
}

// 1. Trigger immediately on initial page load
triggerDelay();

// 2. Listen for messages from background.js (for URL changes in SPAs like YouTube)
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "trigger_delay") {
    triggerDelay();
  }
});

// 3. NEW: Trigger when the user switches back to this tab
document.addEventListener("visibilitychange", () => {
  // Check if the tab just became visible to the user
  if (document.visibilityState === "visible") {
    triggerDelay();
  }
});