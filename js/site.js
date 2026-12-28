/* Site script - sidebar layout. Data comes from js/main.js (works, publications, projects, ...). */
(function () {
  const E = typeof esc === "function" ? esc : (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const YT = (id, q) => `https://img.youtube.com/vi/${id}/${q}.jpg`;
  const ALLOW = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

  // YouTube: maxresdefault may come back as a 120px placeholder; fall back to hqdefault, then give up.
  function ytImage(img, id, onFail) {
    img.src = YT(id, "maxresdefault");
    img.onload = () => { if (img.naturalWidth <= 120 && !img.dataset.fb) { img.dataset.fb = "1"; img.src = YT(id, "hqdefault"); } };
    img.onerror = () => { if (!img.dataset.fb) { img.dataset.fb = "1"; img.src = YT(id, "hqdefault"); } else if (onFail) onFail(); };
  }

  // Put an item's still into <img>: local image first, else the YouTube thumbnail.
  function stillInto(img, it, onFail) {
    if (it.image) { img.src = it.image; img.onerror = () => { if (it.embed) ytImage(img, it.embed, onFail); else if (onFail) onFail(); }; }
    else if (it.embed) ytImage(img, it.embed, onFail);
    else if (onFail) onFail();
  }

  // Short labels for link pills, from the URL / existing label
  function linkLabel(l) {
    const u = (l.url || "").toLowerCase(), t = (l.label || "");
    if (/essay/i.test(t)) return t;
    if (/\.pdf(\?|$)/.test(u)) return "PDF";
    if (/isea-symposium-archives/.test(u)) return "ISEA Archive";
    if (/library\.kaist/.test(u)) return "KAIST Library";
    if (/youtu\.?be/.test(u)) return "Video";
    if (/demo/i.test(t)) return "Demo";
    if (/visap/.test(u)) return "VISAP";
    if (/dmzdocs/.test(u)) return "DMZ Docs";
    if (/read|paper/i.test(t)) return "Paper";
    return t || "Link";
  }
  // outside links open in a new tab; links to pages on this site stay in the same tab
  const pills = (links) => links && links.length
    ? `<span class="pills">${links.map((l) => `<a class="pill" href="${E(l.url)}"${/^https?:/i.test(l.url || "") ? ' target="_blank" rel="noopener"' : ""}>${E(linkLabel(l))}</a>`).join("")}</span>` : "";
  const authors = (html) => (typeof boldAuthor === "function" ? boldAuthor(html) : html);
  // legend under an author line: * equal contribution, † corresponding author
  const authorNote = (a) => { const n = [a.includes("*") && "* Equal contribution", a.includes("†") && "† Corresponding author"].filter(Boolean); return n.length ? `<span class="dagger">${n.join(" · ")}</span>` : ""; };
  // line for papers and talks: type first, then the venue in italics (type skipped if the venue already names it);
  // the year already sits in its own column, so it is not repeated here
  const pubLine = (venue, year, type) => `${type && !String(venue).toLowerCase().includes(String(type).toLowerCase()) ? E(type) + " · " : ""}<em>${E(venue)}</em>`;

  // upcoming: true, or "YYYY-MM-DD" (counts as upcoming through that day)
  const isUpcoming = (u) => u === true || (typeof u === "string" && new Date(u + "T23:59:59") >= new Date());
  const slug = (t) => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  const itemHref = ({ id, workId, title }) => workId
    ? `project.html?id=${encodeURIComponent(workId)}#research`
    : `project.html?id=${id || "paper-" + slug(title)}`;

  function catalog() {
    const items = [];
    (typeof works !== "undefined" ? works : []).filter((w) => !w.hidden).forEach((w, i) => {
      items.push({ id: slug(w.title), group: "projects", year: w.year, title: w.title, line: w.medium,
        where: w.where || w.year, embed: w.embed, image: w.image, homeImage: w.homeImage, homeOrder: w.homeOrder, homeFocus: w.homeFocus, images: w.images || [], figures: w.figures, desc: w.desc, details: w.details, keywords: w.keywords, links: w.links || [], upcoming: isUpcoming(w.upcoming), gridBlur: !!w.gridBlur && isUpcoming(w.upcoming) });
    });
    (typeof publications !== "undefined" ? publications : []).filter((q) => !q.hidden).forEach((q, i) => {
      const tag = q.tag || "Publication";
      const venue = (q.desc || "").replace(new RegExp("^" + tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*[,·:-]?\\s*"), "");
      items.push({ id: "paper-" + slug(q.title), workId: q.workId, group: "research", year: q.year, title: q.title, line: tag, venue: q.venue || venue, authors: q.authors || "",
        image: q.image, thumbnail: q.thumbnail, figures: q.figures, desc: q.abstract, details: q.details, links: q.links || (q.link ? [{ label: "Paper", url: q.link }] : []) });
    });
    (typeof projects !== "undefined" ? projects : []).filter((p) => !p.hidden).forEach((p, i) => {
      const it = { id: "project-" + slug(p.title), group: "grants", year: p.year, title: p.title, line: p.tag || "Project", venue: p.meta || "", where: p.where || p.year,
        image: p.image, images: p.images || [], details: p.details, keywords: p.keywords, credit: p.credit, desc: p.desc, demo: p.demo, links: [...(p.demo ? [{ label: "Demo", url: p.demo }] : []), ...(p.links || [])] };
      items.push(it);
      if (p.alsoProjects) items.push({ ...it, group: "projects" }); // same page, listed in the Projects grid as well
      // a funded project with `research` is listed under Research too, as in the CV
      if (p.research) items.push({ ...it, group: "research", authors: p.research.authors || "", line: p.research.type || it.line, venue: p.research.venue || it.venue });
    });
    return items.map((it, order) => ({ ...it, order }))
      .sort((a, b) => (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0) || a.order - b.order);
  }
  const GROUPS = { projects: "Projects", research: "Research", grants: "Grants" };

  /* home: slideshow. One still per work that has one, newest first.
     Auto-advances every 4.2 s; arrows, swipe and ←/→ keys step through and pause the timer for a while. */
  // Home slides come straight from the works that have a still.
  function initShow() {
    const root = document.getElementById("show");
    if (!root) return;
    const frame = document.getElementById("showFrame"), cap = document.getElementById("showCap"), count = document.getElementById("showCount");
    const slides = [];
    const seen = new Set();
    catalog().filter((i) => (i.embed || i.image || i.homeImage) && !seen.has(i.id) && seen.add(i.id)).forEach((i) => slides.push({ it: { ...i, image: i.homeImage || i.image }, title: i.title, year: i.year, href: `project.html?id=${i.id}` }));
    slides.sort((a, b) => (a.it.homeOrder ?? 1e9) - (b.it.homeOrder ?? 1e9)); // homeOrder pulls a work forward on the home page only
    if (!slides.length) return;
    const imgs = slides.map((sl) => {
      const img = document.createElement("img");
      img.alt = sl.title; img.decoding = "async";
      if (sl.it.homeFocus) img.style.objectPosition = sl.it.homeFocus; // which part of a cropped still stays in view
      frame.appendChild(img);
      stillInto(img, sl.it, () => drop(sl));
      return img;
    });
    let k = 0, timer = 0, live = slides.slice();
    const render = () => {
      if (!live.length) return;
      k = (k + live.length) % live.length;
      const sl = live[k];
      imgs.forEach((im, n) => im.classList.toggle("is-on", slides[n] === sl));
      cap.href = sl.href;
      cap.innerHTML = `<b>${E(sl.title)}</b>${sl.year ? " · " + E(sl.year) : ""}`;
      count.textContent = live.length > 1 ? `${k + 1} / ${live.length}` : "";
    };
    const drop = (sl) => { const n = live.indexOf(sl); if (n < 0) return; live.splice(n, 1); if (n < k) k--; render(); };
    const step = (d) => { k += d; render(); pause(); };
    const start = () => {
      stop();
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      timer = setInterval(() => {
        if (document.querySelector(".feedback:focus-within")) return;
        k++;
        render();
      }, 4200);
    };
    const stop = () => { if (timer) clearInterval(timer); timer = 0; };
    let resume = 0;
    const pause = () => { stop(); clearTimeout(resume); resume = setTimeout(start, 12000); };
    document.getElementById("showPrev").addEventListener("click", () => step(-1));
    document.getElementById("showNext").addEventListener("click", () => step(1));
    window.addEventListener("keydown", (e) => {
      if (e.target.closest("input, textarea")) return;
      if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    });
    frame.addEventListener("mouseenter", stop); frame.addEventListener("mouseleave", start);
    let x0 = null;
    frame.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    frame.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); });
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    render(); start();
  }

  /* work: projects grid / research list / grants list */
  function initWork() {
    const root = document.getElementById("workRoot");
    if (!root) return;
    const tabs = [...document.querySelectorAll(".subnav a")];
    const all = catalog();
    tabs.forEach((a) => { const n = all.filter((i) => i.group === a.dataset.group).length; a.innerHTML = `${E(a.textContent.trim())} <sup>${n}</sup>`; });
    const render = (group) => {
      tabs.forEach((a) => a.classList.toggle("is-current", a.dataset.group === group));
      const items = all.filter((i) => i.group === group);
      if (group === "projects") {
        root.className = "grid";
        const up = (it) => it.upcoming ? '<span class="tag">Upcoming</span>' : "";
        // a soft, blurred field for upcoming works that have no image yet; hue varies per title
        const hue = (t) => [...t].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 360, 7);
        root.innerHTML = items.map((it) => (it.image || it.embed) && !it.gridBlur ? `
          <a class="tile" href="project.html?id=${it.id}">
            <span class="tile__pic"><img alt="" loading="lazy" data-id="${it.id}" />${up(it)}</span>
            <span class="tile__cap">${E(it.title)}</span><span class="tile__where">${E(it.where)}</span>
          </a>` : it.upcoming ? `
          <a class="tile tile--soon" href="project.html?id=${it.id}">
            <span class="tile__pic tile__pic--soft" style="--h:${hue(it.title)}"><i></i>${up(it)}</span>
            <span class="tile__cap">${E(it.title)}</span><span class="tile__where">${E(it.where)}</span>
          </a>` : `
          <a class="tile tile--text" href="project.html?id=${it.id}">
            <span class="tile__cap">${E(it.title)}<span>${E(it.year)}</span></span>
            <span class="tile__line">${E(it.line)}${it.venue ? " · " + E(it.venue) : ""}</span>
            <span class="tile__note">Images coming soon</span>
          </a>`).join("");
        root.querySelectorAll("img[data-id]").forEach((img) => { const it = items.find((x) => x.id === img.dataset.id); if (!it) return; if (it.homeFocus) img.style.objectPosition = it.homeFocus; stillInto(img, it); });
      } else {
        root.className = group === "research" ? "textlist textlist--research" : "textlist";
        root.innerHTML = items.map((it) => {
          const thumb = group === "research" && (it.thumbnail || it.image);
          const dimensions = thumb && thumb.width && thumb.height ? ` width="${thumb.width}" height="${thumb.height}"` : "";
          return `
            <div class="entry${thumb ? " entry--illustrated" : ""}">
              ${thumb ? `<img class="entry__thumb" src="${E(thumb.src || thumb)}"${dimensions} alt="" loading="lazy" />` : ""}
              <div class="entry__heading">
                <span class="entry__year">${E(it.year)}</span>
                <a class="entry__title" href="${itemHref(it)}">${E(it.title)}</a>
              </div>
              <div class="entry__details">
                ${it.authors ? `<span class="entry__authors">${authors(E(it.authors))}</span>
                <span class="entry__line">${pubLine(it.venue, it.year, it.line)}</span>`
                             : `<span class="entry__line">${E(it.line)}${it.venue ? " · " + authors(E(it.venue)) : ""}</span>`}
                ${pills(it.links)}
              </div>
            </div>`;
        }).join("");
      }
    };
    const fromHash = () => {
      const g = location.hash.slice(1);
      const group = Object.hasOwn(GROUPS, g) ? g : "projects";
      render(group);
    };
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }

  function projectText(desc, headingTag, heading) {
    if (!desc) return "";
    const sections = Array.isArray(desc) ? desc : [{ heading, text: desc }];
    return sections.map(({ heading, text, figures }) => {
      const title = heading ? `<${headingTag} class="proj__subhead">${E(heading)}</${headingTag}>` : "";
      const paragraphs = text?.split(/\n\s*\n/).map((p) => `<p class="proj__desc">${E(p)}</p>`).join("") || "";
      return title + paragraphs + paperFigures(figures);
    }).join("");
  }

  function projectMeta(it, links) {
    const row = (label, ...values) => `<div><dt>${E(label)}</dt>${values.map((v) => `<dd>${v}</dd>`).join("")}</div>`;
    const rows = [];
    if (it.line) rows.push(row(it.group === "projects" ? "Medium" : "Type", E(it.line)));
    if (it.authors) rows.push(row("Authors", authors(E(it.authors)) + authorNote(it.authors)));
    if (it.credit || it.venue) rows.push(row(it.group === "grants" ? "Supported by" : "Venue", E(it.credit || it.venue)));
    for (const { label, text, paper, after } of it.details || []) {
      const values = [].concat(text).map(E);
      if (paper) values[0] += ` <a href="project.html?id=paper-${slug(paper)}">${E(paper)}</a>${after ? " " + E(after) : ""}`;
      rows.push(row(label, ...values));
    }
    if (it.keywords?.length) rows.push(row("Keywords", it.keywords.map(E).join(" · ")));
    if (links.length) rows.push(row("Links", pills(links)));
    return `<dl class="meta">${rows.join("")}</dl>`;
  }

  function figureImage({ src, full = src, width, height, alt, labels }, enlarged = false) {
    const translation = labels ? document.getElementById(labels)?.innerHTML || "" : "";
    return `<img src="${E(enlarged ? full : src)}" width="${width}" height="${height}" alt="${E(alt)}" loading="${enlarged ? "eager" : "lazy"}" />${translation}`;
  }

  function paperFigures(figures) {
    if (!figures?.length) return "";
    return `<div class="paper-figures">
      ${figures.map((figure) => {
        const { src, full = src, width, height, caption, credit, labels } = figure;
        const href = labels ? "project.html?figure=" + encodeURIComponent(labels) : full;
        return `
          <figure style="--ratio: ${width / height}; --width: ${width}px">
            <a href="${E(href)}" target="_blank" rel="noopener" title="View full size">
              ${figureImage(figure)}
            </a>
            ${caption || credit ? `<figcaption>${E(caption || "")}${credit ? `<small>${E(credit)}</small>` : ""}</figcaption>` : ""}
          </figure>`;
      }).join("")}
    </div>`;
  }

  // Keep translated labels attached to the full-resolution photo when zooming.
  function showFigure(figure) {
    document.title = figure.caption;
    const viewer = document.createElement("button");
    viewer.className = "figure-zoom";
    viewer.title = "Zoom in";
    viewer.style.setProperty("--ratio", figure.width / figure.height);
    viewer.setAttribute("aria-pressed", "false");
    viewer.innerHTML = figureImage(figure, true);
    document.body.replaceChildren(viewer);
    viewer.addEventListener("click", (event) => {
      const bounds = viewer.getBoundingClientRect();
      const x = event.detail ? (event.clientX - bounds.left) / bounds.width : 0.5;
      const y = event.detail ? (event.clientY - bounds.top) / bounds.height : 0.5;
      const zoom = viewer.getAttribute("aria-pressed") === "false";
      viewer.setAttribute("aria-pressed", String(zoom));
      viewer.title = zoom ? "Fit to screen" : "Zoom in";
      if (zoom) window.scrollTo(x * viewer.offsetWidth - innerWidth / 2, y * viewer.offsetHeight - innerHeight / 2);
    });
  }

  function projectBody(it, media, links, headingTag = "h2") {
    return `<div class="proj__body">
      <div class="proj__content">${media}${paperFigures(it.figures)}<div class="proj__text">${projectText(it.desc, headingTag, it.group === "research" ? "Abstract" : "")}</div></div>
      ${projectMeta(it, links)}
    </div>`;
  }

  function researchSection(paper) {
    return `<section class="proj__research" id="research" aria-labelledby="paper-title">
      <div class="proj__research-head">
        <span class="proj__label">Research · ${E(paper.year)}</span>
        <a href="#top">View artwork ↑</a>
      </div>
      <h2 class="proj__title" id="paper-title">${E(paper.title)}</h2>
      ${projectBody(paper, "", paper.links, "h3")}
    </section>`;
  }

  /* project: one item, read from ?id= */
  function initProject() {
    const root = document.getElementById("projectRoot");
    if (!root) return;
    const all = catalog();
    const url = new URL(location.href);
    const labelId = url.searchParams.get("figure");
    if (labelId) {
      const figure = all.flatMap((item) => item.desc || [])
        .flatMap((section) => section.figures || []).find((f) => f.labels === labelId);
      if (figure) return showFigure(figure);
    }
    // Keep previously shared CV links and bookmarks working.
    if (url.searchParams.get("id") === "spheres-of-memory") {
      url.searchParams.set("id", "spheres-of-place");
      history.replaceState(history.state, "", url.href);
    }
    const id = url.searchParams.get("id");
    const requested = all.find((i) => i.id === id);
    const artwork = requested?.workId && all.find((i) => i.id === requested.workId);
    // Old standalone paper links now open the research section of the artwork.
    if (artwork) {
      url.searchParams.set("id", artwork.id);
      url.hash = "research";
      history.replaceState(history.state, "", url.href);
    }
    const it = artwork || requested || all[0];
    if (!it) return;
    const paper = all.find((i) => i.workId === it.id);
    document.title = `${it.title} - Dana Kim`;
    // slides: the video first (if any), then the main image and the gallery images
    const slides = [];
    if (it.embed) slides.push({ kind: "video", id: it.embed });
    [it.image, ...(it.images || [])].filter(Boolean).forEach((image) => {
      const { src, label, alt } = typeof image === "string" ? { src: image } : image;
      if (!slides.some((s) => s.src === src)) slides.push({ kind: "image", src, label, alt });
    });
    const videoFrame = (id) => `<iframe src="https://www.youtube.com/embed/${E(id)}?rel=0" title="${E(it.title)}" allow="${ALLOW}" allowfullscreen loading="lazy"></iframe>`;
    let media = "";
    if (slides.length > 1) {
      media = `<div class="viewer" id="viewer">
          <div class="viewer__stage">
            ${slides.map((s, n) => s.kind === "video"
              ? `<div class="viewer__slide${n === 0 ? " is-on" : ""}" data-video="${E(s.id)}">${n === 0 ? videoFrame(s.id) : ""}</div>`
              : `<div class="viewer__slide${n === 0 ? " is-on" : ""}${s.label ? " viewer__slide--figure" : ""}">
                  <a class="viewer__full" href="${E(s.src)}" target="_blank" rel="noopener" title="Open full size">
                    <img src="${E(s.src)}" alt="${E(s.alt || it.title)}" loading="${n === 0 ? "eager" : "lazy"}" />
                    ${s.label ? '<span class="viewer__caption">View full size</span>' : ""}
                  </a>
                </div>`).join("")}
            <button class="viewer__btn viewer__btn--prev" type="button" aria-label="Previous image">←</button>
            <button class="viewer__btn viewer__btn--next" type="button" aria-label="Next image">→</button>
          </div>
          <div class="thumbs" role="tablist">
            ${slides.map((s, n) => `<button class="thumb${n === 0 ? " is-on" : ""}${s.kind === "video" ? " thumb--video" : ""}" type="button" role="tab" aria-label="${s.kind === "video" ? "Video" : E(s.label || "Image " + (n + 1))}">${s.kind === "video" ? `<img alt="" data-yt="${E(s.id)}" />` : `<img src="${E(s.src)}" alt="" loading="lazy" />`}</button>`).join("")}
          </div>
        </div>`;
    } else if (it.embed) {
      media = `<div class="media">${videoFrame(it.embed)}</div>`;
    } else if (it.image) {
      media = `<figure class="media media--image"><img src="${E(it.image)}" alt="${E(it.title)}" onload="if (this.naturalHeight > this.naturalWidth) this.parentNode.classList.add('media--tall')" /></figure>`;
    } else if (it.demo) {
      media = `<div class="media media--demo"><iframe src="${E(it.demo)}" title="${E(it.title)} - interactive demo" allowfullscreen loading="lazy"></iframe></div>`;
    }
    const links = paper ? [...it.links, { label: "Paper", url: "#research" }] : it.links;
    root.innerHTML = `
      <header class="proj__head"><h1 class="proj__title">${E(it.title)}</h1><span class="proj__year">${E(it.year)}</span>${it.upcoming ? '<span class="tag">Upcoming</span>' : ""}</header>
      ${projectBody(it, media, links)}
      <div class="proj__end">
        ${paper ? researchSection(paper) : ""}
        <nav class="proj__nav" aria-label="More"></nav>
      </div>`;
    initViewer(root.querySelector("#viewer"));

    const route = "project.html?id=" + it.id;
    function review(container, item, isPaper) {
      if (typeof preview === "undefined") return;
      const desc = typeof koDescriptions !== "undefined" && koDescriptions[item.title];
      const text = projectText(desc, isPaper ? "h3" : "h2", item.group === "research" ? "초록" : "");
      preview.languageSwitch(container, text);
      preview.feedback(container, item.title, route + (isPaper ? "#research" : ""));
    }
    review(root.querySelector(".proj__text"), it, false);
    if (paper) review(root.querySelector("#research .proj__text"), paper, true);

    function updateSection() {
      const current = paper && location.hash === "#research" ? paper : it;
      const siblings = all.filter((i) => i.group === current.group);
      const k = siblings.indexOf(current);
      const prev = siblings[k - 1], next = siblings[k + 1];
      root.querySelector(".proj__end").classList.toggle("is-research", current === paper);
      root.querySelector(".proj__nav").innerHTML = `
        <span>${prev ? `<a href="${itemHref(prev)}">← ${E(prev.title)}</a>` : ""}</span>
        <a href="work.html#${current.group}">All ${GROUPS[current.group].toLowerCase()}</a>
        <span>${next ? `<a href="${itemHref(next)}">${E(next.title)} →</a>` : ""}</span>`;
      if (current === paper) root.querySelector("#research").scrollIntoView();
    }
    updateSection();
    if (paper) window.addEventListener("hashchange", updateSection);
    return it;
  }

  /* image viewer on project pages: arrows, thumbnails, keys, swipe */
  function initViewer(v) {
    if (!v) return;
    const slides = [...v.querySelectorAll(".viewer__slide")], thumbs = [...v.querySelectorAll(".thumb")];
    thumbs.forEach((t) => { const im = t.querySelector("img[data-yt]"); if (im) ytImage(im, im.dataset.yt); });
    let k = 0;
    const show = (n) => {
      k = (n + slides.length) % slides.length;
      slides.forEach((s, i) => {
        const on = i === k;
        s.classList.toggle("is-on", on);
        if (on && s.dataset.video && !s.querySelector("iframe")) {
          s.innerHTML = `<iframe src="https://www.youtube.com/embed/${s.dataset.video}?rel=0" title="Video" allow="${ALLOW}" allowfullscreen loading="lazy"></iframe>`;
        }
        if (!on && s.dataset.video && s.querySelector("iframe")) s.innerHTML = ""; // stop playback when leaving the video
      });
      thumbs.forEach((t, i) => { t.classList.toggle("is-on", i === k); t.setAttribute("aria-selected", i === k ? "true" : "false"); });
    };
    v.querySelector(".viewer__btn--prev").addEventListener("click", () => show(k - 1));
    v.querySelector(".viewer__btn--next").addEventListener("click", () => show(k + 1));
    thumbs.forEach((t, i) => t.addEventListener("click", () => show(i)));
    window.addEventListener("keydown", (e) => { if (e.target.closest("input, textarea")) return; if (e.key === "ArrowLeft") show(k - 1); else if (e.key === "ArrowRight") show(k + 1); });
    const stage = v.querySelector(".viewer__stage");
    let x0 = null;
    stage.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) show(dx < 0 ? k + 1 : k - 1); });
  }

  /* about: research-area line */
  function initAbout() {
    const t = document.getElementById("areaThemes"), m = document.getElementById("areaMedia");
    if (t && typeof researchThemes !== "undefined") t.textContent = researchThemes.join(" · ");
    if (m && typeof researchMedia !== "undefined") m.textContent = researchMedia.join(" · ");
  }

  /* cv: label column + year/text rows */
  function initCV() {
    const root = document.getElementById("cvRoot");
    if (!root) return;
    const item = (year, text, sub) => `<div class="cvitem"><span class="cvitem__year">${E(year)}</span><span class="cvitem__text"><span class="cvitem__title">${text}</span>${sub ? `<span class="cvitem__sub">${sub}</span>` : ""}</span></div>`;
    const row = (label, items) => items.length ? `<section class="cvrow"><h2 class="cvrow__label">${label}</h2><div>${items.join("")}</div></section>` : "";
    // top-level consts in ../js/main.js are not window properties, so name them directly
    const line = (s) => s ? `<span class="cvitem__line">${E(s)}</span>` : "";
    const edu = (typeof education !== "undefined" ? education : []).map((e) => item(e.year, E(e.title), E(e.venue) + line(e.note)));
    const exp = (typeof experience !== "undefined" ? experience : []).map((e) => e.company
      ? item(e.year, E(e.company) + (e.about ? `<span class="cvitem__about"> · ${E(e.about)}</span>` : ""), [e.role, e.meta, e.dates].filter(Boolean).map(E).join(" · ") + [].concat(e.desc || []).map((d) => d.h ? `<span class="cvitem__desc cvitem__desc--h">${E(d.h)}</span>` : `<span class="cvitem__desc">${E(d)}</span>`).join(""))
      : item(e.year, E(e.title), E(e.venue)));
    // research lines read "type · venue", like the other rows (type first)
    const pubs = (typeof publications !== "undefined" ? publications : []).map((q) => item(q.year, `<a href="${itemHref(q)}">${E(q.title)}</a>`,
      (q.authors ? `<span class="cvitem__authors">${authors(E(q.authors))}</span>${pubLine(q.venue || "", q.year, q.tag || "")}`
                 : authors(E(q.desc && q.desc.startsWith(q.tag || "\u0000") ? q.desc : `${q.tag || ""}${q.desc ? " · " + q.desc : ""}`)))));
    // a funded project with `research` also sits in the Research row; one with `grant` is listed under Grants by its program
    const resProjects = (typeof projects !== "undefined" ? projects : []).filter((p) => p.research).map((p) => ({ year: p.year,
      html: item(p.year, `<a href="project.html?id=project-${slug(p.title)}">${E(p.title)}</a>`, `<span class="cvitem__authors">${authors(E(p.research.authors))}</span>${[p.research.type, p.research.venue].filter(Boolean).map(E).join(" · ")}`) }));
    const research = [...(typeof publications !== "undefined" ? publications : []).map((q, i) => ({ year: q.year, html: pubs[i] })), ...resProjects]
      .map((r, i) => ({ ...r, i })).sort((a, b) => (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0) || a.i - b.i).map((r) => r.html);
    const funded = (typeof projects !== "undefined" ? projects : []).map((p) => p.grant
      ? item(p.year, E(p.grant.title), `${E(p.grant.role)} · for <a href="project.html?id=project-${slug(p.title)}"><em>${E(p.title)}</em></a>`)
      : item(p.year, `<a href="project.html?id=project-${slug(p.title)}">${E(p.title)}</a>`, [p.role, p.meta].filter(Boolean).map(E).join(" · ")
        + (p.for ? ` · for <a href="project.html?id=${slug(p.for.work)}"><em>${E(p.for.work)}</em></a>${p.for.note ? ` (${E(p.for.note)})` : ""}` : "")));
    const acts = (typeof activities !== "undefined" ? activities : []).map((a) => item(a.year, a.link ? `<a href="${E(a.link)}" target="_blank" rel="noopener">${E(a.title)}</a>` : E(a.title), E(a.desc || "") + line(a.note)));
    const clubRows = (typeof clubs !== "undefined" ? clubs : []).map((c) => item(c.year, E(c.title), [c.role, c.meta, c.dates].filter(Boolean).map(E).join(" · ") + [].concat(c.desc || []).map((d) => `<span class="cvitem__desc">${E(d)}</span>`).join("")));
    // honors sit with grants, newest first
    const honorRows = (typeof honors !== "undefined" ? honors : []).map((h) => ({ year: h.year, html: item(h.year, E(h.title), [h.work && `<em>${E(h.work)}</em>`, h.meta && E(h.meta)].filter(Boolean).join(" · ")) }));
    // `work` names the work shown; its title links to the work's page (only for works on the site)
    const onSite = new Set(catalog().filter((i) => i.group === "projects").map((i) => i.id));
    const linkWork = (x) => [].concat(x.work || []).filter((w) => onSite.has(slug(w)))
      .reduce((html, w) => html.split(E(w)).join(`<a href="project.html?id=${slug(w)}">${E(w)}</a>`), E(x.meta || ""));
    const shows = (typeof exhibitions !== "undefined" ? exhibitions : []).map((x) => item(x.year,
      `${x.link ? `<a href="${E(x.link)}"${/^https?:/.test(x.link) ? ' target="_blank" rel="noopener"' : ""}>${E(x.title)}</a>` : E(x.title)}${isUpcoming(x.upcoming) ? ' <span class="tag">Upcoming</span>' : ""}`,
      [linkWork(x), E(x.venue || "")].filter(Boolean).join(" · ")));
    const screens = (typeof screenings !== "undefined" ? screenings : []).map((x) => item(x.year, E(x.title), linkWork(x)));
    const areas = [];
    if (typeof researchThemes !== "undefined") areas.push(item("Themes", E(researchThemes.join(" · "))));
    if (typeof researchMedia !== "undefined") areas.push(item("Methods", E(researchMedia.join(" · "))));
    const tools = (typeof skills !== "undefined" ? skills : []).map((k) => item(k.label || "", E(k.items ? k.items.join(" · ") : k)));
    // order: interests → study → research → shows and screenings → grants and honors → work history → service → clubs → skills
    // every small line reads "what · where"; study, work and service add a month range at the end, outputs show the year only
    // one key for the author marks used anywhere in the Research row
    const marks = [...(typeof publications !== "undefined" ? publications : []).map((q) => q.authors || ""), ...(typeof projects !== "undefined" ? projects : []).map((p) => (p.research && p.research.authors) || "")].join(" ");
    const markKey = [marks.includes("*") && "* Equal contribution", marks.includes("†") && "† Corresponding author"].filter(Boolean).join(" · ");
    if (research.length && markKey) research.push(`<p class="cvnote">${markKey}</p>`);
    const grantsHonors = [...(typeof projects !== "undefined" ? projects : []).map((p, i) => ({ year: p.year, html: funded[i] })), ...honorRows]
      .map((r, i) => ({ ...r, i })).sort((a, b) => (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0) || a.i - b.i).map((r) => r.html);
    root.innerHTML = row("Research Interests", areas) + row("Education", edu) + row("Research", research) + row("Exhibitions", shows) + row("Screenings", screens)
      + row("Grants &amp; Honors", grantsHonors) + row("Professional Experience", exp) + row("Academic Service", acts) + row("Student Club Leadership", clubRows) + row("Skills", tools);
  }

  /* contact: clicking the address copies it and says so; falls back to mailto if the clipboard is unavailable */
  function initCopyMail() {
    document.querySelectorAll(".copy-mail").forEach((a) => {
      const mail = a.getAttribute("href").replace(/^mailto:/, "");
      a.addEventListener("click", (e) => {
        if (!navigator.clipboard) return;
        e.preventDefault();
        navigator.clipboard.writeText(mail).then(() => {
          a.classList.add("is-copied");
          clearTimeout(a._t); a._t = setTimeout(() => a.classList.remove("is-copied"), 1600);
        }).catch(() => { location.href = a.getAttribute("href"); });
      });
    });
  }

  // Keep the link builder in sync with the visible Work lists and their deep links.
  function addWorkDestinations(select) {
    const all = catalog();
    for (const [group, label] of Object.entries(GROUPS)) {
      const options = document.createElement("optgroup");
      options.label = label;
      for (const item of all.filter(it => it.group === group)) {
        options.appendChild(new Option(item.title, "/" + itemHref(item)));
      }
      select.appendChild(options);
    }
  }

  // Public Umami Cloud website ID. Leave blank to disable even the script request.
  const umamiWebsiteId = "";

  function initAnalytics(project) {
    if (!umamiWebsiteId || location.origin !== "https://by-dana-kim.github.io" ||
        location.pathname.startsWith("/dev/") || navigator.globalPrivacyControl ||
        navigator.doNotTrack === "1" || window.doNotTrack === "1") return;
    // Standalone figure previews are not visits to the project.
    if (location.pathname === "/project.html" && !project) return;

    const tracker = document.createElement("script");
    tracker.src = "https://cloud.umami.is/script.js";
    tracker.dataset.websiteId = umamiWebsiteId;
    tracker.dataset.autoTrack = "false";
    tracker.dataset.doNotTrack = "true";
    tracker.referrerPolicy = "no-referrer";
    tracker.async = true;

    // Only the reporting paths change. Never forward the full query or referrer.
    let previous = "";
    function pageview() {
      const tab = document.querySelector(".subnav .is-current")?.dataset.group;
      const paper = location.hash === "#research" && document.getElementById("paper-title");
      let path = location.pathname === "/index.html" ? "/" : location.pathname;
      let title = document.title;
      if (tab) {
        path = "/work/" + tab;
        title = GROUPS[tab] + " - Dana Kim";
      } else if (project) {
        path = "/project/" + project.id + (paper ? "/research" : "");
        if (paper) title = paper.textContent + " - Dana Kim";
      }
      if (previous === path) return;

      const url = new URL(path, location.origin);
      let referrer = previous;
      if (!previous) {
        if (document.referrer) referrer = new URL(document.referrer).origin;
        const query = new URLSearchParams(location.search);
        for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id"]) {
          const value = query.get(key);
          if (value && /^[\p{L}\p{N} _.-]{1,100}$/u.test(value)) url.searchParams.set(key, value);
        }
      }
      window.umami.track(props => ({ ...props, url: url.href, title, referrer }));
      previous = path;
    }

    tracker.onload = () => {
      if (!window.umami?.track) return;
      pageview();
      window.addEventListener("hashchange", pageview);
    };
    document.head.appendChild(tracker);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const destination = document.getElementById("utmDestination");
    if (destination) return addWorkDestinations(destination);
    initShow(); initWork();
    const project = initProject();
    initAbout(); initCV(); initCopyMail();
    if (typeof preview !== "undefined") preview.init();
    initAnalytics(project);
  });
})();
