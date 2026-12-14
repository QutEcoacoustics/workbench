---
title: File warnings
description: Resolve missing recording locations, unknown times, duplicates and other upload file warnings before confirming a batch.
weight: 110
---

Open the flagged folder in **Review**. Read the warning before changing a
setting, replacing a file or asking for help.

| What you see | What to do |
| --- | --- |
| {{< icon "upload-warning" >}} No site or point | Assign it in Review, then choose **Check changes**. |
| {{< icon "upload-warning" >}} Missing UTC offset | Set it in Review using the recorder's clock. Don't guess. |
| {{< icon "upload-warning" >}} No recorded date | The workbench couldn't find a recording time in the file information. If you know the correct time, choose **Upload more files** and try adding it to the filename. If the warning remains, contact support. |
| {{< icon "upload-warning" >}} Date in the future | The recorder's clock was probably wrong. If you know the correct start time, choose **Upload more files**, rename the file with the correct date and time, then check again. If the date is stored inside the file, or you don't know the correct time, contact support. |
| {{< icon "upload-warning" >}} Invalid characters in filename | Rename the file to remove the marked characters, then upload it again. |
| {{< icon "upload-error" >}} Duplicate recording | The same audio is already in this or an earlier upload. Renaming it won't help. Leave it out. |
| {{< icon "upload-error" >}} Recordings overlap | Check whether two sensors were assigned to the same site or point. If so, fix the assignment and choose **Check changes**. |
| {{< icon "upload-error" >}} Too short | The recording is shorter than the minimum length of {{% param "audio_min_duration_seconds" %}} seconds and can't be added. |
| {{< icon "upload-error" >}} Empty, unreadable, or not audio | Check the original file. If it didn't transfer completely, upload a good copy with **Upload more files**. |

If the problem involves a batch you've already confirmed, send support the
upload page link, affected filenames and what the location or time should be.
Deleting the site and uploading the same files again won't fix the problem.
