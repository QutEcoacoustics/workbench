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
  let index;

  async function loadIndex() {
    const [{ default: Fuse }, response] = await Promise.all([
      import("https://cdn.jsdelivr.net/npm/fuse.js@7.5.0/dist/fuse.basic.min.mjs"),
      fetch(search.dataset.index),
    ]);
    if (!response.ok) throw new Error(`Search index: HTTP ${response.status}`);
    return new Fuse(await response.json(), {
      keys: [{ name: "title", weight: 3 }, "section", "body"],
      ignoreLocation: true,
      threshold: 0.3,
    });
  }

  async function update() {
    const query = input.value.trim();
    results.replaceChildren();
    panel.hidden = !query;
    if (!query) return;
    status.textContent = "Searching…";
    let engine;
    try {
      index ??= loadIndex();
      engine = await index;
    } catch (error) {
      index = undefined;
      status.textContent = "Search is unavailable. Use the documentation sections to browse.";
      console.error("Could not search documentation", error);
      return;
    }
    if (panel.hidden || input.value.trim() !== query) return;
    const matches = engine.search(query, { limit: 8 });
    status.textContent = matches.length ? "Matching articles" : "No matching articles. Try another term.";
    results.replaceChildren(...matches.map(({ item }) => {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = item.url;
      link.textContent = item.title;
      li.append(link);
      return li;
    }));
  }

  search.hidden = false;
  input.addEventListener("input", update);
  input.addEventListener("focus", update);
  search.addEventListener("focusout", (event) => {
    if (!search.contains(event.relatedTarget)) panel.hidden = true;
  });
  search.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      input.focus();
      panel.hidden = true;
      event.preventDefault();
    } else if (event.target === input && !panel.hidden && results.firstElementChild) {
      const firstLink = results.firstElementChild.firstElementChild;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        firstLink.focus();
      } else if (event.key === "Enter") {
        event.preventDefault();
        firstLink.click();
      }
    }
  });
}
