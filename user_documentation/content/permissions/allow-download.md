---
title: Recording download permissions
description: "Allow visitors or {term:project} users to download original recordings, not just listen to them."
weight: 40
---

Generally {{< brand >}} allows anyone with reader access to playback audio on the website.

However, permission to download the {{< term "original-recording" >}} is
separate from permission to play it back. Original audio files can contain
sensitive {{< term "metadata" >}} in their headers, such as
GPS coordinates. {{< term "location-obfuscation" "cap" >}} changes what
other viewers see on the map, not the contents of the original file. Read
[how location obfuscation works](/data-sensitivity/location-obfuscation.md).
We keep that metadata intact and leave it to project owners to decide who else
can download it.

To download the original file, a user must have the appropriate permissions for the
original file. If you own the project:

1. Open {{< menu-item "project-edit" >}} and find **Allow whole audio recording downloads**.
2. Choose the **lowest** role that should be able to download: **Owner**,
   **Writers**, or **Readers**. Choosing **Writers**, for example, allows
   writers and owners, but not readers. **Disallow All Users** turns off
   whole-file downloads for ordinary project users.
3. Save the project. Ask the person to sign in and try one recording first.

This setting doesn't grant access to the project, allow uploads, or change the
licence. People must be signed in and have project access; giving **Visitors**
(people who aren't signed in) reader access does not let them download original
recordings. Always check the project licence before reusing or
publishing someone else's audio. Don't assume every public project has the
same terms.
