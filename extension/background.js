'use strict';

const MEDIA_PREFIX = 'https://pbs.twimg.com/media/';

function toOrig(rawUrl) {
  let url;
  try {
    url = new URL(rawUrl);
  } catch {
    return null;
  }

  if (!url.href.startsWith(MEDIA_PREFIX)) {
    return null;
  }

  if (url.searchParams.get('name') === 'orig') {
    return null;
  }

  // 兼容旧式地址：/media/xxxx.jpg 或 /media/xxxx.jpg:large
  const legacy = url.pathname.match(/^\/media\/([^/]+?)\.(jpe?g|png|webp|gif|avif)(?::\w+)?$/i);
  if (legacy) {
    const format = legacy[2].toLowerCase() === 'jpeg' ? 'jpg' : legacy[2].toLowerCase();
    return `${url.origin}/media/${legacy[1]}?format=${encodeURIComponent(format)}&name=orig`;
  }

  url.searchParams.set('name', 'orig');
  return url.href;
}

chrome.webNavigation.onBeforeNavigate.addListener(
  (details) => {
    if (details.frameId !== 0) {
      return;
    }

    const target = toOrig(details.url);
    if (!target || target === details.url) {
      return;
    }

    chrome.tabs.update(details.tabId, { url: target }, () => {
      // 忽略标签页在此期间被关闭时产生的错误。
      void chrome.runtime.lastError;
    });
  },
  { url: [{ hostEquals: 'pbs.twimg.com' }] }
);
