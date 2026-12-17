---
title: Troubleshooting downloads
description: Troubleshoot or restart a batch download when the audio downloader stops or reports an error.
weight: 40
---

| What happened? | What to do |
| --- | --- |
| I only got a small `.ps1` file | This is the downloader, not an audio file. [Run it with PowerShell 7 or later](run-downloader.md). |
| I can't see the command, or access is denied | Sign in to the workbench that issued the script and copy the command from {{< menu-item "download-recordings" >}}. Try downloading one original file. If that also fails, check the project's [whole-file download setting](/permissions/allow-download.md). |
| PowerShell can't find the script | Open PowerShell in the folder containing `download_audio_files.ps1`. Check you have the copy for this selection, not an older one in Downloads. |
| The transfer stopped or my drive filled up | Make space, then rerun the same selection from the same folder. The downloader checks existing file sizes. It skips a file if its size matches the server's and downloads it again otherwise. |
| The wrong dates or places are downloading | Stop the command. Go back to the batch page, correct the location and date filters, check the rows and download a new script. |

When asking for help, send a recording ID, the page link and the error text.
Remove sign-in tokens and don't forward the full command or terminal log.
