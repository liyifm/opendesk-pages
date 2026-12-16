---
title: "OpenDesk 0.3.6 – External agents, browser focus fixes, and messaging plugins"
summary: "Connect and dispatch external agents through ACP. Messaging channels now use native plugins with live updates and graphical settings. Different message sources and accounts can have separate workspaces and permissions. Plugins gain task review hooks and wildcard or regex URL matching. Background browser automation uses a separate session, and tasks can be exported as HTML or JSON."
---

# OpenDesk 0.3.6 release notes

## Highlights

Compared to version 0.3.5, the following updates have been implemented in version 0.3.6:

## Interface and usability

- The dialog input field supports adaptive height based on the content. The maximum height can be adjusted dynamically according to the height of the dialog box.
- Right-click a web link in a conversation to access link actions.
- The floating task-status window follows the selected font preset.
- The built-in browser supports visual display of browser actions supported by the current page.

## New features

- OpenDesk can now act as an [ACP client](https://agentclientprotocol.com/get-started/introduction) to connect and dispatch work to external agents.
- In ACP server mode, `--model` locks all ACP sessions to the same model.
- In the plugin system, the URL matching rules for all browser extension points support regular expressions and wildcards.
- Added plugin hooks for task review and the list of local skills.
- The message channel system has been reimplemented using native plugins, and supports hot updates for channel plugins. Compared to the original implementation, the new version of the message channel allows visual configuration in the settings interface. It also enables the allocation of independent work spaces and access rights for different message sources and accounts, further ensuring security.

## Other fixes

- The plugin supports declaring independent tool sets and local tool names, to avoid conflicts with other plugins.
- The task can be exported in HTML or JSON format, making it easy to share and store.
- OpenDesk automatically recognizes TXT files attached to a conversation.
- Background browser automation now runs separately from user browsing sessions. It can focus elements within a page without taking focus away from the user’s window.
- Fixed the issue where navigation on the page failed after navigating from the homepage.
- Plugin: Fixed issues related to network proxy settings during plugin installation and handling of npm SSL certificates.
- Resolved the issue where the Shell tool is lost when running OpenDesk Cli on HarmonyOS PCs.
- The tool is capable of automatically correcting errors when the tool name contains a single character deviation.
- When a `skillCallTool` call is missing its tool name, OpenDesk can infer it from the argument names supplied by the model.
- Fixed the issue where legitimate JSON objects failed to be parsed due to a bug in the third-party library jsonRepair.
- Fixed the issue where the file directory in the right sidebar was not synchronized after the task workspace was loaded asynchronously.
- Fixed tasks and the main window getting out of sync at startup and improved the reliability of task-list refreshes and task naming.
- Fixed the issue where the transparency of floating windows on Windows devices with AMD graphics cards was unstable.

## How to upgrade

To update the CLI, run `npm install -g "@bitclub.ai/opendesk-cli@0.3.6"` in a terminal or enter `/upgrade` in OpenDesk. For Desktop, use the [downloads page](/en/download/).
