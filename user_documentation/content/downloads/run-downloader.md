---
title: Audio downloader
description: Run the batch download script on your computer to save selected recordings.
weight: 30
---

You'll need the `download_audio_files.ps1` file from [your batch selection](choose-recordings.md)
and PowerShell 7 or newer.

1. Install PowerShell 7 if you don't already have it:
   - **Windows:** follow [Install PowerShell 7 on Windows](https://learn.microsoft.com/powershell/scripting/install/install-powershell-on-windows).
     The MSI package is the simplest option.
     The older **Windows PowerShell** that comes with Windows won't work.
   - **macOS:** follow [Install PowerShell 7 on macOS](https://learn.microsoft.com/powershell/scripting/install/install-powershell-on-macos).
     Download the `.pkg` file and open it. Choose `arm64` for Apple silicon
     (M-series) Macs or `x64` for Intel Macs.
2. Create a folder on a drive with enough free space and move the script into
   it. An external drive is fine. Avoid a cloud-synced folder unless you also
   want it to sync every audio file.
3. **Windows:** for the script you downloaded from {{< brand >}},
   right-click the file, choose **Properties**, then **Unblock** if shown.
   Open PowerShell 7 in that folder.
   **macOS or Linux:** open Terminal in that folder, run
   `chmod +x download_audio_files.ps1`, then enter `pwsh` to start PowerShell.
4. Return to the signed-in {{< menu-item "download-recordings" >}} page. Copy its private
   run command, paste it into PowerShell and press **Enter**. Keep the command
   and terminal output private: they can contain a sign-in token.
5. Leave PowerShell running until it says **Done!** Look in the folder where
   you ran the command. The recordings are grouped in folders by location.

If the transfer stops, you usually don't need to start from scratch.
[Restart or troubleshoot a download](download-problems.md).
