let isDelaying = false;

function triggerDelay() {
  // Prevent multiple overlays if triggered rapidly
  if (isDelaying) return;
  isDelaying = true;

  // Create the full-screen overlay
  const overlay = document.createElement('div');
  overlay.id = 'five-second-delay-overlay';
  
  // Style the overlay to cover everything
  Object.assign(overlay.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100vw',
    height: '100vh',
    backgroundColor: '#ffffff',
    zIndex: '2147483647', // Maximum possible z-index to stay on top
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'sans-serif',
    color: '#333'
  });

  const message = document.createElement('h1');
  message.innerText = 'Loading delayed...';
  overlay.appendChild(message);

  const countdownText = document.createElement('h2');
  overlay.appendChild(countdownText);

  // Hide the scrollbar so the user can't scroll while waiting
  const originalOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';

  // Attach the overlay to the HTML document
  document.documentElement.appendChild(overlay);

  // 5-second countdown timer
  let timeLeft = 5;
  countdownText.innerText = timeLeft;

  const interval = setInterval(() => {
    timeLeft--;
    if (timeLeft > 0) {
      countdownText.innerText = timeLeft;
    } else {
      clearInterval(interval);
      overlay.remove(); // Remove the white screen
      document.documentElement.style.overflow = originalOverflow; // Restore scrolling
      isDelaying = false;
    }
  }, 1000);
}

// 1. Trigger the delay immediately when a new page loads
triggerDelay();

// 2. Listen for messages from the background script for in-page URL changes
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "url_changed") {
    triggerDelay();
  }
});