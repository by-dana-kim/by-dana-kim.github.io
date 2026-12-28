// Loaded only for the configured production portfolio. The Google tag itself
// is requested after opt-in, never on an unanswered or declined visit.
const preference = "portfolio.analytics";
const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id"];

function gtag() {
  window.dataLayer.push(arguments);
}

function startTracking(id, projectId) {
  window.dataLayer = window.dataLayer || [];
  gtag("consent", "default", {
    analytics_storage: "granted", ad_storage: "denied",
    ad_user_data: "denied", ad_personalization: "denied",
  });
  gtag("js", new Date());

  // Use report-only paths so the shared project.html template and Work tabs
  // have distinct statistics. The visitor's address and links never change.
  let lastPage = "";
  function pageview() {
    const tab = document.querySelector(".subnav .is-current")?.dataset.group;
    const paper = location.hash === "#research" && document.getElementById("paper-title");
    let path = location.pathname === "/index.html" ? "/" : location.pathname;
    let title = document.title;
    if (tab) {
      path = "/work/" + tab;
      title = tab[0].toUpperCase() + tab.slice(1) + " - Dana Kim";
    } else if (projectId) {
      path = "/project/" + projectId + (paper ? "/research" : "");
      if (paper) title = paper.textContent + " - Dana Kim";
    }
    const url = new URL(path, location.origin);
    const pageUrl = url.href;
    if (pageUrl === lastPage) return;

    const referrer = lastPage || (document.referrer && new URL(document.referrer).origin);
    if (!lastPage) {
      const query = new URLSearchParams(location.search);
      for (const key of utmKeys) {
        const value = query.get(key);
        if (value && /^[\p{L}\p{N} _.-]{1,100}$/u.test(value)) url.searchParams.set(key, value);
      }
    }
    const page = { page_location: url.href, page_title: title, page_referrer: referrer };
    // Set context for subsequent clicks and enhanced measurement as well.
    gtag("set", page);
    if (!lastPage) {
      gtag("config", id, {
        send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
        cookie_domain: "none", cookie_expires: 60 * 60 * 24 * 180,
      });
    }
    gtag("event", "page_view", page);
    lastPage = pageUrl;
  }

  function linkClick(event) {
    const link = event.target.closest("a[href]");
    if (!link) return;
    const host = link.hostname.replace(/^www\./, "");
    if (link.protocol === "mailto:") {
      gtag("event", "contact_click", { method: "email" });
    } else if (host === "instagram.com" || host === "linkedin.com") {
      gtag("event", "contact_click", { method: host.split(".")[0] });
    } else if (host === "youtube.com" || host === "youtu.be") {
      gtag("event", "video_link_click", { link_domain: host });
    } else if (["library.kaist.ac.kr", "isea-symposium-archives.org", "scholar.google.com"].includes(host)) {
      gtag("event", "paper_link_click", { link_domain: host });
    }
  }

  pageview();
  window.addEventListener("hashchange", pageview);
  document.addEventListener("click", linkClick);
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  script.referrerPolicy = "no-referrer";
  document.head.appendChild(script);

  return () => {
    window.removeEventListener("hashchange", pageview);
    document.removeEventListener("click", linkClick);
    window["ga-disable-" + id] = true;
    gtag("consent", "update", { analytics_storage: "denied" });
    for (const name of ["_ga", "_ga_" + id.slice(2)]) {
      document.cookie = name + "=; Max-Age=0; Path=/; Secure";
    }
  };
}

export function initAnalytics(id, projectId) {
  const settings = document.createElement("button");
  settings.type = "button";
  settings.className = "analytics-settings";
  settings.textContent = "Cookies";
  const panel = document.createElement("section");
  panel.className = "analytics-choice";
  panel.setAttribute("aria-label", "Analytics cookies");
  panel.innerHTML = `<p>Allow Google Analytics cookies to measure visits and interactions? <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Learn more</a></p>
    <div><button type="button" class="pill" value="no">Decline</button><button type="button" class="pill" value="yes">Allow</button></div>`;
  document.querySelector(".site-footer").appendChild(settings);
  document.body.appendChild(panel);

  function savedChoice() {
    try { return localStorage.getItem(preference); } catch { return null; }
  }
  let stop;
  function apply(value) {
    panel.hidden = value === "yes" || value === "no";
    settings.hidden = !panel.hidden;
    if (value === "yes" && !stop) {
      stop = startTracking(id, projectId);
    } else if (value !== "yes" && stop) {
      stop();
      // Unload Google's script and its enhanced measurement listeners.
      location.reload();
    }
  }
  settings.onclick = () => {
    panel.hidden = false;
    settings.hidden = true;
    panel.querySelector("button").focus();
  };
  panel.onclick = event => {
    if (event.target.tagName !== "BUTTON") return;
    const value = event.target.value;
    try { localStorage.setItem(preference, value); } catch { /* Apply for this page only. */ }
    apply(value);
    settings.focus({ preventScroll: true });
  };
  window.addEventListener("storage", event => {
    if (event.key === preference || event.key === null) apply(event.newValue);
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) apply(savedChoice());
  });
  apply(savedChoice());
}
