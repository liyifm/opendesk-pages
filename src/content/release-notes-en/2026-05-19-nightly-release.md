---
title: "Magic Pointer, Notes, and Browser"
---

# Nightly build · 2026-05-19

## New features

- Added support for reading workspace `agent.md` files.
- Hold Alt in Desktop to select screen content with a mouse or touch, then discuss the selection with the agent using Magic Pointer.
- Added a desktop Notes app with a rich-text editor for HTML notes. The agent can create, delete, and edit notes.
- Added a desktop Browser app with local bookmarks and browsing history.

## Improvements and fixes

- Improved streaming tool-call error handling and added a global handler to prevent crashes that produce core dumps.
- Updated the gateway for compatibility with OpenClaw 5.12.
- File completion after `@` now supports keyword search without requiring an exact path prefix.
- Updated the Feishu and Weixin plugins for OpenClaw 5.12.
- Improved CLI cards for MCP tool calls.
- Fixed tabs in the desktop task sidebar becoming unreachable in narrow windows.
- Desktop queues successive browser operations from the agent so they execute in order.
- Fixed the global desktop font setting being ignored inside apps.
- Desktop returns focus to the input box when the agent finishes its turn.
- Fixed Enter submitting a message while text input composition was still in progress in several desktop views.

## Downloads

**CLI**: `npm i -g "@bitclub.ai/opendesk-cli@nightly"`
**Desktop**

- [Windows x86 installer](https://download.bitclub.ai/build/nightly/win/opendesk-win-x86-0.2.0-nightly-20260519.msi)
- [HarmonyOS package](https://download.bitclub.ai/build/nightly/ohos/opendesk-ohos-0.2.0-nightly-20260519.hap)

Sign the HarmonyOS package using [DevEco Studio](http://developer.huawei.com/consumer/cn/deveco-studio/) or [Auto-installer](https://github.com/likuai2010/auto-installer/) before installing it.
