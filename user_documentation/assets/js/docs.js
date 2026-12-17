const toggle = document.querySelector(".sidebar-toggle");
toggle.hidden = false;
toggle.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", toggle.getAttribute("aria-expanded") !== "true");
});

const search = document.querySelector(".docs-search");
if (search) enableSearch(search);

function enableSearch(search) {
  const input = search.querySelector("input");
  const panel = search.querySelector(".search-panel");
  const status = panel.querySelector("[role=status]");
  const results = panel.querySelector("ul");
  const labels = JSON.parse(document.getElementById("search-labels").textContent);
  const toIndexedWords = createQueryRemapper(labels);
  let client;
  let latest = 0;

  async function update() {
    const query = input.value.trim();
    const current = ++latest;
    results.replaceChildren();
    panel.hidden = !query;
    if (!query) return;
    status.textContent = "Searching…";
    let matches;
    try {
      client ??= import(search.dataset.searchClient).then(({ createSearch }) => createSearch());
      matches = await findArticles(await client, [query, toIndexedWords(query)]);
    } catch (error) {
      // A failed index load stays cached in the client, so start afresh next time.
      client = undefined;
      if (current !== latest) return;
      status.textContent = "Search is unavailable. Use the documentation sections to browse.";
      console.error("Could not search documentation", error);
      return;
    }
    if (current !== latest || panel.hidden) return;
    status.textContent = matches.length ? "Matching articles" : "No matching articles. Try another term.";
    results.replaceChildren(...matches.map((match) => {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = match.url;
      link.textContent = resolvePlaceholders(match.title, labels);
      li.append(link);
      return li;
    }));
  }

  // Up and Down cycle through the search box and each result, so Up from the first result
  // returns to the search box. Enter on a result follows its link as usual.
  function moveFocus(step) {
    const stops = [input, ...results.querySelectorAll("a")];
    const position = stops.indexOf(document.activeElement);
    stops.at((position + step) % stops.length).focus();
  }

  search.hidden = false;
  input.addEventListener("input", update);
  input.addEventListener("focus", () => {
    if (panel.hidden) update();
  });
  search.addEventListener("focusout", (event) => {
    if (!search.contains(event.relatedTarget)) panel.hidden = true;
  });
  search.addEventListener("keydown", (event) => {
    if (panel.hidden) return;
    if (event.key === "Escape") {
      input.focus();
      panel.hidden = true;
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      moveFocus(event.key === "ArrowDown" ? 1 : -1);
    } else if (event.key === "Enter" && event.target === input) {
      results.querySelector("a")?.click();
    } else {
      return;
    }
    event.preventDefault();
  });
}

// Runs each distinct query and merges the results, keeping a page's best score.
async function findArticles(index, queries, limit = 8) {
  const found = await Promise.all([...new Set(queries)].map((query) => index.search(query, { limit })));
  const best = new Map();
  for (const match of found.flatMap(({ results }) => results)) {
    const previous = best.get(match.url);
    if (!previous || match.score > previous.score) best.set(match.url, match);
  }
  return [...best.values()].sort((a, b) => b.score - a.score).slice(0, limit);
}

// Hugo indexes titles, link titles, and descriptions straight from front matter, so the index
// holds placeholders such as "{term:site:plural}" rather than the labels readers see. The two
// functions below bridge that gap. Both can go once templates can set the indexed text:
// https://github.com/gohugoio/hugo/issues/15746
//
// `labels` maps each placeholder to its label, e.g. { "{term:site:plural}": "points" }.

// Replaces placeholders in indexed text with their labels, e.g. for result titles.
function resolvePlaceholders(text, labels) {
  // Matches one whole placeholder: "{", then "term" or "brand", then any characters except
  // braces (the optional key and form, such as ":site:plural"), then "}".
  return text.replace(/\{(?:term|brand)[^{}]*\}/g, (placeholder) => labels[placeholder] ?? placeholder);
}

// Returns a function that rewrites a query so renamed labels become the words the index holds
// for their placeholder. The index splits "{term:site:plural}" into "term", "site", and "plural",
// so on an instance that calls sites "points", "move points" becomes "move site".
function createQueryRemapper(labels) {
  const indexedWords = new Map();
  for (const [placeholder, label] of Object.entries(labels)) {
    // Captures the glossary key in "{term:key}" or "{term:key:form}". Brand placeholders have no
    // key, so "brand" is the only word they add to the index.
    const key = /^\{term:([^:}]+)/.exec(placeholder)?.[1];
    const words = key ? key.replaceAll("-", " ") : "brand";
    // Terms still labelled by their key already match, and stemming covers their plurals.
    if (key && labels[`{term:${key}}`].toLowerCase() === words) continue;
    indexedWords.set(label.toLowerCase(), words);
  }
  if (!indexedWords.size) return (query) => query;

  // Matches any label as whole words ("\b" on both sides, so "point" skips "endpoint"),
  // ignoring case ("i") and everywhere in the query ("g"). Longer labels come first so the
  // alternation prefers "the A2O" to "A2O". Escaping stops characters such as "." or "(" in a
  // label acting as regular expression syntax.
  const alternatives = [...indexedWords.keys()]
    .sort((a, b) => b.length - a.length)
    .map((label) => label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`\\b(?:${alternatives.join("|")})\\b`, "gi");
  return (query) => query.replace(pattern, (label) => indexedWords.get(label.toLowerCase()));
}
