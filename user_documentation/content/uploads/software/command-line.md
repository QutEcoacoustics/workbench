---
title: Command-line uploads
description: Transfer recordings from a terminal with SCP or rclone using your batch upload's SFTP connection details.
weight: 60
---

**SCP** is useful for copying a folder from a terminal.

1. On the upload's **Linux** tab, copy the `scp` command.
2. Replace `[path to your files]` with the local sensor folder, keeping the
   quotes around paths with spaces. Keep the port, username and host from the
   page. The `-r` option copies the folder and the files inside it.
3. Enter the **upload password** when prompted.

**rclone** is useful for repeated or large transfers.

1. Install [rclone](https://rclone.org/install/).
2. Copy the command on the upload's **R Clone** tab. It copies the
   **contents** of the source directory, not the directory itself. For
   example, if `Field trip` contains `Hilltop` and `Boardwalk`, choose
   `Field trip` as the source to keep both sensor folders on the server.

The generated rclone command contains private login information. Use your own
terminal; don't paste it into a shared script or support request. Check that
the command finished successfully and the folder layout is right before
choosing **Finished uploading**.
