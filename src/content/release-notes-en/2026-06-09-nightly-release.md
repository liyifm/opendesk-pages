---
title: "Remote node execution, separate windows, and dark mode"
---

# Nightly build · 2026-06-09

## ✨ New features

- Run file operations and shell commands on a node. The [headless node example](https://gitcode.com/openharmony-robot/OpenDesk/blob/main/docs/examples/node/node_headless.py) can run inside the Fusion Development Engine on a HarmonyOS PC, providing commands and libraries unavailable to native apps.
- Configure the node gateway’s listening address and port in Settings.
- Right-click a desktop app icon to open it in a separate window.
- Desktop follows the system color theme and switches dark mode automatically.

## 🐞 Improvements and fixes

- Tool-call recovery corrects common misspellings from DeepSeek V4 and Qwen 3.5/3.6 models.
- Fixed HTTP 400 errors from empty tool-call arguments.
- Fixed natural-language skill installation. Ask the agent to search major skill marketplaces and install a skill during a conversation.
- Fixed occasional skill removal failures caused by path-name collisions.

## Downloads

**CLI**: Run `npm i -g "@bitclub.ai/opendesk-cli@0.2.0-nightly-20260609"` in a terminal to install, or enter `/upgrade` in OpenDesk to update.

**Desktop**
- [Windows x86 installer](https://download.bitclub.ai/build/nightly/win/opendesk-win-x86-0.2.0-nightly-20260609.msi)
- [HarmonyOS package](https://download.bitclub.ai/build/nightly/ohos/opendesk-ohos-0.2.0-nightly-20260609.hap)
- [macOS installer (Apple silicon)](https://download.bitclub.ai/build/nightly/darwin/opendesk-darwin-0.2.0-nightly-20260609.dmg)

Sign the HarmonyOS package using [DevEco Studio](http://developer.huawei.com/consumer/cn/deveco-studio/) or [Auto-installer](https://github.com/likuai2010/auto-installer/) before installing it.
