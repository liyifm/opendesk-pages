---
title: "OpenDesk 0.2.0 – File search, terminal tools, and messaging channels"
summary: "Search local files, run tools and an embedded shell, manage skills, and connect Weixin or Feishu by scanning a QR code."
---

# OpenDesk 0.2.0 release notes

## New features

Version 0.2.0 adds the following features to the 0.1.x series.

- Search for files and patterns with glob and grep. The model can use several patch formats to edit specific parts of a file.
- Run Zsh, Bash, or PowerShell commands synchronously or asynchronously.
- Enter `!` to run shell commands without leaving OpenDesk.
- OpenDesk can plan complex tasks and divide them into subtasks while limiting context usage.
- Install, modify, and remove skills with the `skill` subcommand or a request in natural language.
- Scan a QR code to connect [Weixin](/en/channels/weixin/) or [Feishu](/en/channels/feishu/).

To compare OpenDesk with other agents, the team integrated [Terminal-Bench 2.0](https://www.tbench.ai/) in this release. With a quantized GLM-5 model, OpenDesk scored about 50 (±2), which the team reported was competitive with leading agents at the time. The team plans to add [SWE-bench](https://www.swebench.com/) to evaluate coding performance.

## How to upgrade

Run `npm install -g "@bitclub.ai/opendesk-cli"` to install the latest stable release, or enter `/upgrade` in OpenDesk, select **Stable**, and confirm.

## Coming next

The team is working on the following features for the next stable release.

- Additional execution modes, including `/plan`.
- Automatic, multilevel context compression so a task can keep running beyond a single context window.
- More granular security settings with static and dynamic permission declarations.
- A Windows desktop client released alongside the CLI.
