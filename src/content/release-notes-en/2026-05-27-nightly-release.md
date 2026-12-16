---
title: "Task message queues, file changes, and browser debugging"
---

# Nightly build · 2026-05-27

## ✨ New features

- Model configuration now supports custom HTTP request headers.
- Set the TUI’s minimum rendering interval with `--render-interval`. Larger intervals display larger chunks less frequently and leave more time for input during very large tasks.
- The desktop Changes panel shows all local file edits made by the current task.
- Send messages while a desktop task runs. Leave a message queued for the end of the turn or move it to the front to interrupt.
- Desktop can save model settings even when the current network prevents validation.
- Use the Debug menu in the Browser app or a task browser tab to open per-tab developer tools or save a BrowserUse snapshot.

## 🐞 Improvements and fixes

- Fixed automatic context-window detection for glm-5.1 and DeepSeek V4 models.
- Added automatic recovery for occasional EPIPE failures when a device sleeps while OpenDesk is running.
- Fixed Alt failing to activate Magic Pointer inside desktop apps such as Calendar and Notes.
- Desktop BrowserUse now handles select options with and without an explicit value consistently.
- Improved cross-origin iframe support for BrowserUse operations such as snapshots and clicks.
- Fixed pop-up windows opened with `window.open` in the embedded desktop browser.

## Downloads

**CLI**: Run `npm i -g "@bitclub.ai/opendesk-cli@0.2.0-nightly-20260527"` in a terminal to install, or enter `/upgrade` in OpenDesk to update.

**Desktop**
- [Windows x86 installer](https://download.bitclub.ai/build/nightly/win/opendesk-win-x86-0.2.0-nightly-20260527.msi)
- [HarmonyOS package](https://download.bitclub.ai/build/nightly/ohos/opendesk-ohos-0.2.0-nightly-20260527.hap)

Sign the HarmonyOS package using [DevEco Studio](http://developer.huawei.com/consumer/cn/deveco-studio/) or [Auto-installer](https://github.com/likuai2010/auto-installer/) before installing it.
