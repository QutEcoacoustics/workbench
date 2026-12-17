# Acoustic Workbench user documentation

Write user-facing articles in [content/](content/). Keep editorial notes outside it.

## Writing style

- Write prose and comments in UK English. Use US English for code, identifiers, and file names.
- Use the Oxford comma. 
- Prefer lists to inline lists
- Always number step-by-step instructions.
- Use ISO 8601 for dates and times, e.g. `2025-04-03T06:30:00+10:00`.
- Call the software a *workbench*, not an *archive*. Use the brand shortcode in prose.
- Keep titles short. Put search terms in `description` and use `linkTitle` for a shorter sidebar label.

## Shortcode guide

| What you're writing | Example                                                   | When to use it                                                                                                                                                            |
| ------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Workbench menu item | `Choose {{< menu-item "edit-permissions" >}}.`            | Shows the action's label and optional icon, not a clickable button. Use **bold** for other controls.                                                                      |
| Icon                | `{{< icon "upload-warning" >}}`                            | Uses a configured Bootstrap Icon, colour, and accessible label from [icons.yaml](data/icons.yaml).                                                                       |
| Brand name          | `Sign in to {{< brand >}}.`                               | Links to the workbench with its configured article: *the A2O* or *Ecosounds*. Use `{{< brand "cap" >}}` at a sentence start or `{{< brand "bare" >}}` for the name alone. |
| Client or API link  | `{{< workbench-link "contact-us" >}}`                     | Uses the destination and visible title from [workbench_links.yaml](data/workbench_links.yaml).                                                                            |
| Glossary term       | `{{< term "site" "plural" >}}`                            | Links the configured label to its [definition](data/glossary.yaml). Omit the form for singular; other forms are `cap` and `cap-plural`.                                   |
| Shared value        | `{{% param "audio_min_duration_seconds" %}}`             | Uses Hugo's built-in shortcode to insert a value from `params` in [config.yaml](config.yaml). Define shared values there instead of repeating them in articles. |
| Diagram label       | `{{< term-label "site" "plural" >}}`                      | Same forms as `term`, without a link. Use in Mermaid or D2 source.                                                                                                        |
| Editable diagram    | `{{< drawio "hierarchy" "Project and site hierarchy" >}}` | Loads `hierarchy.drawio.svg` from beside the article's `index.md`. Export the SVG with its editable diagram embedded.                                                     |

Mermaid code fences also support `term-label`. Include `accTitle` and `accDescr`
for accessibility. Diagrams scroll on narrow screens rather than shrinking their
text. For recording timelines, use Gantt's `displayMode: compact` with one section
per site, labelled with its name. Gaps and repeat deployments at that location
stay on the same row.

Gantt rows cycle through four colours by site row, not by sensor: the instance's
exact `primary_color`, then blue, green, and purple. Labels on the primary colour
automatically use black or white for contrast. For incorrect examples, tag each
span `crit` (for example, `Sensor A : crit, a1, 2022-01-01, 2022-09-01`) to show
it in red; no per-diagram configuration is needed.

**Adding a menu item:**

