---
title: "ACP server, node file transfers, and message rollback"
---

# Nightly build · 2026-06-22

## ✨ New features

- Start the CLI as an [ACP server](https://agentclientprotocol.com/get-started/introduction) and edit code with OpenDesk in VS Code or another compatible IDE. Manage sessions and switch models within the editor.
- Enable debug mode in CLI settings to access additional commands and settings.
- Type `/` in the desktop input box to access slash commands.
- Transfer files between nodes and the gateway in either direction with fileSend and fileFetch. Desktop uses these operations to upload skill scripts to a node and retrieve their output.
- Desktop reports node connections and disconnections. The agent can see connected nodes and the default execution node.
- Right-click a user message in Desktop to roll back the conversation and continue from that point.

## 🐞 Improvements and fixes

- Improved formatting and code alignment in tools such as editFile and grepFile.
- Added duplicate-call detection in filemgr to stop loops of similar file operations and reduce token use.
- Fixed a crash when the model omitted the tool-call name.
- CLI service mode (`opendesk serve`) disables the gateway automatically to reduce resource use.
- Desktop displays clearer instructions for leaving full-screen browser mode.
- Desktop restores window position and size on the next launch.
- Improved concurrent task performance on Desktop.
- Desktop detects the preferred language on HarmonyOS PCs.

## Downloads

**CLI**: Run `npm i -g "@bitclub.ai/opendesk-cli@0.2.0-nightly-20260622"` in a terminal to install, or enter `/upgrade` in OpenDesk to update.

**Desktop**
- [Windows x86 installer](https://download.bitclub.ai/build/nightly/win/opendesk-win-x86-0.2.0-nightly-20260622.msi)
- [HarmonyOS package](https://download.bitclub.ai/build/nightly/ohos/opendesk-ohos-0.2.0-nightly-20260622.hap)
- [macOS installer (Apple silicon)](https://download.bitclub.ai/build/nightly/darwin/opendesk-darwin-0.2.0-nightly-20260622.dmg)

Sign the HarmonyOS package using [DevEco Studio](http://developer.huawei.com/consumer/cn/deveco-studio/) or [Auto-installer](https://github.com/likuai2010/auto-installer/) before installing it.
