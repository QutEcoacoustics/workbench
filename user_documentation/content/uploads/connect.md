---
title: SFTP connection
description: Find upload connection settings and use SFTP with a desktop app or command-line transfer tool.
weight: 30
---

An SFTP app is a software program that uses the Secure File Transfer Protocol to transfer files over the internet.  
You will use an SFTP app to copy files from your computer to our server. Each upload has
its own connection details; your password for {{< brand >}} is not the SFTP
password.

1. Open {{< menu-item "recording-uploads" >}}, choose your upload and go to **Uploading**.
2. Open the **Server URL** with an SFTP app, or make a new connection manually in your SFTP app.
   For a manual connection, choose **SFTP**, copy the **host** and **port**
   from the URL, then enter the **Username** and **Password** shown on that
   upload. Don't assume the port is 22.
3. The first time you connect, the app may ask whether to trust the server.
   Check its identity with the site administrator if you don't recognise it.
   Stop if a previously trusted server's fingerprint unexpectedly changes.
4. Check that you can see the remote folder list. You are now connected to
   this **upload**, not to the whole project.

Keep the connection link, login details and screenshots that show them private.

Choose an [SFTP transfer app](software/_index.md) for step-by-step instructions.
