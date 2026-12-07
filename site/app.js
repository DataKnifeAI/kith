(() => {
  const catalogUrl = "catalog.json";
  const membersUrl = "members.json";

  const board = document.getElementById("board");
  const paths = document.getElementById("paths");
  const peopleGrid = document.getElementById("people-grid");
  const heroWelcome = document.getElementById("hero-welcome");
  const heroHousehold = document.getElementById("hero-household");
  const themeToggle = document.getElementById("theme-toggle");

  const memberNames = new Map();

  function esc(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function ownerChips(owners = []) {
    return owners
      .map((id) => {
        const name = memberNames.get(id) || id;
        return `<span class="chip">${esc(name)}</span>`;
      })
      .join("");
  }

  function tagChips(tags = []) {
    return tags.map((tag) => `<span class="chip">#${esc(tag)}</span>`).join("");
  }

  function renderPaths(list = []) {
    paths.innerHTML = list
      .map((path) => {
        const external = String(path.target || "").startsWith("http");
        const rel = external ? ' rel="noopener" target="_blank"' : "";
        return `
      <a class="path" href="${esc(path.target)}"${rel}>
        <h3>${esc(path.title)}</h3>
        <p>${esc(path.body)}</p>
      </a>`;
      })
      .join("");
  }

  function renderSections(sections = []) {
    board.innerHTML = sections
      .map((section) => {
        const items = (section.items || [])
          .map((item) => {
            const link =
              item.url && item.linkLabel
                ? `<a class="item-link" href="${esc(item.url)}" ${
                    String(item.url).startsWith("http") ? 'rel="noopener" target="_blank"' : ""
                  }>${esc(item.linkLabel)}</a>`
                : "";
            return `
          <article class="item">
            <div class="item-top">
              <h3>${esc(item.name)}</h3>
              <span class="status" data-status="${esc(item.status || "active")}">${esc(
                item.status || "active"
              )}</span>
            </div>
            <p>${esc(item.blurb || "")}</p>
            <div class="meta-row">
              ${ownerChips(item.owners)}
              ${tagChips(item.tags)}
            </div>
            ${link}
          </article>`;
          })
          .join("");

        return `
        <section class="board-section" id="section-${esc(section.id)}">
          <div class="section-head">
            <h2>${esc(section.title)}</h2>
            <p class="section-sub">${esc(section.subtitle || "")}</p>
          </div>
          <div class="item-grid">${items}</div>
        </section>`;
      })
      .join("");
  }

  function renderPeople(members = []) {
    peopleGrid.innerHTML = members
      .map(
        (member) => `
      <article class="person">
        <h3>${esc(member.name)}</h3>
        <p>${esc(member.blurb || "")}</p>
      </article>`
      )
      .join("");
  }

  function cycleTheme() {
    const order = ["system", "light", "dark"];
    const current = document.documentElement.getAttribute("data-theme") || "system";
    const next = order[(order.indexOf(current) + 1) % order.length];
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("nojutsu-theme", next);
    } catch (_) {
      /* ignore */
    }
  }

  async function boot() {
    const [catalog, membersDoc] = await Promise.all([
      fetch(catalogUrl).then((r) => r.json()),
      fetch(membersUrl).then((r) => r.json()),
    ]);

    (membersDoc.members || []).forEach((m) => memberNames.set(m.id, m.name));

    if (membersDoc.household) {
      heroHousehold.textContent = `${membersDoc.household} household`;
    }
    if (membersDoc.blurb) {
      heroWelcome.textContent = membersDoc.blurb;
    } else if (catalog.welcome) {
      heroWelcome.textContent = catalog.welcome;
    }

    renderPaths(catalog.paths || []);
    renderSections(catalog.sections || []);
    renderPeople(membersDoc.members || []);
  }

  themeToggle?.addEventListener("click", cycleTheme);

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  boot().catch((err) => {
    board.innerHTML = `<p class="section-sub">Could not load catalog: ${esc(err.message)}</p>`;
  });
})();
