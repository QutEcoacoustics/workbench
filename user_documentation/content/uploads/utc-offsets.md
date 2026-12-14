---
title: UTC offsets
description: How to set and correct UTC offsets for uploaded files.
weight: 120
---

Any device with a clock is set with a relative offset from UTC (Coordinated Universal Time).

For example, your wristwatch in Brisbane Australia is probably set to `UTC+10:00`
(10 hours ahead of Coordinated Universal Time - the Brisbane time zone).

Many sensors - especially older sensors - have no concept of time zones and
record time stamps according to their on-board clock.

Now when you upload files from such sensors we need to know if you configured that
sensor's clock, and if so what time it was configured to (its UTC offset).
This is information only you can provide accurately and is important
for us so we can accurately interpret the time stamps in your uploaded files.

Let's work through some examples:

## Brisbane

Brisbane's timezone is `UTC+10:00` (10 hours ahead of Coordinated Universal Time).
It rarely changes, as Brisbane does not observe daylight saving time, so it remains at `UTC+10:00` throughout the year.

You configure your sensor's clock to the local time in Brisbane, which is `UTC+10:00` before every
deployment as part of your deployment protocol.

You choose `UTC+10:00` when you do uploads.

## NSW  &Daylight Saving Time (and you change your clock)

You work in NSW (New South Wales), which observes daylight saving time.

Your deployment protocol requires you to set your sensor's clock to the local time in NSW,
which changes between UTC+10:00 (standard time) and UTC+11:00 (daylight saving time) depending on the time of year.

When you upload your files:

- You choose `UTC+10:00` when your sensor's clock is set to standard time and you deployed during standard time.
- You choose `UTC+11:00` when your sensor's clock is set to daylight saving time and you deployed during daylight saving time.

You keep a record of what time (including the UTC offset!) you used for each deployment, so you can accurately report it when uploading your files.

## NSW & Daylight Saving Time (and you do not change your clock)

You work in NSW (New South Wales), which observes daylight saving time.
You decided that since your sensors are deployed across DST transitions, you will not change their clocks and will keep them on a fixed time 
for consistency.

This is a valid approach but only you know if you've done it and you have to tell us what you did.

You always configure your clock when you deploy your sensors and you always use standard time, even during daylight saving time periods.

When you upload your files, you should always choose `UTC+10:00` since that is the fixed time you used for your sensor's clock.

## You did a deployment during a DST transition across the border of NSW and SA

(Yes this really happened).

Over a weekend you deployed sensors to 4 locations:

- Location 1 in NSW during standard time
- Location 2 in NSW during daylight saving time
- Location 3 in SA during standard time
- Location 4 in SA during daylight saving time

Your protocol states that you should always set your sensor's clock to the local time at the deployment location, regardless of whether it is standard time or daylight saving time.

Thus when you upload your files you need to choose the correct UTC offset for each deployment location based on the local time you set on your sensor's clock:

- For Location 1 in NSW during standard time, choose `UTC+10:00`.
- For Location 2 in NSW during daylight saving time, choose `UTC+11:00`.
- For Location 3 in SA during standard time, choose `UTC+9:30`.
- For Location 4 in SA during daylight saving time, choose `UTC+10:30`.

You kept a record of this information, including the local time and corresponding UTC offset for each deployment location, so you can accurately report it when uploading your files.

## You live in any other country with any other timezone

The important thing is to always record the local time and corresponding UTC offset for each deployment, so you can accurately report it when uploading your files.

## You used a newer sensor that is UTC-offset aware

Newer sensors, especially those with GPS capabilities, are often automatically aware of the UTC offset based on their location and the current time.

In these cases we should detect that we have enough information to automatically determine the correct UTC offset for each deployment based on the sensor's recorded local time and location.

However, it is still good practice to keep a record of the local time and corresponding UTC offset for each deployment, in case the automatic detection fails or needs verification.

