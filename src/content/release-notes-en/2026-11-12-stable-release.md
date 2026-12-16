---
title: "OpenDesk 0.4.1 – Local HarmonyOS PC app development, channel approvals, and sandbox fixes"
summary: "Approvals and questions return to the channel that started the turn. Once loaded, skills automatically receive read access to their own directories, with grants scoped per external skill. Plugin installation checks host compatibility. Benchmark cards can update and run suites directly. Fixes address unintended process termination and commands hanging at startup."
---

# OpenDesk 0.4.1 release notes

## Highlights

Compared to version 0.3.10, the following updates have been implemented in version 0.4.1:

## New features

- The built-in command `hdcthis` supports wireless debugging on the local device, enabling development of local applications on HarmonyOS PCs. The *DevEco HarmonyOS Development* plugin has been launched in the built-in plugin market. Simply install it to use the `/harmonyos-dev` skill to quickly start development.
- The skill directory and entry files support symbolic links. The skill libraries shared through these links can be installed and loaded properly.
- During the plugin installation process, it is possible to verify the host version range. Plugins define their requirements for OpenDesk application versions by declaring minOpenDeskVersion and maxOpenDeskVersion. If the version requirements are not met, users are not allowed to install the plugin.

## Other fixes

- Optimized read and write performance for small files in the sandbox. This helps to avoid slowdowns caused by the decompression of large compressed files. Additionally, the prompts provided to users within the sandbox have been improved.
- In a conversation that spans messaging channels, OpenDesk sends interaction prompts to the channel where the user sent their most recent message.
- Fixed incorrect line numbers in the task’s Changes panel.
- Fixed a timer leak in the task details popup. The affected timer resets the Copy button.

## How to upgrade

To update the CLI, run `npm install -g "@bitclub.ai/opendesk-cli@0.4.1"` in a terminal or enter `/upgrade` in OpenDesk. For Desktop, use the [downloads page](/en/download/).
