---
title: "Built-in shell and quick questions"
---

# Nightly build · 2026-03-24

## New features

- Type `!` to enter shell mode. Commands run directly without calling a model. Use `cd` to switch workspaces and Tab to complete paths.
- Use `/btw`, as in Claude Code, to ask a quick question without interrupting the current task.

<video src="/assets/videos/shell-mode.webm" autoplay loop muted playsinline />

## Improvements and fixes

- Fixed a bug that prevented webFetch from using the system proxy.
- Updated the compatibility layer for the plugin SDK released with OpenClaw 3.23.

## Developer features

- Export system logs with `--dump-logs`. Coding agents can use the logs to inspect OpenDesk’s internal state during development.
