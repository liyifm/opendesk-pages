---
title: "OpenDesk 0.3.5 – Built-in feedback, plugin subagents, and browser hints"
summary: "Plugins can register agents, structured commands, browser hints, and command result dialogs. This version adds feedback and heartbeat reporting, per-model reasoning timeouts, and fixes for dependency pruning in OpenHarmony packages."
---

# OpenDesk 0.3.5 release notes

## Highlights

Compared to version 0.3.4, version 0.3.5 brings the following improvements:

## Interface and usability

- The floating task-status window now lists only top-level tasks.
- Use the Feedback button in the lower-left corner or `/feedback` in the CLI to send a feature request or bug report. You can choose to attach system logs and the current task file.

## New features

- Plugins can register custom agents. OpenDesk can dispatch them during a conversation just as it dispatches built-in agents.
- The plugin system supports registering browser hints. Plugin developers can use this mechanism to declare text hints and action hints for specific pages.
- The plugin command supports structured parameter declarations (parameter types, default values, and validation rules), and provides corresponding parameter hints and completion in both GUI and TUI interfaces.
- A new plugin named hm-compat has been added, which automatically injects the required environment variables into the ohpcd HarmonyOS repository.
- It supports configuring inference timeout periods for individual models. These settings can be made during the model editing process on the configuration interface. This prevents multiple models from using the same timeout strategy, which could lead to incorrect judgments when dealing with lengthy contexts.

## Other fixes

- Fixed the issue where dependencies required during runtime were incorrectly removed during packaging in OpenHarmony, resulting in missing functions. New scripts for dependency removal and verification have been added.
- Fixed the issue of incorrect loading paths for built-in plugins under HarmonyOS.
- Fixed the issue where the precision of certain tasks decreased when the Evidence Card was enabled.

## How to upgrade

To update the CLI, run `npm install -g "@bitclub.ai/opendesk-cli@0.3.5"` in a terminal or enter `/upgrade` in OpenDesk. For Desktop, use the [downloads page](/en/download/).
