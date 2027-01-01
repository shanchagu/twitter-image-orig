# X/Twitter 图片默认原图（twitter-image-orig）

在浏览器里对 X/Twitter 图片执行「右键 → 在新标签页中打开图片」时，自动把图片地址里的
`name=large` / `name=medium` / `name=small` 等参数改成 `name=orig`，直接加载原图。

```text
https://pbs.twimg.com/media/N2AB?format=jpg&name=large
→ https://pbs.twimg.com/media/N2AB?format=jpg&name=orig
```

只处理 `pbs.twimg.com/media/` 下的图片导航，不会替换 X 信息流里的缩略图。
兼容旧式地址 `/media/xxxx.jpg:large`，会转换为 `?format=jpg&name=orig`。

## 安装（Firefox，推荐）

1. 从 [Releases](https://github.com/shanchagu/twitter-image-orig/releases) 下载已签名的
   `twitter-image-orig-firefox-1.0.1.xpi`。
2. Firefox 打开 `about:addons` → 右上齿轮 → 「从文件安装附加组件…」，选择该 `.xpi`。
3. 安装后重启浏览器依然有效。要求 Firefox 142 及以上。

> 该扩展以 unlisted（自行分发）方式在 addons.mozilla.org 签名，不会自动更新；
> 有新版本时需手动下载新的 `.xpi` 安装。

验证：右键图片 → 「在新标签页中打开图片」，新标签页地址应带 `name=orig`。

## 其他安装方式

### 油猴脚本（Firefox / Chrome / Edge 通用）

文件：[twitter-image-orig.user.js](./twitter-image-orig.user.js)

1. 安装 Tampermonkey 或 Violentmonkey。
2. 打开扩展管理面板 → 添加新脚本，粘贴该文件全部内容并保存（Ctrl+S）。
3. 脚本匹配 `https://pbs.twimg.com/media/*`，在图片页刚开始加载时用
   `location.replace()` 跳转到原图地址。

### Chrome / Edge 扩展（开发者模式）

目录：[extension](./extension)

1. 打开 `chrome://extensions`（Edge 为 `edge://extensions`），开启「开发者模式」。
2. 点击「加载已解压的扩展程序」，选择 `extension` 文件夹。

### Firefox 临时加载（重启后失效）

1. 打开 `about:debugging#/runtime/this-firefox` → 「临时载入附加组件」。
2. 选中 [extension-firefox/manifest.json](./extension-firefox/manifest.json)
   **文件本身**，不是外层文件夹。

## 工作原理

扩展监听顶层导航 `webNavigation.onBeforeNavigate`：当新标签页即将打开
`pbs.twimg.com/media/` 图片且 `name` 参数不是 `orig` 时，用 `tabs.update`
把标签页地址更新为 `name=orig` 版本；已经是 `orig` 时不做任何事，避免循环刷新。

## 权限说明

- `webNavigation`、`tabs`：仅用于监听并改写图片标签页的导航地址。
- 主机权限仅 `https://pbs.twimg.com/*`。
- manifest 声明 `data_collection_permissions: none`：不收集任何数据。

## 自行打包与签名（Firefox）

1. 把 `extension-firefox/` 里的 `manifest.json` 和 `background.js` 打包为 zip，
   两个文件必须位于压缩包根目录。
2. 在 [AMO Developer Hub](https://addons.mozilla.org/developers/) 提交，
   分发方式选「On your own site / unlisted（自己分发）」，上传 zip。
   unlisted 走自动校验签名，不做公开上架的人工编辑审核。
3. 自动签名完成后下载 `.xpi`，按上文方法安装。

注意 add-on ID（GUID）与版本号：

- 本仓库扩展已在 AMO 签名，`gecko.id` 与原作者的 AMO 记录绑定。
  **原作者更新**：在 Developer Hub 打开已有扩展上传新版本（版本号须高于
  1.0.1），不要重新「提交新扩展」——同一 GUID 重复提交会报
  「Duplicate add-on ID found」。
- **克隆后用自己的账号签名**：先修改或删除
  `browser_specific_settings.gecko.id`，沿用他人 GUID 会被拒绝。
- 「重复」审核主要针对公开上架（listed）时照搬他人扩展的代码/名称；
  功能相似、或自己代码的 unlisted 自分发签名不受此限制。

## 不生效时检查

- 打开图片后地址栏若不是 `pbs.twimg.com/media/...`，说明该图片不在处理范围内。
- 扩展需在扩展页面确认已启用；无痕窗口默认不启用扩展。
- 油猴方案需确认脚本已启用，且 Tampermonkey 有权限访问 `pbs.twimg.com`。
- 原图可能很大，首次加载比缩略图慢属正常现象。

## 许可证

[MIT](./LICENSE)
