chrome.action.onClicked.addListener(async (tab) => {
    if (tab.url.startsWith("https://music.youtube.com")) {
        await chrome.scripting.executeScript({
            target: {tabId: tab.id},
            files: ["makeBackup.js"],
        });
    }
});