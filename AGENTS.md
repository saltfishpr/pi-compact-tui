# AGENTS.md

## 开发约定与 Gotchas

- **单包结构**：非 pnpm workspace monorepo，不要在 `packages/*` 下创建独立 `package.json`；TypeScript 由 pi 通过 jiti 直接加载，无需构建产物。
- **扩展注册**：新增扩展按字母序注册到 `package.json` 的 `pi.extensions`；`packages/pi-common/` 为内部共享模块，不注册为扩展。
- **复用公共模块**：配置读写、滚动日志、模型解析与通用 TUI 组件优先复用 `packages/pi-common/index.ts`，避免在各扩展内重复实现。
- **`StringEnum` 来源**：定义工具参数时必须从 `packages/pi-common` 导入 `StringEnum`（搭配 `typebox`），不要从 `@earendil-works/pi-ai` 导入，否则 `typebox` 在 `tsc` 下类型推断会失败。
- **依赖归类**：pi 宿主提供的包（`@earendil-works/pi-*`、`typebox`）只放 `peerDependencies` 和 `devDependencies`，不要放 `dependencies`。

## README 规范

`README.md` 与 `README.zh.md` 同步维护，面向插件使用者而非开发者：

- 每个扩展只说明：**做什么**、**如何配置**（路径、示例、字段）。
- 内部实现、类型系统、依赖关系与代码结构不写入 README。
- 安装与启用保持最短路径，不重复 pi 官方文档。

## 参考文档

优先查阅已安装的 `pi-coding-agent` 文档（位于 `node_modules`）：

- `node_modules/@earendil-works/pi-coding-agent/docs/extensions.md` — Extension API、生命周期、命令、工具与自定义 UI。
- `node_modules/@earendil-works/pi-coding-agent/docs/tui.md` — `@earendil-works/pi-tui` 组件、自定义编辑器与 footer。
- `node_modules/@earendil-works/pi-coding-agent/docs/session-format.md` — session 格式与 `SessionManager`。
- `node_modules/@earendil-works/pi-coding-agent/docs/packages.md` — pi package 扩展入口与依赖约定。

核对未公开行为或具体类型时，直接查看运行时声明与实现：

- `node_modules/@earendil-works/pi-coding-agent/dist/index.d.ts`
- `node_modules/@earendil-works/pi-coding-agent/dist/core/extensions/{types,loader,runner}.{d.ts,js}`
- `node_modules/@earendil-works/pi-coding-agent/dist/modes/interactive/interactive-mode.{d.ts,js}`
- `node_modules/@earendil-works/pi-coding-agent/dist/core/session-manager.{d.ts,js}`
