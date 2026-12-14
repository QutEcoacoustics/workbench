---
title: Mailing data
description: How to organise sensor files, arrange delivery by hard drive, and prepare the return packaging.
weight: 500
aliases:
  - /mailing-data/
---

**Remote upload is the preferred way to send audio.**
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

```mermaid
---
config:
  treeView:
    showIcons: true
---
treeView-beta
  accTitle: An example folder layout
  2023/
   Boardwalk/
      "SD Card A/"
         AUDIO/
            20250403T063000+1000.wav
         STATUS.TXT
      "SD Card B/"
         AUDIO/
            20250404T063000+1000.wav
         STATUS.TXT
   North Marsh/
      20250405T063000+1000.wav
      ...
      STATUS.TXT
```

## Post a hard drive

> [!WARNING]
> Mailing a hard drive may incur a fee in the future.

1. **Before posting anything, {{< workbench-link "contact-us" >}}.**
   Send your {{< term "project" >}} link and an estimate of the data size.
   Ask for the postal address and confirmation of any charges.
2. Copy the [complete sensor folders](#folder-layout) to the drive. Keep a
   separate backup. We recommend exFAT for compatibility.
3. Create a new batch **Upload** in the workbench for the project and site, and link it to the posted hard drive.
4. Include your name, email, institution details, return postal address, and the upload URL.
5. Cushion the drive so it cannot move in transit.
6. **Enclose a reply-paid
   envelope** addressed to you, large enough for the drive and its protective
   packaging, with return postage covered.
7. Once we have confirmed the arrangements, send the package to the address
   we gave you.
8. Email us and notify us:
   - that the drive is on its way
   - its tracking number
   - and the URL for the upload in the workbench

### What we will do

Once we receive the hard drive, we will:

1. Verify the contents of the drive against the information you provided.
2. Transfer the data to the **Upload** you told us about.
3. Notify you so you can **finish the upload process** in the workbench yourself.
4. Wait until the upload is complete in the workbench.
5. Return the hard drive to you using the reply-paid envelope you provided.

We **only** do the data transfer for you - just the **uploading** step.
We won't look at the files or folders or attempt to match them to any specific project or site, or fill in
any metadata.
