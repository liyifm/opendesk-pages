---
title: "Tool-call loop prevention and more task and display settings"
summary: "Reasoning bubbles, protection against repeated tool calls, lighter CLI dependencies, a TUI migration, and stability fixes."
---

# Nightly build · 2026-07-14

## ✨ New features

- Turn automatic task naming and completion checks on or off in Task settings. Turning them off can improve KV-cache reuse and response times for local and edge models.
- Global network settings support the system proxy, a custom proxy, and an option to skip SSL certificate verification.
- Added duplicate-call detection and call-count limits to stop repeated tool-call loops.
- Desktop can display reasoning inline or in expandable, collapsible bubbles.

## 🐞 Improvements and fixes

- Each task can switch workspaces independently of other tasks and the global default.
- Fixed tool discovery for MCP servers using SSE.
- Fixed a webFetch crash when a website returned an out-of-range HTTP status code.
- Fixed incorrect merging when a model API returned several tool calls with the same index in one request.
- Fixed recognition of reasoning blocks marked with `</think>` in CLI model output.
- Migrated the CLI TUI dependency from @mariozechner/pi-tui to @earendil-works/pi-tui to improve rendering performance.
- Fixed search failures caused by certificate validation in some CLI proxy environments.
- The OpenCode-compatible CLI service supports custom tool-call rendering.
- Fixed PowerShell path detection and missing path environment variables on Desktop. Systems without PowerShell no longer report an error.
- Fixed incorrect disk information on recent Windows 11 versions.
- Fixed garbled PowerShell output caused by incorrect UTF-8 decoding on Desktop.
- Reduced flicker when Desktop renders PowerShell, Zsh, and Bash tool calls.
- Removed several desktop CSS animations to reduce CPU use.
- The desktop AI file system deletes items in batches to keep the interface responsive during scans.

## Downloads

**CLI**: Run `npm i -g "@bitclub.ai/opendesk-cli@0.2.0-nightly-20260714"` in a terminal to install, or enter `/upgrade` in OpenDesk to update.

**Desktop**
- [Windows x86 installer](https://download.bitclub.ai/build/nightly/win/opendesk-win-x86-0.2.0-nightly-20260714.msi)
- [HarmonyOS package](https://download.bitclub.ai/build/nightly/ohos/opendesk-ohos-0.2.0-nightly-20260714.hap)
- [macOS installer (Apple silicon)](https://download.bitclub.ai/build/nightly/darwin/opendesk-darwin-0.2.0-nightly-20260714.dmg)

Sign the HarmonyOS package using [DevEco Studio](http://developer.huawei.com/consumer/cn/deveco-studio/) or [Auto-installer](https://github.com/likuai2010/auto-installer/) before installing it.
