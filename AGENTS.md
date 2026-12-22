# FocusMask - 本地网页过滤与模糊扩展
Vue 3 + TypeScript + Vite + Manifest V3

- src/popup、src/options 实现弹窗和设置页。
- src/shared 提供跨入口组件、协议和文案。
- src/background 保存配置并转发页面命令。
- src/content 向网页注入选择器和模糊控件。
- popup、options 提供 HTML 入口。
- public/manifest.json 声明权限与入口。
- scripts/build.mjs 生成图标并构建 dist。
- pnpm run package 校验后写入 release。
- tests 存放单元测试和浏览器验收脚本。
- doc 存放产品、隐私与验收记录。
- 版本同步修改 package.json、清单和 src/shared/version.ts。
