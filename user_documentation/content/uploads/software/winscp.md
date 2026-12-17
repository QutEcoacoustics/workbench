---
title: WinSCP
description: Transfer recordings from Windows with WinSCP using the SFTP settings for your batch upload.
weight: 40
---

1. Install [WinSCP](https://winscp.net/eng/download.php). In the batch upload's
   **Windows** tab, open the connection link. If it doesn't open WinSCP, use
   the manual {{< term "sftp" >}} settings in the [connection guide](../connect.md).
2. In WinSCP's two-panel view, find the files on **your computer** on the left.
   Open the destination on the **server** on the right.
3. Drag each complete sensor folder across, including its {{< term "metadata" >}} files and
   any SD card subfolders. If using the ready-made site folders, drop each
   sensor folder into the matching site folder.
4. Wait for the transfer queue to finish and check for failed transfers.
   Close WinSCP, return to {{< brand >}}, and choose **Finished uploading**.

That button starts the file checks; it does not mean the audio recordings are
already published. [See the remaining stages](../stages.md).
