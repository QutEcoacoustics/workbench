---
title: Connection problems
description: Troubleshoot SFTP connection failures, interrupted transfers and other problems while uploading recordings.
weight: 100
---

| What you see | What to try |
| --- | --- |
| No {{< menu-item "upload-new" >}} button | Check [both upload permissions](/permissions/allow-upload.md). |
| The connection link does nothing | Open WinSCP or Cyberduck yourself. Create an **{{< term "sftp" >}}** connection using the host, port, username and password from this upload. |
| The app rejects the login | Reopen the current upload in {{< brand >}}. Use its SFTP login details, not your personal account or a saved login for another batch. A batch in **Review** is not accepting transfers; use **Upload more files** first. |
| The connection times out | Check the host and port. If you are on a managed network, ask your IT team if outgoing SFTP to that host and port is allowed. Don't send them your upload password. |
| The transfer is slow or stops halfway | Keep your computer awake and use a wired connection if possible. Check the transfer queue for failed files. Reconnect to the same open batch and finish missing files before choosing **Finished uploading**. |

If the problem persists, send support the **link to the upload page**, the
stage, the app you used, and its error message. Do **not** send the SFTP
connection link, which can include your password.
