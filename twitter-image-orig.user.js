// ==UserScript==
// @name         X/Twitter 图片默认原图 (name=orig)
// @name:zh-CN   X/Twitter 图片默认原图 (name=orig)
// @namespace    local.twitter-image-orig
// @version      1.0.0
// @description  在浏览器新标签页打开 X/Twitter 图片时，自动把 URL 的 name 参数改为 orig，默认加载原图。
// @match        https://pbs.twimg.com/media/*
// @run-at       document-start
// @grant        none
// @noframes
// ==/UserScript==

(function () {
  'use strict';

  const PERCENT_ENCODE = (value) => encodeURIComponent(value);
  const url = new URL(location.href);

  if (url.hostname !== 'pbs.twimg.com' || !url.pathname.startsWith('/media/')) {
    return;
  }

  // 已经是原图就不再跳转，避免循环刷新。
  if (url.searchParams.get('name') === 'orig') {
    return;
  }

  // 兼容旧式地址：/media/xxxx.jpg 或 /media/xxxx.jpg:large
  const legacy = url.pathname.match(/^\/media\/([^/]+?)\.(jpe?g|png|webp|gif|avif)(?::\w+)?$/i);
  if (legacy) {
    const format = legacy[2].toLowerCase() === 'jpeg' ? 'jpg' : legacy[2].toLowerCase();
    location.replace(
      `${url.origin}/media/${legacy[1]}?format=${PERCENT_ENCODE(format)}&name=orig`
    );
    return;
  }

  url.searchParams.set('name', 'orig');
  location.replace(url.href);
})();
