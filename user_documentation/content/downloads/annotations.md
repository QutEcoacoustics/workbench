---
title: "{term:annotation:cap} exports"
description: "Download sound {term:annotation:plural} as a CSV spreadsheet, filter event rows, and match {term:annotation} times to audio."
weight: 50
---

An {{< term "annotation" >}} marks a sound in a recording. The download is a
**{{< term "csv" >}} file**:
one table of events you can open in a spreadsheet, not a folder of audio clips.

1. Open the **project** for all its annotations, or go to a **site or point**
   first for a smaller set. Choose {{< menu-item "annotations-download" >}}.
2. Choose the {{< term "time-zone" >}} for the dates and times in the table.
   Use **{{< term "utc" >}}** to
   compare events across time zones, or choose the local zone if you want to
   match field notes. Check the selection rather than assuming it is local.
3. Choose **Download Annotations** in the dialog and open the CSV.

   > [!TIP]
   > Keep an unchanged copy before sorting or filtering it.

**Find the rows you need.** A project export can include annotations from
several people or recognisers. Filter the spreadsheet by {{< term "tag" >}},
recording ID or, where supplied, the import identifier for a particular run.

**Match a row to audio.** `audio_recording_id` identifies the recording the 
annotation belongs to. To find the audio in that file corresponding to an 
annotation, use `event_start_seconds` and `event_end_seconds`. These 
are seconds from the start of the recording. 
For example, 12 and 15 mean the annotation starts 12 seconds into the file and lasts 
three seconds. The date and time columns show when the sound happened, in the 
time zone you chose. Changing the time zone doesn't change the seconds columns. 
To hear the sound on {{< brand >}}, open the row's `listen_url`.