---
title: "Organisation"
description: "Do and don't rules for naming {term:site:plural} and keeping one location's {term:audio-recording:plural} together across sensors, deployments, and years."
weight: 20
---

A {{< term "site" >}} represents **one location on the ground**, for as long
as that location is studied. Sensors come and go; the
{{< term "site" >}} stays.

> [!TIP]
> Most acoustics sensors can detect signal with a radius of 10
> to 100 meters depending on their sensitivity and configuration.

It is up to you to determine what constitutes a separate site.

## Example: two locations

Each row is named after one {{< term "site" >}}. The spans show its
{{< term "audio-recording" "plural" >}}, labelled with the sensor that
made them.

```mermaid
---
displayMode: compact
config:
  gantt:
    useWidth: 800
---
gantt
  accTitle: Two locations, one recording timeline each
  accDescr: Boardwalk and Ridge mallee each occupy one row, with gaps between recording spans. Sensor A is deployed twice at Boardwalk, then later moves to Ridge mallee. Sensor B continues recording at Boardwalk.
  title One timeline per {{< term-label "site" >}}
  dateFormat YYYY-MM-DD
  axisFormat %Y
  tickInterval 12month
  todayMarker off
  section Boardwalk
    Sensor A : boardwalk_a1, 2022-01-01, 2022-09-01
    Sensor A : boardwalk_a2, 2023-01-01, 2023-09-01
    Sensor B : boardwalk_b, 2024-01-01, 2025-01-01
  section Ridge mallee
    Sensor C : ridge_c1, 2022-04-01, 2023-01-01
    Sensor C : ridge_c2, 2023-01-01, 2024-01-01
    Sensor A : ridge_a, 2024-01-10, 2025-01-01
```

- Blank stretches are gaps in the {{< term "audio-recording" "plural" >}},
  not new {{< term "site" "plural" >}}.
- Sensor A returns to Boardwalk after a gap. Both deployments belong to
  **Boardwalk**.
- Sensor A later moves to Ridge mallee. Its new
  {{< term "audio-recording" "plural" >}} belong to **Ridge mallee**, while
  sensor B continues at Boardwalk.

## Do provide accurate {{< term "metadata" >}}

- Choose a good name
- Provide a description
- Do enter accurate coordinates for the {{< term "site" >}} location
  - Accurate metadata ensures collected data is useful
  - Helps maintain consistency across different deployments and sensors
  - Location data is fed to analyses and visualisations, improving the accuracy and relevance of results
  - Location data is protected! There is no reason to withhold accurate coordinates from the {{< term "site" >}} metadata. The {{< term "location-obfuscation" >}} feature is explained in the [location protection guide](/data-sensitivity/location-obfuscation.md).
- Choose a timezone for your {{< term "site" >}}

## Do keep recordings together

Add new {{< term "audio-recording" "plural" >}} to the **existing**
{{< term "site" >}} for that location, even after a sensor is replaced or
redeployed. The replacement sensor continues the same recording timeline,
not a separate one.

```mermaid
---
displayMode: compact
---
gantt
  accTitle: Do - keep one recording timeline at Boardwalk
  accDescr: Sensor A records twice at Boardwalk, with a gap between deployments. Sensor B later continues on that same row. All recordings belong to one {{< term-label "site" >}}.
  title Keep the same {{< term-label "site" >}}
  dateFormat YYYY-MM-DD
  axisFormat %Y
  tickInterval 12month
  todayMarker off
  section Boardwalk
    Sensor A : sensor_a1, 2022-01-01, 2022-09-01
    Sensor A : sensor_a2, 2023-01-01, 2023-09-01
    Sensor B : sensor_b, 2024-01-01, 2025-01-01
```

Both sensors contribute to **one stream of
{{< term "audio-recording" "plural" >}}**, in one timeline.

### Don't split a {{< term "site" >}}

Don't create a new {{< term "site" >}} for each deployment, sensor, or year
at the same location. That splits its recording history and makes long-term
comparisons harder.

```mermaid
---
displayMode: compact
---
gantt
  accTitle: Don't - split one location into separate {{< term-label "site" "plural" >}}
  accDescr: Incorrect example. Three deployments at Boardwalk are split into separate {{< term-label "site" >}} records named Boardwalk 2022, Boardwalk 2023, and Boardwalk 2024, instead of sharing one row.
  title Incorrect - one location split into three
  dateFormat YYYY-MM-DD
  axisFormat %Y
  tickInterval 12month
  todayMarker off
  section Boardwalk 2022
    Sensor A : crit, split_2022, 2022-01-01, 2022-09-01
  section Boardwalk 2023
    Sensor A : crit, split_2023, 2023-01-01, 2023-09-01
  section Boardwalk 2024
    Sensor B : crit, split_2024, 2024-01-01, 2025-01-01
```

> [!TIP]
> Splitting a location by study or year is a common pattern
> and is useful for organising your files locally.
> However, our database has sufficient metadata to filter, split, and group by
> by any temporal span at any time.
>
> Splitting a site by study or year thus breaks the continuity of its recording history and makes our other features (like reports, mapping, and meta-analysis) less effective.

