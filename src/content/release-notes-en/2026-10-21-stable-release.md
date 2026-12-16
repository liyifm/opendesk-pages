---
title: "OpenDesk 0.3.9 – Task content search, stability fixes, and faster long conversations"
summary: "Search across indexed tasks and inspect cache-hit statistics. This release improves model selection, downloads, and installation, supports Doubao and DeepSeek search, and reduces memory use through incremental rendering and automatic task unloading."
---

# OpenDesk 0.3.9 release notes

## Highlights

Compared to version 0.3.8, the following updates have been implemented in version 0.3.9:

## Interface and usability

- The permission authorization dialog now displays the name of the shell that triggered the request, along with the specific command involved. This information helps to determine whether the request can be allowed or not.
- Supports long-pressing on touchscreen devices to trigger right-click operations. The desktop right-click menu has been converted into a self-designed interface, making it more compatible with dark themes.
- Fixed the issue where the task objective panel displayed incorrectly when the width was narrow.

## New features

- Global task search uses a local index of past tasks. Search by keyword and jump directly to the matching passage in the conversation.
- In an exported HTML conversation, expand a tool call to see its execution details.
- The Task View and Personal Center now include statistics on cache hits, allowing for an intuitive understanding of the utilization of cache resources during model requests.
- It supports the configuration of official search engines provided by DeepSeek and DouBao. It is necessary to configure the API tokens for DeepSeek API and Volcano Engine AgentPlan for use in these processes.

## Other fixes

- OpenDesk adjusts the request’s output budget before compacting the context so the resulting request stays within the output limit.
- Message rendering is now performed via incremental IPC transmission. This approach results in faster rendering times and lower memory consumption for long conversations.
- Background tasks are unloaded to disk automatically to reduce memory use during long sessions.
- Fixed the issue where the estimated decoding speed of the model was inaccurate during display.
- Fixed the issue with file encoding detection in the grepFile tool.
- Fixed the issue with incorrect line number rendering in the editFile tool.
- Fixed the issue where the rendering process was mistakenly deemed to be dead due to throttling during background execution, thereby causing the graphical interface to restart.
- Fixed requests that should have been approved automatically still prompting after a mode change, such as switching from Standard to Efficiency mode.
- Fixed the issue where multiple model providers’ configurations were displayed simultaneously on the settings interface.
- Optimized sandbox control policies for the Windows platform, further reducing authorization overhead.
- Added a new sandbox log, and limited the frequency of calls to checkShellStatus. This helps reduce background overhead and facilitates problem diagnosis.
- Fixed the issue where the language displayed on the security gateway interface did not match the user’s current language setting.
- The Windows version of the installation package supports switching between Chinese and English languages.
- The Windows installer can now reinstall over an existing copy of the same version.
- The Windows installer now reports an error if you try to install the Arm64 package on an x86 system.
- Fixed the issue where automatic updates cannot be triggered on Windows platforms in proxy environments.

## How to upgrade

To update the CLI, run `npm install -g "@bitclub.ai/opendesk-cli@0.3.9"` in a terminal or enter `/upgrade` in OpenDesk. For Desktop, use the [downloads page](/en/download/).
