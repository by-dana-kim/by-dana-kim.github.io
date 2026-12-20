// Review tools belong to /dev/ only, including if these files are later merged into main.
const preview = (() => {
  const enabled = location.pathname.startsWith("/dev/");
  const issues = "https://github.com/by-dana-kim/by-dana-kim.github.io/issues";
  const drafts = new Map();

  // Each switch owns just one body of text. Galleries and unfinished feedback stay in place.
  function languageSwitch(container, korean) {
    if (!enabled || !container || !korean) return;
    const english = container.innerHTML;
    const buttons = document.createElement("div");
    buttons.className = "languages";
    buttons.setAttribute("role", "group");
    buttons.setAttribute("aria-label", "Text language");
    buttons.innerHTML = '<button type="button" lang="en" aria-label="English">EN</button>'
      + '<span aria-hidden="true">/</span><button type="button" lang="ko">한국어</button>';
    const text = document.createElement("div");
    text.className = "reading";
    container.replaceChildren(buttons, text);

    function show(lang) {
      if (text.lang === lang) return;
      text.lang = lang;
      text.innerHTML = lang === "ko" ? korean : english;
      for (const button of buttons.querySelectorAll("button")) {
        button.setAttribute("aria-pressed", String(button.lang === lang));
      }
    }

    // A shared feedback link can open the relevant passage in Korean.
    const paper = document.querySelector("#research");
    const active = !paper || paper.contains(container) === (location.hash === "#research");
    show(active && new URLSearchParams(location.search).get("lang") === "ko" ? "ko" : "en");
    buttons.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (button) show(button.lang);
    });
  }

  function prepare() {
    if (!enabled) return;
    const vision = document.getElementById("koVision");
    if (vision) languageSwitch(document.querySelector(".vision__text"), vision.innerHTML);
    const tools = document.createElement("div");
    tools.className = "review-tools";
    tools.innerHTML = `
      <button type="button">
        <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M3 3.5h14v10H8L3 17z"/><path d="M6 7h8M6 10h5"/></svg>
        Feedback
      </button>`;
    tools.querySelector("button").addEventListener("click", () => {
      const box = (location.hash === "#research" && document.querySelector("#research .feedback textarea"))
        || document.querySelector(".feedback textarea");
      box.focus({ preventScroll: true });
      box.closest("form").scrollIntoView({ block: "center" });
    });
    document.querySelector(".side__nav").after(tools);
  }

  // route is built from catalog IDs, never the full incoming URL or arbitrary query data.
  function feedback(after, title, route) {
    if (!enabled) return;
    const page = new URL(route, "https://by-dana-kim.github.io/dev/");
    const text = after.querySelector(".reading");
    const pageLink = () => {
      if (text) page.searchParams.set("lang", text.lang);
      return page.href;
    };
    const key = "dana.dev.draft." + route;
    const id = after.closest("#research") ? "paper-comment" : "page-comment";
    const form = document.createElement("form");
    form.className = "feedback";
    form.method = "get";
    form.target = "_blank";
    form.rel = "noopener noreferrer";
    form.action = issues + "/new";
    form.innerHTML = `
      <label for="${id}">Leave feedback</label>
      <span class="feedback__page">${esc(title)}</span>
      <textarea id="${id}" rows="3" required aria-describedby="${id}-help"
        placeholder="Which part would you change, and how?"></textarea>
      <div class="feedback__line">
        <span role="status"></span>
        <span class="feedback__count"></span>
      </div>
      <p id="${id}-help">GitHub opens in a new tab. Sign in and select Create to post a public issue. For private feedback, copy the text and share it directly.</p>
      <p class="feedback__long" hidden></p>
      <input type="hidden" name="title">
      <input type="hidden" name="body">
      <div class="feedback__actions">
        <button type="submit">Review on GitHub ↗</button>
        <button type="button">Copy</button>
      </div>`;
    if (after.nextElementSibling?.classList.contains("feedback")) after.nextElementSibling.remove();
    after.after(form);
    const box = form.querySelector("textarea");
    const status = form.querySelector('[role="status"]');
    const submit = form.querySelector('[type="submit"]');
    const copyButton = form.querySelector('[type="button"]');
    const longNote = form.querySelector(".feedback__long");
    longNote.textContent = "This feedback is too long for a link. Copy it first, then paste it into the GitHub issue body.";
    const body = () => pageLink() + "\n\n" + box.value.trim();
    function refresh() {
      submit.disabled = copyButton.disabled = !box.value.trim();
      // Leave room for GitHub's sign-in redirect, especially for encoded Korean text.
      longNote.hidden = new URLSearchParams({ body: body() }).toString().length < 5000;
      form.querySelector(".feedback__count").textContent = box.value.length + " characters";
      status.textContent = "";
    }
    // A tab-local draft survives language switches. Only GitHub can confirm publication.
    try { box.value = sessionStorage.getItem(key) || ""; } catch { box.value = drafts.get(key) || ""; }
    refresh();
    box.addEventListener("input", () => {
      refresh();
      try {
        if (box.value) sessionStorage.setItem(key, box.value);
        else sessionStorage.removeItem(key);
      } catch { drafts.set(key, box.value); }
    });
    form.addEventListener("submit", (event) => {
      if (!box.value.trim()) return event.preventDefault();
      const lang = text?.lang || "en";
      form.elements.namedItem("title").value = `[dev] ${title} (${lang.toUpperCase()})`;
      form.elements.namedItem("body").value = longNote.hidden ? body() : pageLink();
      status.textContent = longNote.hidden
        ? "Finish posting on GitHub."
        : "Paste your feedback on GitHub.";
    });
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(body());
        status.textContent = "Link and feedback copied.";
      } catch {
        box.select();
        status.textContent = "Copy the selected text manually.";
      }
    });
  }

  function finish() {
    if (!enabled) return;
    if (!document.querySelector(".feedback")) {
      const route = location.pathname.split("/").pop() || "index.html";
      const name = { "index.html": "Home", "vision.html": "Vision", "about.html": "About", "cv.html": "CV" }[route];
      feedback(document.querySelector("main").lastElementChild, name, route);
    }
  }

  return { languageSwitch, prepare, feedback, finish };
})();
