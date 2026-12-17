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

## What the public sees

- **By default**, the workbench generates a nearby set of coordinates, typically within a
  few hundred metres of the sensor. It stays the same between visits and is
  recalculated if the recorded coordinates change.
- **A custom set of coordinates** lets a project owner choose what to show instead. It
  need not be near the sensor and does not move when the recorded coordinates
  change.
- **No coordinates** are shown if the owner chooses a custom public location but
  leaves its coordinates blank.

> [!NOTE]
> Custom public locations are not available in the UI and must be set through the {{< term "api" >}}.
> The custom public location feature will be available in the UI in a future release.

> [!IMPORTANT]
> {{< term "location-obfuscation" "cap" >}} does not remove GPS
> {{< term "metadata" >}} from {{< term "original-recording" "plural" >}}.
> [Download permissions](/permissions/allow-download.md) control who can
> obtain those files.
