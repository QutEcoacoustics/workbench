---
title: Location obfuscation
description: "Why a {term:site} can appear at an approximate position or have no map pin, and who can see its recorded coordinates."
weight: 10
aliases:
  - /location-obfuscation/
---

A map pin in {{< brand >}} does not always mark the sensor's position.
To protect equipment and sensitive locations, a {{< term "site" >}} can
have a **public location** that differs from its **recorded coordinates**.

| Who is viewing the site?                                                     | Which location do they see?                       |
| ---------------------------------------------------------------------------- | ------------------------------------------------- |
| A project owner or workbench administrator                                   | The recorded latitude and longitude, if supplied. |
| Anyone else with access, including readers, writers, and signed-out visitors | The public location, if one is shown.             |

The site API follows the same [location permission rules](https://github.com/QutEcoacoustics/baw-server/blob/a119f57de7fd9f4b2b3cd23abec6c092a6a87f80/app/models/site.rb#L436-L452).
When `location_obfuscated` is `true`, the coordinates returned are approximate
or hidden. It does not mean the project itself is public.

## What the public sees

- **By default**, the workbench generates a nearby point, typically within a
  few hundred metres of the sensor. It stays the same between visits and is
  recalculated if the recorded coordinates change.
- **A custom point** lets a project owner choose what to show instead. It
  need not be near the sensor and does not move when the recorded coordinates
  change.
- **No point** is shown if the owner chooses a custom public location but
  leaves its coordinates blank.

> [!IMPORTANT]
> Custom public locations are not available in the UI and must be set through the API. The feature is coming soon.

A public pin is not suitable for measuring exact distances. If your research
needs the recorded coordinates, ask the project owner.

Location obfuscation does not remove GPS metadata from original audio files.
[Download permissions](/permissions/allow-download.md) control who can
obtain those files.
