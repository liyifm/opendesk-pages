---
title: "July 3, 2026 nightly build"
---

# Nightly build · 2026-07-03

## ✨ New features

- Name a headless task with `--task-name` to skip automatic naming.
- Assign a separate workspace to each automation.
- The CLI inherits the user’s venv and conda environments.
- Run `opendesk skill test` in the CLI to analyze and test skills.
- Desktop adds an experimental on-device security gateway. Enable experimental features in Settings to audit OpenDesk actions and display alerts.

## 🐞 Improvements and fixes

- Fixed proxy detection for model API connections.
- Fixed recognition of reasoning blocks from several model services.
- Fixed context compaction and task renaming in the OpenCode-compatible service.
- Improved stability of the HNSW index and desktop AI file system.
- Browser automation saves downloads in the workspace’s Download directory without a dialog interrupting the task.
- Fixed incorrect desktop window dimensions on first launch.
- Fixed hangs when noninteractive tasks, including scheduled and messaging-channel tasks, attempted to call interactive tools such as askUser.

## Downloads

**CLI**: Run `npm i -g "@bitclub.ai/opendesk-cli@0.2.0-nightly-20260703"` in a terminal to install, or enter `/upgrade` in OpenDesk to update.

**Desktop**
- [Windows x86 installer](https://download.bitclub.ai/build/nightly/win/opendesk-win-x86-0.2.0-nightly-20260703.msi)
- [HarmonyOS package](https://download.bitclub.ai/build/nightly/ohos/opendesk-ohos-0.2.0-nightly-20260703.hap)
- [macOS installer (Apple silicon)](https://download.bitclub.ai/build/nightly/darwin/opendesk-darwin-0.2.0-nightly-20260703.dmg)

Sign the HarmonyOS package using [DevEco Studio](http://developer.huawei.com/consumer/cn/deveco-studio/) or [Auto-installer](https://github.com/likuai2010/auto-installer/) before installing it.
