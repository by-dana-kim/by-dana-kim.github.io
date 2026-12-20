// Review tools belong to /dev/ only, including if these files are later merged into main.
const preview = (() => {
  const enabled = location.pathname.startsWith("/dev/");
  const preference = "dana.dev.lang";
  let lang = "en";
  if (enabled) {
    const param = new URLSearchParams(location.search).get("lang");
    if (param === "ko" || param === "en") {
      lang = param;
      try { localStorage.setItem(preference, lang); } catch {}
    } else {
      try { if (localStorage.getItem(preference) === "ko") lang = "ko"; } catch {}
    }
    document.documentElement.lang = lang;
  }
  const ko = lang === "ko";
  const t = (s) => ko && Object.hasOwn(koLabels, s) ? koLabels[s] : s;
  const copy = (en, kr) => ko ? kr : en;
  const issues = "https://github.com/by-dana-kim/by-dana-kim.github.io/issues";
  const drafts = new Map();

  function translatePage() {
    document.title = document.title.split(" - ").map(t).join(" - ");
    document.querySelectorAll(".side__name, .side__nav a, .subnav a, .bio--wide h2, .area__k").forEach((el) => {
      el.textContent = t(el.textContent.trim());
    });
    document.querySelectorAll("[aria-label]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("aria-label")));
    });
    document.querySelector(".copy-mail").title = t("Copy email address");
    const bio = document.getElementById("koBio");
    if (bio) document.querySelector(".about .bio").replaceChildren(bio.content.cloneNode(true));
    const vision = document.getElementById("koVision");
    if (vision) {
      document.querySelector(".vision__text").replaceChildren(vision.content.cloneNode(true));
      const fig = document.querySelector(".vision__fig");
      fig.querySelector("img").alt = "가을 숲길의 빈 벤치";
      const link = fig.querySelector("a");
      link.textContent = "〈숲길을 걷는 시간〉";
      fig.querySelector("figcaption").replaceChildren(link, "(2023) 스틸컷");
    }
  }

  function prepare() {
    if (!enabled) return;
    if (ko) translatePage();
    const tools = document.createElement("div");
    tools.className = "review-tools";
    tools.innerHTML = `
      <nav class="languages" aria-label="${copy("Language", "언어")}">
        <a lang="en" hreflang="en" aria-label="English">EN</a>
        <a lang="ko" hreflang="ko">한국어</a>
      </nav>
      <button type="button">
        <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M3 3.5h14v10H8L3 17z"/><path d="M6 7h8M6 10h5"/></svg>
        ${copy("Feedback", "의견 남기기")}
      </button>`;
    tools.querySelector(`[lang="${lang}"]`).setAttribute("aria-current", "true");
    tools.querySelector("button").addEventListener("click", () => {
      const box = (location.hash === "#research" && document.querySelector("#research .feedback textarea"))
        || document.querySelector(".feedback textarea");
      box.focus({ preventScroll: true });
      box.closest("form").scrollIntoView({ block: "center" });
    });
    document.querySelector(".side__nav").after(tools);
  }

  // Use the live URL so changing language keeps tab selection and legacy paper redirects.
  function syncLinks() {
    document.querySelectorAll(".languages a").forEach((a) => {
      const url = new URL(location.href);
      url.searchParams.set("lang", a.lang);
      a.href = url.href;
    });
    if (!ko) return;
    document.querySelectorAll('a[href*=".html"]:not([hreflang])').forEach((a) => {
      const url = new URL(a.href);
      if (url.origin !== location.origin || !url.pathname.startsWith("/dev/")) return;
      url.searchParams.set("lang", lang);
      a.href = url.href;
    });
  }

  // route is built from catalog IDs, never the full incoming URL or arbitrary query data.
  function feedback(after, title, route) {
    if (!enabled) return;
    const page = new URL(route, "https://by-dana-kim.github.io/dev/");
    page.searchParams.set("lang", lang);
    const key = "dana.dev.draft." + route;
    const id = after.closest("#research") ? "paper-comment" : "page-comment";
    const form = document.createElement("form");
    form.className = "feedback";
    form.method = "get";
    form.target = "_blank";
    form.rel = "noopener noreferrer";
    form.action = issues + "/new";
    form.innerHTML = `
      <label for="${id}">${copy("Leave feedback", "의견 남기기")}</label>
      <span class="feedback__page">${esc(t(title))} · ${copy("EN", "한국어")}</span>
      <textarea id="${id}" rows="3" required aria-describedby="${id}-help"
        placeholder="${copy("Which part would you change, and how?", "어떤 부분을 어떻게 바꾸면 좋을지 적어 주세요.")}"></textarea>
      <div class="feedback__line">
        <span role="status"></span>
        <span class="feedback__count"></span>
      </div>
      <p id="${id}-help">${copy(
        "GitHub opens in a new tab. Sign in and select Create to post a public issue. For private feedback, copy the text and share it directly.",
        "새 탭에서 GitHub에 로그인하고 ‘Create’를 누르면 의견이 공개됩니다. 비공개로 전달하려면 내용을 복사해 따로 보내 주세요."
      )}</p>
      <p class="feedback__long" hidden></p>
      <input type="hidden" name="title">
      <input type="hidden" name="body">
      <div class="feedback__actions">
        <button type="submit">${copy("Review on GitHub ↗", "GitHub에서 확인 ↗")}</button>
        <button type="button">${copy("Copy", "내용 복사")}</button>
      </div>`;
    if (after.nextElementSibling?.classList.contains("feedback")) after.nextElementSibling.remove();
    after.after(form);
    const box = form.querySelector("textarea");
    const status = form.querySelector('[role="status"]');
    const submit = form.querySelector('[type="submit"]');
    const copyButton = form.querySelector('[type="button"]');
    const longNote = form.querySelector(".feedback__long");
    longNote.textContent = copy(
      "This feedback is too long for a link. Copy it first, then paste it into the GitHub issue body.",
      "의견이 길어 링크로 전달하기 어려워요. 먼저 내용을 복사한 뒤 GitHub 본문에 붙여 넣어 주세요."
    );
    const body = () => page.href + "\n\n" + box.value.trim();
    form.elements.namedItem("title").value = `[dev] ${title} (${lang.toUpperCase()})`;
    function refresh() {
      submit.disabled = copyButton.disabled = !box.value.trim();
      // Leave room for GitHub's sign-in redirect, especially for encoded Korean text.
      longNote.hidden = new URLSearchParams({ body: body() }).toString().length < 5000;
      form.querySelector(".feedback__count").textContent = box.value.length + copy(" characters", "자");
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
      form.elements.namedItem("body").value = longNote.hidden ? body() : page.href;
      status.textContent = longNote.hidden
        ? copy("Finish posting on GitHub.", "GitHub에서 등록을 마쳐 주세요.")
        : copy("Paste your feedback on GitHub.", "GitHub 본문에 의견을 붙여 넣어 주세요.");
    });
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(body());
        status.textContent = copy("Link and feedback copied.", "주소와 의견을 복사했어요.");
      } catch {
        box.select();
        status.textContent = copy("Copy the selected text manually.", "선택된 내용을 직접 복사해 주세요.");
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
    syncLinks();
    window.addEventListener("hashchange", syncLinks);
  }

  return { ko, t, prepare, feedback, finish };
})();
