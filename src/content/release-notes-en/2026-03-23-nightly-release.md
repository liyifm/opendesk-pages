---
title: "QR code pairing for Weixin and live plugin updates"
---

# Nightly build · 2026-03-23

## New features

- Connect Weixin by scanning a QR code. See the [pairing guide](/en/channels/weixin/).
- Bash, Zsh, and PowerShell stream output in the tool card so you can follow a long-running command.
- Plugins can update while OpenDesk is running. New or changed Feishu and Weixin channel settings take effect without restarting the app.
- Added Zhipu Coding Plan to the list of model providers.

## Improvements and fixes

- Improved stability in the plugin compatibility layer.
- Fixed a crash in `/fork` caused by an invalid tool-call field.
