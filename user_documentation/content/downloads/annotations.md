---
title: "{term:annotation:cap} exports"
description: "Download sound {term:annotation:plural} as a CSV spreadsheet, filter event rows, and match {term:annotation} times to audio."
weight: 50
---

An annotation marks a sound in a recording. The download is a **CSV file**:
one table of events you can open in a spreadsheet, not a folder of audio clips.

1. Open the **project** for all its annotations, or go to a **site or point**
   first for a smaller set. Choose {{< menu-item "download-annotations" >}}.
2. Choose the time zone for the dates and times in the table. Use **UTC** to
   compare events across time zones, or choose the local zone if you want to
   match field notes. Check the selection rather than assuming it is local.
3. Choose **Download Annotations** in the dialog and open the CSV. Keep an
   unchanged copy before sorting or filtering it.

**Find the rows you need.** A project export can include annotations from
several people and detectors. Filter the spreadsheet by tag, recording ID or,
where supplied, the import identifier for a particular run.

**Match a row to audio.** Use the recording ID to find the original. Start
and end offsets are seconds **from the start of that recording**, not clock
times. A row from 12 to 15 seconds marks a three-second sound. Changing the
export time zone doesn't move that sound within the file.
