---
title: "File delivery to nodes, built-in skills, and browser certificates"
---

# Nightly build · 2026-05-30

## ✨ New features

- Tools can send files to nodes connected to the OpenDesk Gateway, extending file delivery beyond messaging channels.
- Import root certificates into the embedded desktop browser.
- The desktop Skill Center now lists built-in skills and their tools.

## 🐞 Improvements and fixes

- Moved the date and time in the system prompt to improve interpretation of expressions such as “recently” and “this year.”
- Redesigned tabs in the desktop Browser app and embedded browser.
- Embedded browser operations can immediately take a snapshot, reducing a two-step interaction to a single call.
- Fixed file completion after typing `@` and part of a path in Desktop.

## Downloads

**CLI**: Run `npm i -g "@bitclub.ai/opendesk-cli@0.2.0-nightly-20260530"` in a terminal to install, or enter `/upgrade` in OpenDesk to update.

**Desktop**
- [Windows x86 installer](https://download.bitclub.ai/build/nightly/win/opendesk-win-x86-0.2.0-nightly-20260530.msi)
- [HarmonyOS package](https://download.bitclub.ai/build/nightly/ohos/opendesk-ohos-0.2.0-nightly-20260530.hap)

Sign the HarmonyOS package using [DevEco Studio](http://developer.huawei.com/consumer/cn/deveco-studio/) or [Auto-installer](https://github.com/likuai2010/auto-installer/) before installing it.
