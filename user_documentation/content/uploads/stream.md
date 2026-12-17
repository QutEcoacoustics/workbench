---
title: Streaming uploads
description: Connect a recorder to stream complete audio files automatically as they are produced.
weight: 900
---

Use **Start {{< term "streaming-upload" >}}** for a recorder or automated
process that sends complete files to {{< brand >}} regularly. Unlike a batch,
there is no review step where you can fill in missing dates or assign a folder
later.

1. Open the streaming upload. Find the recorder's **Site/Point** in the table
   and use the exact **Upload folder** beside it.
2. Configure the recorder or transfer app with this upload's {{< term "sftp" >}}
   details. See [how to find them](connect.md).
3. Send one test file. Its name must identify the start time unambiguously.
   For example, `20250403T063000+1000.wav` means 3 April 2025 at 06:30, ten
   hours ahead of {{< term "utc" >}}. Use the actual recorder offset, not the
   offset in this example. See the
   [recording filename guide](https://github.com/ecoacoustics/metadata-standard/blob/master/filenames.md).
4. Check {{< menu-item "audio-recordings" >}} for the test file. An accepted file disappears
   from the SFTP folder; that is normal. Duplicate or corrupt files are
   rejected. Check the first result before leaving the recorder unattended.

Leave the upload open while the recorder is in service. **Close Connection**
ends the streaming upload permanently and revokes its password; it is not the
same as disconnecting your transfer app.
