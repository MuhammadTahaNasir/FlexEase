console.log('FlexHelper background service worker running');

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete' && tab.url && tab.url.includes('https://flexstudent.nu.edu.pk/Login')) {
        chrome.storage.local.get(['rollNo', 'password'], (data) => {
            if (data.rollNo && data.password) {
                chrome.tabs.sendMessage(tabId, { rollNo: data.rollNo, password: data.password });
            }
        });
    }
});