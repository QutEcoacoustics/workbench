---
title: File warnings
description: Resolve missing recording locations, unknown times, duplicates and other upload file warnings before confirming a batch.
weight: 110
---

Open the flagged folder in **Review**. Read the warning before changing a
setting, replacing a file or asking for help.

| What you see | What it means and what to do |
| --- | --- |
| No site or point | {{< brand "cap" >}} has no recording location for this folder. Assign the location, then select **Check changes**. |
| Unknown time or UTC offset | The filename doesn't identify the recording time or UTC offset. Check the original filename and deployment notes. Set a known missing offset in Review; don't guess one. |
| Duplicate recording | The same audio may already be in this or an earlier upload. Compare it with the original and the earlier upload report. Renaming an identical recording won't make it new. |
| Recordings overlap | This is about **time at a location**, not necessarily duplicate content. Check whether two sensors were assigned to the same point. For one sensor, compare the first file's start and duration with the next file's start. |
| Too short, unreadable or not audio | Keep sensor metadata files with the audio. For a file you expect to be audio, check the original on the card or backup. If it transferred incompletely, use **Upload more files** to replace the bad copy and check again. |

If the problem involves a batch you've already confirmed, send support the
upload page link, affected filenames and what the location or time should be.
Deleting the site and uploading the same files again won't fix the problem:
the files may still be flagged as duplicates.
