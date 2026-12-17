---
title: Upload stages
description: Track a batch upload from file transfer through scanning, review, processing and completion.
weight: 70
---

An upload (sometimes called a *harvest*)  has several distinct stages, some of which take some time to run on our server. You can close your browser 
while a stage is running and return to the upload page later to check the progress, without losing any work. 


| Stage      | What happens                                                           | What you do                                                                                                                                                                                |
| ---------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| New Upload | You choose how to send the files.                                      | Choose {{< menu-item "upload-batch" >}} for files already on a card or drive.                                                                                                              |
| Uploading  | You copy files into the upload.                                        | Check your transfer queue, close the transfer app, then choose {{< menu-item "upload-finished-uploading" >}} after all the files have copied to proceed to the next step.                  |
| Scanning   | {{< brand "cap" >}} lists the files it received.                       | Wait. You can close your browser and come back later to check progress.                                                                                                                    |
| Extraction | The workbench reads recording details, checks the files, and repairs some problems automatically. | Wait for **Review**. You can close your browser and come back later to check progress.                                                                                                     |
| Review     | You can see which files have missing information or warnings.          | [Check the folders, locations and times](review.md). This is the last chance to correct a batch. After hitting {{< menu-item "upload-continue" >}} to proceed, no more changes can be made |
| Processing | The audio recordings you confirmed are added to the project.           | No more changes can be made to this upload.                                                                                                                                                |
| Complete   | The upload is complete and the audio files  are ready.                 | Check **uploaded recordings** and the **upload report**. You can save the upload report  if you need a record of what happened.                                                            |


> [!NOTE]
> You can only transfer files during the **Uploading** stage.
> During every other stage  the upload is being processed and we 
> close the connection to prevent inaccurate {{< term "metadata" >}} and validation errors.