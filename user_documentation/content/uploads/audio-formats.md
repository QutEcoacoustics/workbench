---
title: Audio formats
description: Accepted file formats, minimum sample rate, and preferred recording quality for remote uploads and posted drives.
weight: 15
---

The same formats are accepted for remote uploads and files sent on a hard
drive. The minimum {{< term "sample-rate" >}} for all formats is **8 kHz** and the
minimum duration is **{{< param "audio_min_duration_seconds" >}} seconds**.

| Format | File extensions | Requirements or preferences               |
| ------ | --------------- | ----------------------------------------- |
| WAVE   | `.wav`          | 16-bit PCM                                |
| FLAC   | `.flac`         | {{< term "lossless-compression" "cap" >}}                      |
| Ogg    | `.ogg`          | Supported {{< term "codec" "plural" >}}: Vorbis, Opus, or FLAC   |
| WebM   | `.webm`         | Supported {{< term "codec" "plural" >}}: Vorbis or Opus          |
| MP3    | `.mp3`          | 320 kbit/s preferred if recording in MP3. |

> [!NOTE]
> If you have WAC format recordings, contact us and we may be able to accommodate them.

## Preferred recordings

{{< brand "cap" >}} is designed for {{< term "audio-recording" "plural" >}}
collected over months or years by passive, omnidirectional microphones. We prefer:

- Unedited {{< term "original-recording" "plural" >}} with uncompressed or lossless audio.
- Long files (typically one hour to one day) rather than clips of individual calls.

If your collection differs, {{< workbench-link "contact-us" >}} to discuss
it before transferring your files.

## Preferred sensors

{{< brand "cap" >}} is designed to process data produced by commerical passive acoustic sensors,
such as:

- Wildlife Acoustics Song Meter series
- Frontier Labs BAR series
- Audiomoth devices

If you're not using one of these devices, there is a good chance your recordings
may still be compatible with our system.

## Minimum {{< term "metadata" >}} requirements

The audio files must contain datestamp in their filename or metadata.
See [Filenames for audio files](https://openecoacoustics.org/resources/metadata-standard/filenames/)
for guidance on naming conventions.

Additionally, when ingesting audio files we need you to assign files to a {{< term "site" >}}
and keep track of the {{< term "utc-offset" >}} used for each deployment (see
[guidance](./utc-offsets.md)) if your sensor does not automatically record the
UTC offset.

## What to avoid uploading

- Edited or compressed files that reduce audio quality
- Short clips of individual calls instead of long, continuous recordings
- Duplicated data
- Lots of short recordings instead of longer continuous recordings.

> [!IMPORTANT]
> Every audio file you upload creates multiple background records and analysis files.
> Uploading lots of short clips slows down processing and makes your data harder to
> manage, so upload longer, continuous recordings whenever possible.
