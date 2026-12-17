---
title: SFTP connection
description: Find upload connection settings and use SFTP with a desktop app or command-line transfer tool.
weight: 30
---

{{< term "sftp" >}} (Secure File Transfer Protocol) is a standard way to
transfer files securely over the internet.

There are many applications that support SFTP. See [SFTP apps](software/_index.md) for a list of recommended apps.

Every {{< term "upload-slot" "cap" >}} on {{< brand >}} has a unique set of
connection details: the SFTP username and password are specific to that upload.

> [!TIP]
> Your password for {{< brand >}} is not the same as an _Upload_ password.

To connect:

1. First install an [SFTP app](software/_index.md) on your computer.
2. Open your upload
   1. Choose your project.
   2. Go to {{< menu-item "recording-uploads" >}},
   3. Choose your existing upload and {{< menu-item "upload-continue" >}} (or create a {{< menu-item "upload-new" >}}])
3. **Recommended:** click on the link and your application will open the connection automatically.
   - OR:
     - Open your SFTP app, then use the **Server URL** with an SFTP app, or make a new connection manually in your SFTP app.
     - For a manual connection, choose **SFTP**, copy the **host** and **port**
   from the URL, then enter the **Username** and **Password** shown on that
   upload.
    - Check that the port is correct - it may not be the default 22.
4. The first time you connect, the app may ask whether to trust the server.
   Check its identity with the site administrator if you don't recognise it.
   Stop if a previously trusted server's fingerprint unexpectedly changes.
5. Check that you can see the remote folder list. You are now connected to
   this **upload**, not to the whole project.

Keep the connection link, login details and screenshots that show them private.

> [!IMPORTANT]
> Every upload slot is unique.
> The upload slots are temporary transfer locations.
> After the upload slot expires, the connection details will no longer work
> and you will not be able to see those files again.

