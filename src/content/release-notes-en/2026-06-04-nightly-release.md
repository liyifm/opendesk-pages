---
title: "Environment variables, search engine settings, and skill testing"
---

# Nightly build · 2026-06-04

## ✨ New features

- Configure environment variables in Settings and use them in every shell tool call.
- Configure search engines in the graphical settings interface. Added free Baidu search and DBLP paper search.
- Search tasks by keyword in the CLI’s `/switch` view.
- Enable or disable skills from the desktop Skill Center.
- Import skills in bulk and run automated tests against installed skills on the current platform from the desktop Skill Center.
- Set a custom User-Agent for the desktop browser.
- Added voice input on HarmonyOS PCs using on-device speech recognition.

## 🐞 Improvements and fixes

- Added a fast check for incomplete turns. If the last sentence matches a common unfinished pattern, such as “let me…” or a trailing comma, OpenDesk asks the agent to continue without an additional model call.
- When a configured model or provider is removed, the CLI clears the selection and asks you to choose another in Settings.
- HarmonyOS PCs now consistently use HarmonyOS Sans in place of Microsoft YaHei.

## Downloads

**CLI**: Run `npm i -g "@bitclub.ai/opendesk-cli@0.2.0-nightly-20260604"` in a terminal to install, or enter `/upgrade` in OpenDesk to update.

**Desktop**
- [Windows x86 installer](https://download.bitclub.ai/build/nightly/win/opendesk-win-x86-0.2.0-nightly-20260604.msi)
- [HarmonyOS package](https://download.bitclub.ai/build/nightly/ohos/opendesk-ohos-0.2.0-nightly-20260604.hap)
- [macOS installer (Apple silicon)](https://download.bitclub.ai/build/nightly/darwin/opendesk-darwin-0.2.0-nightly-20260604.dmg)

Sign the HarmonyOS package using [DevEco Studio](http://developer.huawei.com/consumer/cn/deveco-studio/) or [Auto-installer](https://github.com/likuai2010/auto-installer/) before installing it.
