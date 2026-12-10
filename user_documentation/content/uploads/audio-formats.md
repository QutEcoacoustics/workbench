---
title: Audio formats
description: Accepted file formats, minimum sample rate, and preferred recording quality for remote uploads and posted drives.
weight: 15
---

The same formats are accepted for remote uploads and files sent on a hard
drive. The minimum sample rate for all formats below is **8 kHz**.

| Format | File extensions         | Requirements or preferences                                  |
| ------ | ----------------------- | ------------------------------------------------------------ |
| WAVE   | `.wav`                  | 16-bit PCM                                                   |
| WAC    | `.wac`                  | WAC-0 encoding preferred                                     |
| FLAC   | `.flac`                 | Lossless compression                                         |
| Ogg    | `.ogg`, `.oga`, `.opus` | The audio codec inside the container must also be supported. |
| WebM   | `.webm`                 | —                                                            |
| MP3    | `.mp3`                  | 320 kbit/s preferred if recording in MP3.                    |

## Preferred recordings

{{< brand "cap" >}} is designed for {{< term "audio-recording" "plural" >}}
collected over months or years by passive, omnidirectional microphones. We prefer:

- Original, unedited files with uncompressed or lossless audio.
- Long files (typically one hour to one day) rather than clips of individual calls.

If your collection differs, {{< workbench-link "contact-us" >}} to discuss
it before transferring your files.

## Antipatterns

- Edited or compressed files that reduce audio quality.
- Short clips of individual calls instead of long, continuous recordings.
- Uploading duplicated data
- Lots of small samples files instead of longer continuous recordings.

### The many small files problem

Every {{< term "audio-recording" >}} generates a file but also:

- 2 metadata records in our database
- A corresponding entry in the file system for each recording
- N analysis records in our database
- N analysis result artifacts generated for each recording

This multiplication of records and files can quickly become unmanageable when dealing with many small audio files. It increases storage requirements, complicates data management, and can slow down analysis workflows. Therefore, it is preferable to upload longer, continuous recordings whenever possible.