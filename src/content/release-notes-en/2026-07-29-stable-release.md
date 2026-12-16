---
title: "OpenDesk 0.3.1 – Long-running tasks, browser control, and the AI file system"
summary: "This release includes Plan Mode, Goal Mode, multi-agent orchestration, control of the embedded browser, the Smart File System, and the security gateway."
---

# OpenDesk 0.3.0 release notes

## New features

Compared to version 0.2.0, version 0.3.0 introduces the following important features:

### Long-running tasks

- Implement a multi-Agent framework and registration mechanism. When creating subtasks, the appropriate agent is automatically matched based on the task type.
- Integrated features such as Explore and Plan Agents. The Plan Mode has been redefined to allow for independent context-based code repository exploration and planning processes, thereby reducing overall context-related overheads.
- The task target tracking feature has been introduced. It can be used via the `/goal` command or in the desktop version’s “Create Target” function. This feature allows for continuous monitoring of the progress toward achieving the task objectives during execution.
- The optimization system includes mechanisms for self-correction, such as tool invocation repairs. It also improves fault tolerance for various model APIs. It can detect abnormal interruptions in tasks and automatically restore them to normal operation.
- Features a built-in context optimization technology based on Evidence Cards, which can save approximately 80% of tokens used during operations. This feature can be enabled or disabled through the settings option.

### Embedded browser control

- Through `/use-browser`, a task-level browser window can be embedded in the right workspace panel. This method does not rely on the system browser. It supports Picture-in-Picture mode, allowing continuous monitoring of the page status when the panel is collapsed. The login state is not shared with the system browser, thereby reducing the risk of credential exposure.
- The built-in browser application supports basic functions such as local favorites management and history tracking. It also allows for the import of root certificates and customization of User-Agent parameters.
- BrowserUse skips invisible elements in accessibility trees and supports snapshots and clicks in cross-origin iframes. Each action can return a snapshot immediately, combining two calls into one.

### AI file system and memory

- The Smart File System is enabled, allowing for the management of any directory on the local machine. The file content is vectorized and indexed in blocks. When questions involve local knowledge, the system automatically finds the corresponding files and responds to those questions based on the identified files.
- Memory is now enabled. Manage your user profile, workspace memories, and global facts in the memory panel at the lower left.

### Task automation

- The new automation app lets you create recurring, scheduled, or on-demand tasks in the GUI, with templates for common tasks.
- Automated tasks support configuring message channels such as Weixin/Feishu. Timed tasks configured on the PC can also be pushed to mobile devices.
- Each automation can have its own workspace. In headless mode, set the task name with `--task-name`.

### MCP servers and skills

- Desktop now integrates with the MCP Registry. Install servers from OpenHarmony Matrix and ModelScope and set environment variables separately for each local stdio server.
- The Skill Center has added a new interface for built-in skills, allowing for the enable/disable of skills, batch import, and automated testing.
- It supports the use of optimization tools provided by OpenDesk, such as skill dependency analysis and automated testing, both in the desktop interface and via command lines.

### Model and search configuration

- You can set the context window in Settings for models with nonstandard names so that automatic context compaction uses the right size. OpenDesk also updates its built-in model data and uses 128K as the fallback for unknown models.
- The model configuration now allows for custom HTTP headers. New support has been added for Nvidia NIM and Huawei Cloud MaaS. The Ark Agent Plan has been added to the providers list. Models are categorized differently, with chat models and embedding models requiring different validation strategies.
- Global network settings now let you inherit the system proxy, choose a custom proxy, or skip SSL certificate verification globally.
- Supports configuring environment variables in the setup interface, which take effect automatically in all Shell commands.
- You can now configure search engines in the GUI. New options include free Baidu web search and DBLP paper search.

### Desktop improvements

- Supports recognizing system color themes, allowing adaptive dark mode functionality.
- A new personal dashboard has been added, allowing for the collection and display of local telemetry data. It also provides statistics on the token consumption associated with tasks and models.
- Desktop can show reasoning inline or in expandable, collapsible bubbles.
- A new mechanism for quickly executing commands has been added. Just type `/` to trigger the commands instantly.
- Added a built-in note application, supporting rich text editing and automatic operations by agents.
- Supports opening applications as separate windows (by right-clicking on the application icon). Also supports a collapsible left-side sidebar; when collapsed, a narrow sidebar is retained as a quick access point.
- Desktop switched from Monaco to Ace to fix font rendering and width calculations. Click a file tool call to jump to the corresponding location in the editor.
- Supports Magic Pointer function. Press Alt, then use the mouse or touch screen to select the desired content on the screen, which will be used in the subsequent conversation with the agent.
- When the model supports multiple modalities, you can simply paste images into the input field.
- Click to preview HTML web pages in the workspace.

### HarmonyOS support

- On HarmonyOS PCs, voice input is supported, utilizing on-device ASR capabilities of HarmonyOS.
- HarmonyOS Sans is now the default font on all platforms. On HarmonyOS, OpenDesk disables Node.js JIT compilation to avoid crashes caused by platform security policies.
- On HarmonyOS devices, use `.opendesk-tmp` as the private temporary directory to prevent contamination of the user’s home directory.

### Other changes

Several minor issues that were encountered since version 0.2.0 have been fixed. Thank you all for your helpful feedback ;)

## How to upgrade

To update the CLI, run `npm install -g "@bitclub.ai/opendesk-cli"` in a terminal or enter `/upgrade` in OpenDesk, select **Stable**, and confirm. For Desktop, use the [downloads page](/en/download/).
