document.getElementById("apply").addEventListener("click", () => {
  const speed = parseFloat(document.getElementById("speed").value);

  chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
    chrome.scripting.executeScript({
      target: {tabId: tabs[0].id},
      files: ["content.js"]
    }, () => {
      chrome.tabs.sendMessage(tabs[0].id, {action: "setSpeed", speed: speed});
    });
  });
});
