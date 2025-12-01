function setVideoSpeed(speed) {
  const videos = document.querySelectorAll("video");
  videos.forEach(video => {
    video.playbackRate = speed;
  });
}

// Listen for messages from popup.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "setSpeed") {
    setVideoSpeed(request.speed);
    sendResponse({status: "ok", speed: request.speed});
  }
});
