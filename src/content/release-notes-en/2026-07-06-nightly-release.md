---
title: "Task usage statistics, streaming improvements, and a new editor"
summary: "OpenDesk adds Huawei Cloud model support. Desktop switches from Monaco to Ace and introduces a personal usage dashboard."
---

# Nightly build · 2026-07-06

## ✨ New features

- Added NVIDIA NIM and Huawei Cloud MaaS to model settings.
- The CLI status bar displays the task name. Rename it with `/rename`.
- Desktop’s personal dashboard displays locally collected telemetry, including token usage by task and model.

## 🐞 Improvements and fixes

- Updated context-window detection for recent models and added a 128K fallback for unknown models.
- Fixed task naming and context compaction for providers that require streaming completions.
- Subtasks are excluded from user profile analysis and memory.
- The agent can pause to ask a question even if there are unfinished items on its task list.
- The OpenAI streaming parser handles interleaved text and tool-call packets, fixing repeated tool errors with some glm-5.1/5.2 providers.
- Noninteractive tasks, including scheduled tasks and requests from Weixin or Feishu, no longer call askUser and wait indefinitely for a response.
- The Matrix skill marketplace distinguishes HarmonyOS-compatible skills from other skills on Desktop.
- Desktop now uses HarmonyOS Sans as its default font on all platforms.
- If webFetch cannot retrieve a page, Desktop opens it in the embedded browser and takes a snapshot.
- Desktop loads task messages on demand to improve performance in long conversations.
- Desktop moved from Monaco to Ace to fix font rendering and width calculation issues.

## Downloads

**CLI**: Run `npm i -g "@bitclub.ai/opendesk-cli@0.2.0-nightly-20260706"` in a terminal to install, or enter `/upgrade` in OpenDesk to update.

**Desktop**
- [Windows x86 installer](https://download.bitclub.ai/build/nightly/win/opendesk-win-x86-0.2.0-nightly-20260706.msi)
- [HarmonyOS package](https://download.bitclub.ai/build/nightly/ohos/opendesk-ohos-0.2.0-nightly-20260706.hap)
- [macOS installer (Apple silicon)](https://download.bitclub.ai/build/nightly/darwin/opendesk-darwin-0.2.0-nightly-20260706.dmg)

Sign the HarmonyOS package using [DevEco Studio](http://developer.huawei.com/consumer/cn/deveco-studio/) or [Auto-installer](https://github.com/likuai2010/auto-installer/) before installing it.

![Profile usage statistics](../../assets/images/en/profile/telemetry.png)

*The feature was introduced in this nightly build. The screenshot shows Desktop 0.4.3 with sample task activity.*
