---
title: "Model switching and browser ARIA snapshots"
---

# Nightly build · 2026-05-22

## New features

- Use `/model` in the CLI to select a model.
- Desktop BrowserUse skips invisible elements when building the accessibility tree.
- Export an ARIA snapshot from the Browser app’s Debug menu.

## Bug fixes

- Fixed a CLI crash on narrow screens.
- Fixed plan approval and askUser prompts appearing in unrelated desktop tasks.

## Downloads

**Cli**: `npm i -g "@bitclub.ai/opendesk-cli@nightly"`

**Desktop**
- [Windows x86 installer](https://download.bitclub.ai/build/nightly/win/opendesk-win-x86-0.2.0-nightly-20260522.msi)
- [HarmonyOS package](https://download.bitclub.ai/build/nightly/ohos/opendesk-ohos-0.2.0-nightly-20260522.hap)

Sign the HarmonyOS package using [DevEco Studio](http://developer.huawei.com/consumer/cn/deveco-studio/) or [Auto-installer](https://github.com/likuai2010/auto-installer/) before installing it.