1. Find the action in the client's `baw-action-menu`.
2. Add a lowercase, hyphenated key to [menu_items.yaml](data/menu_items.yaml) with the exact `title` and an optional [Bootstrap Icons](https://icons.getbootstrap.com/) `icon`. Omit `icon`, leave it empty, or set it to `null` for a label without an icon.
3. Set `class` to match the button in the client. Use `theme` for the workbench gradient or `primary` for Bootstrap blue. The other Bootstrap options are `secondary`, `success`, `danger`, `warning`, and `info`. Prefix any of the seven with `outline-` for an outline, e.g. `class: outline-primary`. Omit `class` for a neutral menu item.
4. Use the key in `menu-item` rather than repeating the label in prose.

### Terms in front matter

Shortcodes only run in the body. In `title`, `linkTitle`, and `description`, use
plain-text term placeholders instead:

```yaml
title: "Organising {term:site:plural}"
linkTitle: "{term:site:cap-plural}"
description: "Keep each {term:site}'s {term:audio-recording:plural} together."
```

- `{term:site}` uses the configured singular label. Optional forms are `cap`, `plural`, and `cap-plural`, as with the `term` shortcode.
- Quote the whole YAML value. Unknown terms, invalid forms, and malformed placeholders fail the build.
- Labels are replaced in headings, browser titles, navigation, cards, FAQ entries, search, and RSS. URLs and aliases do not change.
- Only marked terms are replaced. Keep literal names when discussing terminology on other workbenches.
- Use `{brand}`, `{brand:cap}`, or `{brand:bare}` for the workbench name, as with the `brand` shortcode. In front matter it is plain text, not a link.

## Alerts

Use [GitHub alert syntax](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#alerts) sparingly:

```markdown
> [!TIP]
> Check the site ID against your field notes.
```

- `NOTE`: useful context, even for readers who skim. Uses Bootstrap's info colour.
- `TIP`: an easier or better way to do something.
- `IMPORTANT`: information needed to succeed.
- `WARNING`: something that needs attention to avoid a problem.
- `CAUTION`: a risky or irreversible action.

Hugo fails the build for any other type, or for a marker without `!`.

## Links

Use Markdown for links between docs pages and to other websites. Hugo resolves content paths to published URLs and fails the build if it cannot find an internal page or resource.

- Within a section: `[API tokens](token.md)`. Across sections: `[Prepare a batch](/uploads/prepare.md)`. Use `_index.md` for a section overview.
- For a heading: `[Folder layout](mailing-data.md#folder-layout)` or `[Folder layout](#folder-layout)` on the same page.
- For this workbench or its API, use a registered name, e.g. `{{< workbench-link "openapi" >}}`. To add a destination, give it a key in [workbench_links.yaml](data/workbench_links.yaml), a visible `title`, a `path` beginning with `/`, and a `type` of `client` or `api`. The type selects the instance's `client_domain` or `api_domain`.
- For other websites: `[Hugo](https://gohugo.io/)`. Links to other hosts get an external-link icon automatically.

## Stable links from the client

The [stable link registry](data/stable_links.yaml) lists alias paths that must keep working. Hugo fails the build if a registered alias is missing or claimed by multiple pages.

1. When the client needs a support link, choose an unused `snake_case` name independent of the page title (e.g. `project_permissions`).
2. Add `/project_permissions/` to the registry and to the target page's front matter: `aliases: [/project_permissions/]`.
3. Build and publish the docs before linking to `project_permissions/` from the client's configured docs base URL.

When an article moves, keep the alias with its content. Never reuse it for another topic. Between docs pages, link to the content file, not its alias.

## Development

- **Navigation:** The overview and section indexes show child pages as cards ordered by `weight`, then date and resolved labels for ties. Card titles and descriptions come from front matter. Use `_index.md` for an optional introduction, not a manual contents list. Nested sections form collapsible sidebar groups; the current page's ancestor groups open automatically. Previous and Next follow the same order.
- **FAQ:** The index shows each question and its Hugo summary, without cards. Put `<!--more-->` on its own line between the short answer and any further detail. A **see more...** link appears only when the summary leaves content out.
- **Instances:** Override [config.yaml](config.yaml) for each deployment. Set `client_domain`, `api_domain`, and `brand_name`; set `brand_article: "the"` for the A2O and leave it empty for Ecosounds. `primary_color` is a quoted six-digit hex colour. `logo` accepts a path under `static/` or an HTTPS URL. Override `params.terms` to relabel concepts.
- **Assets:** Keep custom CSS and JavaScript in [assets/](assets/) and load them through Hugo Pipes. Use pinned CDN libraries rather than vendoring.
- **Search:** Hugo's [built-in search](https://gohugo.io/configuration/search/) indexes sections and articles, configured under `search` in [config.yaml](config.yaml). [docs.js](assets/js/docs.js) loads Hugo's search client on first use; no search service or Node build is needed. Hugo indexes front matter before placeholders are replaced, so the script shows resolved labels and also searches for the term keys behind renamed labels. It reads the labels from the `search-labels` JSON script element. Up and Down move between the search box and results.

From the repository root, with Hugo 0.172 or later:

1. Preview: `hugo server --source user_documentation`
2. Check the build: `hugo --source user_documentation --renderToMemory --panicOnWarning`
3. Build for an instance: `hugo --source user_documentation --config config.yaml,/path/to/instance.yaml`