### Don't split a {{< term "region" >}}

Don't create regions for each deployment, sensor, or year within the same geographical area. That splits the recording history of the region and makes long-term comparisons harder.

In this example the user has split the {{< term "region" >}} _North Marsh_ into separate records for each year, instead of keeping one continuous timeline.

```mermaid
---
displayMode: compact
config:
  gantt:
    leftPadding: 240
    useWidth: 800
---
gantt
  accTitle: Don't - split one location into separate {{< term-label "region" "plural" >}}
  accDescr: Incorrect example. Consecutive deployments at North Marsh are split into separate {{< term-label "region" >}} records by year.
  title Incorrect - a set of {{< term-label "site" "plural" >}} split into separate {{< term-label "region" "plural" >}}
  dateFormat YYYY-MM-DD
  axisFormat %Y
  tickInterval 12month
  todayMarker off
  section North Marsh 2021: Location A
    Sensor A : crit, split_2021, 2021-01-01, 2021-09-01
  section North Marsh 2021: Location B
    Sensor B : crit, split_2021_b, 2021-02-01, 2021-09-01
  section North Marsh 2021: Location C
    Sensor C : crit, split_2021_c, 2021-03-01, 2021-09-01
  section North Marsh 2022: Location A
    Sensor A : crit, split_2022, 2022-01-01, 2022-09-01
  section North Marsh 2022: Location B
    Sensor B : crit, split_2022_b, 2022-02-01, 2022-09-01
  section North Marsh 2022: Location C
    Sensor C : crit, split_2022_c, 2022-03-01, 2022-09-01
  section North Marsh 2023: Location A
    Sensor A : crit, split_2023, 2023-01-01, 2023-09-01
  section North Marsh 2023: Location B
    Sensor B : crit, split_2023_b, 2023-02-01, 2023-09-01
  section North Marsh 2023: Location C
    Sensor C : crit, split_2023_c, 2023-03-01, 2023-09-01
```

## Do choose a descriptive name

Choose a name that describes the location, such as a landmark or habitat:

- *Boardwalk*
- *North-east lagoon*
- *Ridge mallee*

```mermaid
---
displayMode: compact
---
gantt
  accTitle: Do - name each recording timeline after its location
  accDescr: The rows remain named Boardwalk and Ridge mallee even when the sensors recording at those locations change.
  title Names describe the place
  dateFormat YYYY-MM-DD
  axisFormat %Y
  tickInterval 12month
  todayMarker off
  section Boardwalk
    Sensor A : named_boardwalk_a1, 2022-01-01, 2022-09-01
    Sensor A : named_boardwalk_a2, 2023-01-01, 2023-09-01
    Sensor B : named_boardwalk_b, 2024-01-01, 2025-01-01
  section Ridge mallee
    Sensor C : named_ridge_c1, 2022-04-01, 2023-01-01
    Sensor C : named_ridge_c2, 2023-06-01, 2024-01-01
    Sensor A : named_ridge_a, 2024-05-01, 2025-01-01
```

### Avoid non-descriptive names

Avoid names like:

- *Sensor A*
- *ARU123* / *SM40008*
- *KNPP105*
- *Site 69*

Initialisms, acronyms, and hardware codes do not describe the location and should be avoided.
They are only useful to people familiar with the hardware, and do not convey meaningful information about the location itself.

You do not need to avoid spaces or special characters in site names.

### Don't name a site after a sensor

A sensor can move between locations, or break and be retired,
and several sensors can serve one
{{< term "site" >}} over its lifetime. A hardware name such as *ARU124*
does not identify a fixed place only what hardware was deployed there.

Here, the {{< term "site" "plural" >}} have been incorrectly named
*Sensor A* and *Sensor B*. The span labels show the actual locations:
Boardwalk's history is split across two rows, and the *Sensor A* row
mixes two different places.

```mermaid
---
displayMode: compact
---
gantt
  accTitle: Don't - use a sensor name for a {{< term-label "site" >}}
  accDescr: Incorrect example. A {{< term-label "site" >}} named Sensor A contains recordings from Boardwalk and then Ridge mallee. A {{< term-label "site" >}} named Sensor B contains later recordings from Boardwalk. Sensor-based names both mix locations and split one location's history.
  title Incorrect - names follow the hardware
  dateFormat YYYY-MM-DD
  axisFormat %Y
  tickInterval 12month
  todayMarker off
  section ARU123
    ARU123 : crit, hardware_a_boardwalk1, 2022-01-01, 2022-09-01
    ARU123 : crit, hardware_a_boardwalk2, 2022-10-01, 2023-04-01
    ARU123 : crit, hardware_a_ridge, 2023-05-01, 2024-01-01
  section ARU124
    ARU124 : crit, hardware_b_boardwalk, 2022-06-01, 2024-01-01
    ARU123 : crit, hardware_a_boardwalk, 2024-01-15, 2025-03-01
```

> [!WARNING]
> If {{< term "audio-recording" "plural" >}} for one location have already
> been split across several {{< term "site" "plural" >}},
> {{< workbench-link "contact-us" >}} for advice before moving anything.
