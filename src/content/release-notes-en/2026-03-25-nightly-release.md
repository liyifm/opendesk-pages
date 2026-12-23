---
title: "Tool output limits and message validation"
---

# Nightly build · 2026-03-25

## Improvements and fixes

- Improved truncation for very long single-line tool results so a few unusual responses cannot fill the context window.
- OpenDesk validates tool-call messages and discards malformed calls. Previously an invalid call could leave a task unable to accept new messages.
