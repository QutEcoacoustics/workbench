---
title: Audio downloader
description: Run the batch download script on your computer to save selected recordings.
weight: 30
---

You'll need the `download_audio_files.ps1` file from [your batch selection](choose-recordings.md)
and [PowerShell 7 or newer](https://learn.microsoft.com/powershell/scripting/install/installing-powershell).
The older **Windows PowerShell** bundled with Windows isn't sufficient.

1. Create a folder on a drive with enough free space and move the script into
   it. An external drive is fine. Avoid a cloud-synced folder unless you also
   want it to sync every audio file.
2. **Windows:** for the script you downloaded from {{< brand >}},
   right-click the file, choose **Properties**, then **Unblock** if shown.
   Open PowerShell 7 in that folder.
   **macOS or Linux:** open Terminal in that folder, run
   `chmod +x download_audio_files.ps1`, then enter `pwsh` to start PowerShell.
3. Return to the signed-in {{< menu-item "download-recordings" >}} page. Copy its private
   run command, paste it into PowerShell and press **Enter**. Keep the command
   and terminal output private: they can contain a sign-in token.
4. Leave PowerShell running until it says **Done!** Look in the folder where
   you ran the command. The recordings are grouped in folders by location.

If the transfer stops, you usually don't need to start from scratch.
[Restart or troubleshoot a download](download-problems.md).
