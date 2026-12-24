# shared/
> L2 | Parent: ../../AGENTS.md

- theme.ts 按显示模式同步根节点配色。自动模式监听系统变化。
- theme.css 为扩展页面和网页内控件提供浅色、深色变量。
- app.css 定义弹窗和设置页的布局、控件与反馈样式。
- ModeSwitch.vue 渲染模式图标和开关，向父级发送 change。
- CustomSelect.vue 提供支持键盘操作的下拉选择。
- useAction.ts 阻止重复写入，刷新快照并显示结果。
- bridge.ts 发送扩展消息，校验版本并同步语言和显示模式。
- version.ts 提供扩展版本。
- useLanguage.ts 提供响应式翻译、语言和显示模式选项。
- i18n.ts 提供中英文文案和错误翻译。
- origin.ts 规范化网站来源并生成授权模式。
- types.ts 定义消息协议、配置类型和默认值。

[PROTOCOL]: Update this header on change, then check AGENTS.md
