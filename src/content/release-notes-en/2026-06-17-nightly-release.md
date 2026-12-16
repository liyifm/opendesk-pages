---
title: "MCP Registry, memory, and the AI file system"
---

# Nightly build · 2026-06-17

## ✨ New features

- Chat and embedding models now use separate validation strategies.
- Failed model requests retry with exponential backoff. You can switch models during a retry.
- Unchanged files already in context are no longer read repeatedly. This reduced token use by about 20% in terminal-bench testing.
- Start an HTTP service with `opendesk serve` to integrate OpenDesk into other agent apps. This release supports the OpenCode server protocol.
- Desktop can install MCP servers from OpenHarmony Matrix and ModelScope through MCP Registry.
- Manage your personal profile, workspace memory, and global facts from the memory panel in the lower-left corner of Desktop.
- Select local directories for the AI file system. It chunks and indexes file content using embeddings, then retrieves relevant files when answering questions.
- Desktop distinguishes agent-created internal tasks from user-created tasks. Internal tasks are visible only in developer mode.

## 🐞 Improvements and fixes

- Fixed CLI and desktop crashes when deleting a model used in an existing conversation.
- Disabled Node.js JIT compilation on HarmonyOS to avoid crashes under platform security restrictions.
- Select hidden directories in the desktop workspace picker.
- Fixed keyboard focus navigation with Tab in the desktop browser.
- Reduced desktop startup time by splitting CSS and optimizing resource loading.
- Fixed failed imports in the desktop skill analysis panel and added support for additional skill ZIP layouts.
- Fixed model reachability checks with custom HTTP headers on Desktop.
- Improved dark-mode rendering on Desktop.
- Fixed duplicate Quit buttons on the HarmonyOS PC status bar icon.

## Downloads

**CLI**: Run `npm i -g "@bitclub.ai/opendesk-cli@0.2.0-nightly-20260617"` in a terminal to install, or enter `/upgrade` in OpenDesk to update.

**Desktop**
- [Windows x86 installer](https://download.bitclub.ai/build/nightly/win/opendesk-win-x86-0.2.0-nightly-20260617.msi)
- [HarmonyOS package](https://download.bitclub.ai/build/nightly/ohos/opendesk-ohos-0.2.0-nightly-20260617.hap)
- [macOS installer (Apple silicon)](https://download.bitclub.ai/build/nightly/darwin/opendesk-darwin-0.2.0-nightly-20260617.dmg)

Sign the HarmonyOS package using [DevEco Studio](http://developer.huawei.com/consumer/cn/deveco-studio/) or [Auto-installer](https://github.com/likuai2010/auto-installer/) before installing it.
