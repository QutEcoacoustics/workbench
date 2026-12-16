---
title: Uploading audio
description: "Upload {term:audio-recording:plural} to a {term:project} in {brand}."
weight: 5
---

Before you upload:

- Check you have [upload permissions](/permissions/allow-upload.md).
- Check that the files use a [supported audio format](audio-formats.md).
- For a batch upload, follow the [folder layout](mailing-data.md#folder-layout).

## Start an upload

1. Sign in to {{< brand >}}.
2. Choose {{< menu-item "project-list" >}}.
3. Choose an existing {{< term "project" >}}, or choose
   {{< menu-item "project-new" >}} and enter the project details.
4. Add or select the
   {{< term "site" "plural" >}} or {{< term "point" "plural" >}} where the
   recordings were made. Choose {{< menu-item "site-new" >}} to add a
   {{< term "site" >}} that is missing.
5. Open the {{< term "project" >}} and choose
   {{< menu-item "upload-list" >}}.
6. Choose {{< menu-item "upload-new" >}}.
7. [Choose the upload type](upload-types.md)
    - The most common options is {{< menu-item "upload-start-batch" >}} for files already on a card or drive.

## Transfer the files

For a batch upload, [prepare the folders](prepare.md), then
[connect with SFTP](connect.md) and transfer the files. Follow the
[upload stages](stages.md) to scan, review, and confirm the batch.

- **Do** transfer all the files a sensor produced, including log files, faulty files, and any auxiliary data files
- **Don't** transfer unrelated files like
    - spreadsheets
    - documents
    - images
    - videos