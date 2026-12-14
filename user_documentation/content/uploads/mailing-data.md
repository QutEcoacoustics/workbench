---
title: Mailing data
description: How to organise sensor files, arrange delivery by hard drive, and prepare the return packaging.
weight: 500
aliases:
  - /mailing-data/
---

**Remote upload is the preferred way to send audio.** A
[batch upload](choose.md) suits files you already have
on a memory card or hard drive. A [streaming upload](stream.md)
suits a connected recorder that sends new files as it collects them.
If your internet connection makes a remote upload impractical, you can
[arrange to post a hard drive](#post-a-hard-drive) instead.

## What to send

The [accepted audio formats](audio-formats.md) are the same for posted drives
and remote uploads.

> [!NOTE]
> Ensure your audio files meet the accepted formats before sending them.

## Folder layout

The same layout applies to remote transfers and hard drives sent by post.

1. Keep everything one sensor produced at a {{< term "site" >}} in one folder.
   For a single sensor, the site folder itself is enough. If more than one
   sensor was used at the site, give each sensor its own subfolder.
2. If a sensor used multiple SD cards, we recommend a separate subfolder for
   each card. This keeps files with the same name from overwriting one another.
3. Copy **all files and folders** from each card as the sensor wrote them,
   including audio files and metadata files. Keep the original filenames and
   folder structure. {{< brand "cap" >}} currently ignores metadata files, but we
   plan to extract information from them in future.

For example, one sensor at Boardwalk used two SD cards. The names *inside*
each card folder are examples; your sensor may use different names.

```text
Boardwalk/
|-- SD Card A/
|   |-- AUDIO/
|   |   `-- 20250403T063000+1000.wav
|   `-- STATUS.TXT
`-- SD Card B/
    |-- AUDIO/
    |   `-- 20250404T063000+1000.wav
    `-- STATUS.TXT
```

## Post a hard drive

Sending a hard drive (HDD) is an alternative to remote upload and **may
incur a fee**.

1. **Before posting anything, {{< workbench-link "contact-us" >}}.**
   Send your {{< term "project" >}} link and an estimate of the data size.
   Ask for the postal address and confirmation of any charges.
2. Copy the [complete sensor folders](#folder-layout) to the drive. Keep a
   separate backup. We recommend exFAT for compatibility.
3. Identify the project and {{< term "site" >}} for each folder, either in the
   folder names or in a separate file. Include the recorder's clock setting
   so we can interpret the timestamps.
4. Include your name, email, institution details, and return postal address,
   along with the copyright and attribution details for the audio.
5. Cushion the drive so it cannot move in transit. 
6. **Enclose a reply-paid
   envelope** addressed to you, large enough for the drive and its protective
   packaging, with return postage covered.
7. Once we have confirmed the arrangements, send the package to the address
   we gave you.
