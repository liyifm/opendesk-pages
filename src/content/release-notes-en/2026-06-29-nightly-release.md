---
title: "MCP environment variables, file drag-and-drop, and TUI overlays"
summary: "Configure each MCP server’s environment, drop more file formats into a task, and use redesigned CLI overlays."
---

# Nightly build · 2026-06-29

## ✨ New features

- Local MCP servers using stdio can each have their own environment variables.
- Desktop accepts more file types dragged into the message box, including .xls, .doc, .csv, .ofd, and .rtf. If OpenDesk cannot parse a file, it inserts its full path.

## 🐞 Improvements and fixes

- editFile now returns a clearer error when the text to replace is missing, so the agent can recognize the failure.
- Updated grepFile and globFile matching to behave more like ripgrep.
- CLI display settings let you choose how reasoning blocks appear. By default, only the newest part is visible to reduce flicker during long responses.
- CLI overlays now span the input box’s full width. This keeps their shape stable with Chinese fonts that report different character widths.
- The OpenCode-compatible CLI service forwards headers for authentication.
- Updated the OpenDesk desktop app icon.
- Improved performance and reduced memory use for bulk skill analysis and automated tests in Desktop.
- Restored JSON configuration import and export in General settings.
- Desktop always offers a Save only option when configuring a model, so you can skip validation.
- Improved desktop Markdown rendering in tasks and colors in Settings.
- Improved ArkData error recovery to fix occasional AI file system startup failures.
- Desktop shows an animation while waiting for the model’s first response.
- Click any failed tool call in Desktop to expand its error details.
- Fixed incorrectly displayed automation cards after a scheduled task ran.

## Downloads

**CLI**: Run `npm i -g "@bitclub.ai/opendesk-cli@0.2.0-nightly-20260629"` in a terminal to install, or enter `/upgrade` in OpenDesk to update.

**Desktop**
- [Windows x86 installer](https://download.bitclub.ai/build/nightly/win/opendesk-win-x86-0.2.0-nightly-20260629.msi)
- [HarmonyOS package](https://download.bitclub.ai/build/nightly/ohos/opendesk-ohos-0.2.0-nightly-20260629.hap)

Sign the HarmonyOS package using [DevEco Studio](http://developer.huawei.com/consumer/cn/deveco-studio/) or [Auto-installer](https://github.com/likuai2010/auto-installer/) before installing it.
