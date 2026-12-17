---
title: Cyberduck
description: Transfer recordings from a Mac with Cyberduck using the SFTP settings for your batch upload.
weight: 50
---

1. Install [Cyberduck](https://cyberduck.io/download/). Open the link in the
   batch upload's **MacOS** tab, or use **Open Connection** in Cyberduck and
   enter the {{< term "sftp" >}} settings from the [connection guide](../connect.md).
2. The Cyberduck window shows the **remote** destination. If using ready-made
   site folders, open the matching site folder first. From **Finder**, drag
   the complete sensor folder into Cyberduck, including {{< term "metadata" >}} files and
   any SD card subfolders.
3. In **Transfers**, check that all files finished. If a transfer failed,
   resolve it before closing the connection.
4. Close Cyberduck and choose **Finished uploading** in {{< brand >}}.
   This starts the [batch checks](../stages.md).
