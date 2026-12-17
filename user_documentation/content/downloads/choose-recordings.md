---
title: A batch of recordings
description: "Select recordings by {term:project} location, date range, and time of day before downloading a batch."
weight: 20
---

Downloading large numbers of recordings is not done in your web browser. Instead, we provide a script you can run in a terminal on your computer. 
This is more reliable for large numbers of files which might take a long time.

1. Sign in to {{< brand >}} and open the project, site, or point you want. Starting at a
   **point** limits the selection to that recording location.
2. Choose {{< menu-item "recordings-download" >}}. Use **Filter by date** to set the period.
   The dates here use **{{< term "utc" >}}**: if a local morning is missing, widen
   the date range by a day and check the results.
3. To select a daily window, choose **Filter by time of day**.
   - A recording
     that overlaps that window is included **in full**. For example, selecting
     06:00 to 06:15 does not cut each file to 15 minutes.
   - The time of day is in the {{< term "time-zone" >}} set for the site. If a site is listed as
     missing a time zone, ask the owner to set it before relying on this filter.
   - By default, **Ignore day light savings (DST)** is ticked, so the filter
     uses the site's standard time all year. During daylight saving time, this
     is one hour behind the local clock. Untick it to match the local clock
     instead.
4. In the preview of the selection shown on the page,
   check a few rows: do the site, recorded time, duration and filenames look
   right? Start with a small selection before requesting a season's worth.
5. Choose **Download Script**. 
   - This only downloads a script that you run on your computer for **the filter you set**.
   - It doesn't download the actual audio yet.
   - If you change the filters, download a fresh script.
   - Instructions for running the script are on the [next page](run-downloader.md).
