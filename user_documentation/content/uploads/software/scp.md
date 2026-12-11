---
title: SCP
description: Transfer a folder of recordings from a terminal with SCP using your batch upload's connection details.
weight: 60
aliases:
  - /uploads/software/command-line/
---

**SCP** is useful for copying a folder from a terminal.

1. On the upload's **Linux** tab, copy the `scp` command.
2. Replace `[path to your files]` with the local sensor folder, keeping the
   quotes around paths with spaces. Keep the port, username, and host from the
   page. The `-r` option copies the folder and the files inside it.
3. Enter the **upload password** when prompted.
4. Check that the command finished successfully and the folder layout is
   right before choosing **Finished uploading** in {{< brand >}}. This starts
   the [batch checks](../stages.md).

For repeated or large transfers, use [rclone](rclone.md) instead.
