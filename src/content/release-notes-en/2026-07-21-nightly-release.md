---
title: "Token savings with Evidence Cards, observability, and goal tracking for complex tasks"
---

# Nightly build · 2026-07-21

## ✨ New features

- Added Evidence Cards, which append evidence to model requests. The project estimates potential savings of over 80% of input tokens and 40% of tool calls on SWE and TerminalBench. Enable the feature separately in CLI or desktop Task settings. It is off by default.
- Added OpenTelemetry integration. Configure it in Settings to trace and analyze OpenDesk activity.
- Track a task goal with `/goal` in the CLI or **Create goal** on Desktop. OpenDesk checks progress throughout the task and requires the agent to continue until the goal is complete.
- Task lists load on demand to reduce memory use.
- Added Ark Agent Plan to the provider list.
- Use `--resume` in the CLI to continue an existing task after an interruption.

## 🐞 Improvements and fixes

- Fixed intermittent upgrade failures and TTY interaction in shellExec.
- Fixed MCP server connection failures caused by long-lived worker fetch connections.
- The MCP list now keeps its scroll position when refreshed.
- Fixed inline `@` file search rendering on Windows.
- Filtered shell-init getcwd warnings on HarmonyOS PCs.
- Skill tests now accept a configurable timeout and wait indefinitely by default. The CLI can filter and list mounted skills.
- Prevented reinstalling a skill that is already present from a registry.
- Fixed focus capture by `/context` in the CLI and improved task-view performance with incremental rendering.
- Fixed PDF parsing in the CLI on HarmonyOS PCs.
- Fixed incorrect edits when CLI editFile received an empty oldString.
- Fixed truncated desktop browser snapshots caused by mishandling the null character (`\0`).
- Fixed incorrect rendering on some websites while the task browser view was initializing.
- Desktop now filters HTTP headers for encoding issues to prevent malformed requests from crashing the app.
- Collapse the desktop sidebar to a narrow strip of shortcuts. OpenDesk remembers the sidebar width.

## Downloads

**CLI**: Run `npm i -g "@bitclub.ai/opendesk-cli@0.2.0-nightly-20260721"` in a terminal to install, or enter `/upgrade` in OpenDesk to update.

**Desktop**
- [Windows x86 installer](https://download.bitclub.ai/build/nightly/win/opendesk-win-x86-0.2.0-nightly-20260721.msi)
- [HarmonyOS package](https://download.bitclub.ai/build/nightly/ohos/opendesk-ohos-0.2.0-nightly-20260721.hap)
- [macOS installer (Apple silicon)](https://download.bitclub.ai/build/nightly/darwin/opendesk-darwin-0.2.0-nightly-20260721.dmg)

Sign the HarmonyOS package using [DevEco Studio](http://developer.huawei.com/consumer/cn/deveco-studio/) or [Auto-installer](https://github.com/likuai2010/auto-installer/) before installing it.
