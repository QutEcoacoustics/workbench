---
title: Organising Data into a Hierarchy
linkTitle: Hierarchy
description: "What {term:project:plural}, {term:region:plural}, {term:site:plural}, and {term:point:plural} are, and how {term:audio-recording:plural} are organised into a hierarchy."
weight: 10
---

{{< brand "cap" >}} organises audio recordings around three ideas:

- A {{< term "project" >}} is a logical collection of work: the audio
  recordings, places, and permissions for one study or collection.
- A {{< term "region" >}} is a group of sites that belong to the same area.
- A {{< term "site" >}} is a place on the ground where a sensor was deployed
  to collect {{< term "audio-recording" "plural" >}}.

> [!NOTE]
> {{< brand "cap" >}} does not track {{< term "deployment" "plural" >}} directly; it only records the locations and times of audio recordings.
>

{{< drawio "hierarchy" "One project contains two regions. Each region contains sites, and each site holds audio recordings laid out along a time axis." >}}

## A spatial example

{{< term "region" "cap-plural" >}} are a newer concept.
{{< term "site" "plural" >}} can exist directly under a project if regions are not used but this is being phased out.

In a future update, all {{< term "site" "plural" >}} will be required to belong to a {{< term "region" >}}.

Each {{< term "site" >}} marks the spot where an
acoustic sensor is deployed:

{{< drawio "spatial" "A stylised map: the project is the study area, two fuzzy region outlines trace around groups of acoustic sensors, with trees and waterbodies in between. One sensor sits directly in the project without a region." >}}

## These are not folders

Unlike a traditional file system, the hierarchy in {{< brand "cap" >}} does not correspond to physical folders on your computer or in the cloud. Projects, regions, sites, and points are logical groupings used to organise and manage audio recordings within the software. Moving or renaming these entities in {{< brand "cap" >}} does not affect the underlying file storage structure.

## Terminology

The software that powers {{< brand >}} can customise the terminology and labels it uses for different levels of the hierarchy. You may see other instances of the Acoustic Workbench using different terms for regions, sites, and points. Regardless of the terminology, they represent the same concepts:

| Concept         | Original name   | Alternative name |
| --------------- | --------------- | ---------------- |
| Project         | Project         | Project          |
| Region          | Region          | Site             |
| Site            | Site            | Point            |
| Audio Recording | Audio Recording | Audio Recording  |
