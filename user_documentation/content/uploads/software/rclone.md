---
title: rclone
description: Transfer recordings from a terminal with rclone using your upload's SFTP connection details.
weight: 1
---

**rclone** is useful for repeated or large transfers. 

It is fast, reliable, persistent, and can resume interrupted transfers.
Rclone is our recommended method for large or repeated uploads.

1. Install [rclone](https://rclone.org/install/).
2. Copy the command on the upload's **R Clone** tab. It copies the
   **contents** of the source directory, not the directory itself. For
   example, if `Field trip` contains `Hilltop` and `Boardwalk`, choose
   `Field trip` as the source to keep both sensor folders on the server.

The generated rclone command contains private login information. Use your own
terminal; don't paste it into a shared script or support request. Check that
the command finished successfully and the folder layout is right before
choosing **Finished uploading**.
