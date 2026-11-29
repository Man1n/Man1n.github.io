/* =====================================================================
   Jason Gates · interactive portfolio
   Vanilla JS, no dependencies. All content comes from content.js.
   ===================================================================== */
(() => {
  "use strict";

  const S = window.SITE || {};
  const root = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pad = (n, l = 2) => String(Math.floor(Math.max(0, n))).padStart(l, "0");
  const tc = (sec, fps = 24) => `${pad(sec / 3600)}:${pad((sec / 60) % 60)}:${pad(sec % 60)}:${pad((sec % 1) * fps)}`;
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const icon = (name, cls = "ic") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${esc(name)}"/></svg>`;
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), S);
  const onView = (el, cb, opts = {}) => {
    if (!el) return;
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => {
        if (en.isIntersecting) { cb(en.target); if (opts.once !== false) io.unobserve(en.target); }
      });
    }, { threshold: opts.threshold ?? 0.25, rootMargin: opts.rootMargin ?? "0px" });
    io.observe(el);
  };

  /* ---------------------------------------------------------- video helpers */
  const ytId = (v) => {
    if (!v) return "";
    v = String(v).trim();
    if (/^[\w-]{11}$/.test(v)) return v;
    const m = v.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
    return m ? m[1] : "";
  };
  const vimeoId = (v) => {
    const m = String(v || "").match(/(\d{6,})/);
    return m ? m[1] : "";
  };
  const hasVideo = (it) => !!(ytId(it.youtube) || vimeoId(it.vimeo) || it.video);
  const thumbFor = (it, vertical) => {
    if (it.thumbnail) return { src: it.thumbnail };
    const id = ytId(it.youtube);
    if (id) return { src: `https://i.ytimg.com/vi/${id}/${vertical ? "hqdefault" : "maxresdefault"}.jpg`, yt: id };
    return null;
  };
  const imgHTML = (t, alt = "") =>
    `<img src="${esc(t.src)}" alt="${esc(alt)}" loading="lazy" decoding="async"${t.yt ? ` data-yt="${esc(t.yt)}"` : ""}>`;

  // YouTube serves a 120px grey placeholder when maxres doesn't exist, so fall back to hqdefault
  const ytFallback = (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.yt || img.dataset.fb) return;
    if (e.type === "error" || img.naturalWidth <= 120) {
      img.dataset.fb = "1";
      img.src = `https://i.ytimg.com/vi/${img.dataset.yt}/hqdefault.jpg`;
    }
  };
  document.addEventListener("load", ytFallback, true);
  document.addEventListener("error", ytFallback, true);

  const posterHTML = (it, num) =>
    `<div class="poster" style="--c:${esc(it.color || "#ce0000")}">
      <span class="poster__bars poster__bars--t"></span>
      <span class="poster__sun"></span>
      <span class="poster__kanji" lang="ja">${esc(it.kanji || "")}</span>
      ${num ? `<span class="poster__num">${esc(num)}</span>` : ""}
      <span class="poster__bars poster__bars--b"></span>
    </div>`;

  const vposterHTML = (it) => {
    const words = String(it.title || "").split(/\s+/);
    let hi = words.findIndex((w) => /\d/.test(w));
    if (hi < 0) hi = words.reduce((b, w, i) => (w.length > words[b].length ? i : b), 0);
    const cap = words.map((w, i) => (i === hi ? `<mark>${esc(w)}</mark>` : esc(w))).join(" ");
    return `<div class="vposter" style="--c:${esc(it.color || "#ce0000")}"><p class="vposter__cap">${cap}</p></div>`;
  };

  /* ---------------------------------------------------------- toast */
  const toastEl = $("[data-toast]");
  let toastT;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("is-on"), 2400);
  };

  /* ==========================================================================
     Static bindings
     ======================================================================== */
  function bindings() {
    $$("[data-bind]").forEach((el) => {
      const v = get(el.dataset.bind);
      if (v != null && v !== "") el.textContent = v;
    });
    if (S.name) document.title = `${S.name} · Video Editor & Content Creator`;
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
    $("[data-draft]").hidden = !S.draft;
    if (S.available === false) $$("[data-status]").forEach((el) => el.classList.add("is-busy"));

    // Name → split letters for the hero
    const h = $("[data-name-split]");
    const parts = String(S.name || "Jason Gates").trim().split(/\s+/);
    const lines = parts.length > 1 ? [parts[0], parts.slice(1).join(" ")] : parts;
    let i = 0;
    h.setAttribute("aria-label", S.name || "Jason Gates");
    h.innerHTML = lines
      .map((l) => `<span class="hero__line" aria-hidden="true">${Array.from(l)
        .map((ch) => `<span class="ch" style="--i:${i++}">${ch === " " ? "&nbsp;" : esc(ch)}</span>`).join("")}</span>`)
      .join("");

    // socials
    const socials = (S.socials || [])
      .filter((s) => s.url)
      .map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label || s.icon)}">${icon(s.icon)}</a>`)
      .join("");
    $$("[data-socials]").forEach((el) => (el.innerHTML = socials));

    // portrait
    const pw = $("[data-portrait]");
    if (S.portrait) pw.innerHTML = `<img src="${esc(S.portrait)}" alt="${esc(S.name)}">`;
    else pw.classList.add("is-logo");
  }

  /* ==========================================================================
     Intro: film-leader countdown
     ======================================================================== */
  function intro(done) {
    const el = $(".leader");
    if (!root.classList.contains("intro") || !el) { el && el.remove(); done(); return; }
    const num = $(".leader__num", el);
    let n = 3, finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearInterval(t);
      el.classList.add("is-done");
      try { sessionStorage.setItem("intro-seen", "1"); } catch (e) {}
      setTimeout(done, 120);
      setTimeout(() => { root.classList.remove("intro"); el.remove(); }, 650);
    };
    const t = setInterval(() => { n -= 1; if (n <= 0) finish(); else num.textContent = n; }, 520);
    el.addEventListener("click", finish);
    addEventListener("keydown", finish, { once: true });
  }

  /* ==========================================================================
     Custom cursor
     ======================================================================== */
  const cursorAPI = { lock() {}, enable() {}, disable() {} };
  function cursor() {
    if (!fine) return;
    const ring = $(".cursor"), dot = $(".cursor-dot"), label = $(".cursor__label", ring);
    root.classList.add("has-cursor");
    let x = -100, y = -100, rx = -100, ry = -100, seen = false, state = "";
    const LABELS = { play: "Play", drag: "Drag", view: "View" };
    ring.classList.add("is-hidden"); dot.classList.add("is-hidden");

    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      if (!seen) { seen = true; rx = x; ry = y; ring.classList.remove("is-hidden"); dot.classList.remove("is-hidden"); }
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    }, { passive: true });
    document.addEventListener("mouseout", (e) => {
      if (!e.relatedTarget) { seen = false; ring.classList.add("is-hidden"); dot.classList.add("is-hidden"); }
    });

    const setState = (s) => {
      if (s === state) return;
      ring.classList.remove("is-" + state);
      state = s;
      if (s) ring.classList.add("is-" + s);
      label.textContent = LABELS[s] || "";
    };
    const SEL = "[data-cursor], a, button, label, [role='button'], [role='slider'], input, textarea";
    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest && e.target.closest(SEL);
      if (!t) return setState("");
      if (t.matches("input:not([type=range]), textarea")) {
        ring.classList.add("is-hidden"); dot.classList.add("is-hidden");
        return setState("");
      }
      if (seen) { ring.classList.remove("is-hidden"); dot.classList.remove("is-hidden"); }
      setState(t.dataset.cursor || "link");
    });

    const loop = () => {
      const k = reduced ? 1 : 0.2;
      rx += (x - rx) * k; ry += (y - ry) * k;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    cursorAPI.lock = () => {
      ring.classList.add("is-locked");
      setTimeout(() => ring.classList.remove("is-locked"), 700);
    };
    // The modal lives in the top layer, above our cursor, so use the native one while it's open
    cursorAPI.disable = () => root.classList.remove("has-cursor");
    cursorAPI.enable = () => root.classList.add("has-cursor");
  }

  /* ==========================================================================
     Nav, progress, scroll HUD, mobile menu
     ======================================================================== */
  function nav() {
    const nav = $(".nav"), bar = $(".nav__progress span"), hud = $(".hud"), hudT = $("[data-hud]");
    const RUNTIME = 4 * 60 + 12; // the whole page "plays" like a 4:12 video
    let lastY = scrollY, ticking = false;
    const update = () => {
      const y = scrollY, max = root.scrollHeight - innerHeight;
      const p = max > 0 ? clamp(y / max, 0, 1) : 0;
      nav.classList.toggle("is-scrolled", y > 30);
      if (!root.classList.contains("menu-open")) nav.classList.toggle("is-hidden", y > lastY + 2 && y > 500);
      if (y < lastY - 2) nav.classList.remove("is-hidden");
      lastY = y;
      bar.style.transform = `scaleX(${p.toFixed(4)})`;
      hud.classList.toggle("is-on", y > innerHeight * 0.85);
      hudT.textContent = tc(p * RUNTIME);
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
    new IntersectionObserver(([e]) => hud.classList.toggle("is-end", e.isIntersecting), { threshold: 0.3 }).observe($(".footer"));

    // active section
    const links = $$(".nav__links a");
    const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) => l.classList.remove("is-active"));
        const a = byId.get(en.target.id);
        if (a) a.classList.add("is-active");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["top", "work", "shorts", "story", "services", "contact"].forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });

    // mobile menu
    const burger = $(".nav__burger"), menu = $("#menu");
    const setMenu = (open) => {
      root.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.setAttribute("aria-hidden", String(!open));
      menu.inert = !open;
      if (open) nav.classList.remove("is-hidden");
    };
    menu.inert = true;
    burger.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    addEventListener("keydown", (e) => { if (e.key === "Escape" && root.classList.contains("menu-open")) setMenu(false); });
    addEventListener("resize", () => { if (innerWidth > 1080 && root.classList.contains("menu-open")) setMenu(false); });
  }

  /* ==========================================================================
     Hero: viewfinder HUD, parallax, role scramble
     ======================================================================== */
  function hero() {
    const heroEl = $(".hero");
    const tcEl = $("[data-timecode]");
    const meters = $$("[data-meter]");
    const lv = meters.map(() => 0.3);
    let visible = true;
    const t0 = performance.now();
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(heroEl);
    let lastMeter = 0;
    const loop = (now) => {
      if (visible) {
        tcEl.textContent = tc((now - t0) / 1000);
        if (!reduced && now - lastMeter > 50) {
          lastMeter = now;
          meters.forEach((m, i) => {
            const target = clamp(0.2 + Math.random() * 0.55 + Math.sin(now / 420 + i * 1.7) * 0.18, 0.08, 1);
            lv[i] += (target - lv[i]) * 0.45;
            m.style.transform = `scaleX(${lv[i].toFixed(3)})`;
          });
        }
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    if (fine && !reduced) {
      let raf = 0, mx = 0, my = 0;
      heroEl.addEventListener("pointermove", (e) => {
        const r = heroEl.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width) * 2 - 1;
        my = ((e.clientY - r.top) / r.height) * 2 - 1;
        if (!raf) raf = requestAnimationFrame(() => {
          heroEl.style.setProperty("--mx", mx.toFixed(3));
          heroEl.style.setProperty("--my", my.toFixed(3));
          raf = 0;
        });
      });
      heroEl.addEventListener("pointerleave", () => { heroEl.style.setProperty("--mx", 0); heroEl.style.setProperty("--my", 0); });
    }
    heroEl.addEventListener("pointerdown", (e) => { if (!e.target.closest("a, button")) cursorAPI.lock(); });

    // background video (optional)
    const bgv = S.showreel && S.showreel.heroBackgroundVideo;
    if (bgv && !reduced) {
      const v = document.createElement("video");
      Object.assign(v, { src: bgv, muted: true, loop: true, autoplay: true, playsInline: true });
      v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
      $(".hero__bg").prepend(v);
    }

    // role scramble
    const el = $("[data-scramble]");
    const words = (S.roles && S.roles.length ? S.roles : ["Video Editor"]).slice();
    el.textContent = words[0];
    if (words.length < 2) return;
    let idx = 0;
    if (reduced) { setInterval(() => { idx = (idx + 1) % words.length; el.textContent = words[idx]; }, 3200); return; }
    const glyphs = "!<>-_/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const run = (to) => {
      const from = el.textContent, len = Math.max(from.length, to.length), q = [];
      for (let i = 0; i < len; i++) {
        const s = Math.floor(Math.random() * 14);
        q.push({ f: from[i] || "", t: to[i] || "", s, e: s + 6 + Math.floor(Math.random() * 14) });
      }
      let frame = 0;
      const tick = () => {
        let out = "", done = 0;
        for (const c of q) {
          if (frame >= c.e) { done++; out += c.t; }
          else if (frame >= c.s) out += glyphs[Math.floor(Math.random() * glyphs.length)];
          else out += c.f;
        }
        el.textContent = out;
        if (done < q.length) { frame++; requestAnimationFrame(tick); }
      };
      tick();
    };
    setInterval(() => { if (visible && !document.hidden) { idx = (idx + 1) % words.length; run(words[idx]); } }, 2800);
  }

  /* ==========================================================================
     Film strip marquee (reacts to scroll speed)
     ======================================================================== */
  function marquee() {
    const words = ["Video editing", "Short-form", "Motion graphics", "Color grading", "Thumbnails", "Storytelling", "Sound design", "YouTube"];
    const seps = ["映", "像", "編", "集", "色", "動", "物", "語"];
    const tracks = $$("[data-marquee]").map((el, ti) => {
      const list = ti ? words.slice().reverse() : words;
      const unit = list.map((w, i) => `<span>${esc(w)}</span><span class="sep" lang="ja">${seps[(i + ti * 3) % seps.length]}</span>`).join("");
      el.innerHTML = unit;
      return { el, unit, dir: Number(el.dataset.marquee) || 1, x: 0, half: 0 };
    });
    const measure = () => {
      tracks.forEach((t) => {
        t.el.innerHTML = t.unit;
        let reps = 1;
        while (t.el.scrollWidth < innerWidth * 1.25 && reps < 12) { t.el.innerHTML += t.unit; reps++; }
        const one = t.el.innerHTML;
        t.el.innerHTML = one + one;
        t.half = t.el.scrollWidth / 2;
        t.x = t.dir > 0 ? 0 : -t.half;
      });
    };
    measure();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(measure, 200); });
    if (reduced) return;

    let visible = false, lastY = scrollY, boost = 0;
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe($(".strips"));
    const loop = () => {
      const y = scrollY, v = y - lastY; lastY = y;
      boost += (clamp(v, -60, 60) * 0.25 - boost) * 0.1;
      if (visible) {
        tracks.forEach((t) => {
          t.x -= (0.7 + Math.abs(boost)) * t.dir * (v < 0 ? -1 : 1);
          if (t.x <= -t.half) t.x += t.half;
          if (t.x > 0) t.x -= t.half;
          t.el.style.transform = `translate3d(${t.x.toFixed(1)}px,0,0)`;
        });
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ==========================================================================
     Stats count-up
     ======================================================================== */
  function stats() {
    const grid = $("[data-stats]");
    const list = S.stats || [];
    if (!list.length) { grid.closest("section").remove(); return; }
    const fmt = (v, d) => Number(v).toFixed(d || 0);
    grid.innerHTML = list.map((s, i) => `
      <div class="stat reveal" style="transition-delay:${i * 90}ms">
        <span class="stat__idx mono">CH ${pad(i + 1)}</span>
        <span class="stat__num"><b data-count="${Number(s.value) || 0}" data-dec="${s.decimals || 0}">${reduced ? fmt(s.value, s.decimals) : "0"}</b><i>${esc(s.suffix || "")}</i></span>
        <span class="stat__label mono">${esc(s.label)}</span>
      </div>`).join("");
    if (reduced) return;
    onView(grid, () => {
      $$("[data-count]", grid).forEach((b, i) => {
        const to = Number(b.dataset.count), d = Number(b.dataset.dec), t0 = performance.now() + i * 120, dur = 1700;
        const step = (now) => {
          const p = clamp((now - t0) / dur, 0, 1);
          const e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
          b.textContent = fmt(to * e, d);
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
  }

  /* ==========================================================================
     Showreel
     ======================================================================== */
  function reel() {
    const r = S.showreel || {};
    const id = ytId(r.youtube);
    const poster = $("[data-reel-poster]");
    if (r.poster) poster.innerHTML = imgHTML({ src: r.poster });
    else if (id) poster.innerHTML = imgHTML({ src: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`, yt: id });
    $$("[data-play-reel]").forEach((b) =>
      b.addEventListener("click", () =>
        openModal({
          reel: true,
          title: "Showreel",
          subtitle: `${S.name || ""} · ${new Date().getFullYear()}`,
          youtube: r.youtube, vimeo: r.vimeo, video: r.video,
          color: "#ce0000", kanji: "見本",
        })
      )
    );
  }

  /* ==========================================================================
     Work grid + filters (FLIP animation)
     ======================================================================== */
  function work() {
    const grid = $("[data-work]");
    const items = (S.work || []).map((w, i) => ({ ...w, i }));
    const total = pad(items.length);
    grid.innerHTML = items.map((w) => {
      const vid = hasVideo(w);
      const t = thumbFor(w);
      const media = t ? imgHTML(t, w.title) : posterHTML(w, `${pad(w.i + 1)} / ${total}`);
      return `
      <article class="card${w.featured ? " is-featured" : ""} reveal" data-cat="${esc(w.category)}" data-i="${w.i}"
        tabindex="0" role="button" aria-label="${esc(w.title)}${w.subtitle ? ", " + esc(w.subtitle) : ""}" data-cursor="${vid ? "play" : "view"}">
        <div class="card__media">${media}${w.preview ? `<video muted loop playsinline preload="none" src="${esc(w.preview)}"></video>` : ""}</div>
        <span class="card__scan"></span>
        <div class="card__top"><span class="tag">${esc(w.category)}</span>${w.duration ? `<span class="card__dur">${esc(w.duration)}</span>` : ""}</div>
        <div class="card__meta">
          <div><h3 class="card__title">${esc(w.title)}</h3><p class="card__sub">${esc([w.subtitle, w.year].filter(Boolean).join(" · "))}</p></div>
          <span class="card__go">${icon(vid ? "play" : "arrow")}</span>
        </div>
      </article>`;
    }).join("");

    const cards = $$(".card", grid);
    cards.forEach((c, i) => (c.style.transitionDelay = `${(i % 3) * 80}ms`));
    const open = (c) => openModal(items[Number(c.dataset.i)]);
    grid.addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) open(c); });
    grid.addEventListener("keydown", (e) => {
      const c = e.target.closest(".card");
      if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(c); }
    });
    cards.forEach((c) => {
      c.addEventListener("pointermove", (e) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--x", `${e.clientX - r.left}px`);
        c.style.setProperty("--y", `${e.clientY - r.top}px`);
      });
      const v = $("video", c);
      if (v && fine) {
        c.addEventListener("mouseenter", () => { c.classList.add("is-previewing"); v.play().catch(() => {}); });
        c.addEventListener("mouseleave", () => { c.classList.remove("is-previewing"); v.pause(); });
      }
    });

    // filters
    const cats = (S.filters && S.filters.length ? S.filters : ["All", ...new Set(items.map((w) => w.category))])
      .filter((f) => f === "All" || items.some((w) => w.category === f));
    if (cats.length <= 2) { $("[data-filters]").remove(); return; }
    const fwrap = $("[data-filters]");
    fwrap.innerHTML = cats.map((f, i) => {
      const n = f === "All" ? items.length : items.filter((w) => w.category === f).length;
      return `<button class="filter" role="tab" aria-selected="${i === 0}" data-filter="${esc(f)}">${esc(f)}<sup>${pad(n)}</sup></button>`;
    }).join("");
    fwrap.addEventListener("click", (e) => {
      const b = e.target.closest(".filter");
      if (!b || b.getAttribute("aria-selected") === "true") return;
      $$(".filter", fwrap).forEach((x) => x.setAttribute("aria-selected", String(x === b)));
      const cat = b.dataset.filter;
      const first = new Map(cards.map((c) => [c, c.hidden ? null : c.getBoundingClientRect()]));
      cards.forEach((c) => { c.hidden = !(cat === "All" || c.dataset.cat === cat); if (!c.hidden) c.classList.add("in"); });
      if (reduced) return;
      cards.forEach((c) => {
        if (c.hidden) return;
        c.style.transitionDelay = "0ms";
        const a = first.get(c), z = c.getBoundingClientRect();
        if (!a) {
          c.animate([{ opacity: 0, transform: "scale(.94)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: "cubic-bezier(.2,.7,.2,1)" });
          return;
        }
        const dx = a.left - z.left, dy = a.top - z.top, sx = a.width / z.width, sy = a.height / z.height;
        if (Math.abs(dx) + Math.abs(dy) < 1 && Math.abs(sx - 1) < 0.01 && Math.abs(sy - 1) < 0.01) return;
        c.animate(
          [{ transformOrigin: "0 0", transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})` }, { transformOrigin: "0 0", transform: "none" }],
          { duration: 650, easing: "cubic-bezier(.2,.7,.2,1)" }
        );
      });
    });
  }

  /* ==========================================================================
     Shorts carousel (phone frames, drag to scroll)
     ======================================================================== */
  function shorts() {
    const track = $("[data-shorts]");
    const items = S.shorts || [];
    if (!items.length) { $("#shorts").remove(); return; }
    track.innerHTML = items.map((s, i) => {
      const plat = s.platform || "YouTube Shorts";
      const pIcon = /tik/i.test(plat) ? "tiktok" : /insta|reel/i.test(plat) ? "instagram" : "youtube";
      const t = thumbFor(s, true);
      const media = t ? imgHTML(t, s.title) : vposterHTML(s);
      return `
      <button class="phone" data-i="${i}" data-cursor="${ytId(s.youtube) ? "play" : "view"}" aria-label="${esc(s.title)}, ${esc(plat)}">
        <div class="phone__screen">${media}
          <div class="phone__ui">
            <span class="phone__plat">${icon(pIcon)}${esc(plat)}</span>
            <div class="phone__side" aria-hidden="true"><span>${icon("heart")}</span><span>${icon("chat")}</span><span>${icon("share")}</span></div>
            <div><p class="phone__title">${esc(s.title)}</p>${s.views ? `<span class="phone__views">${icon("eye")}${esc(s.views)} views</span>` : ""}</div>
          </div>
        </div>
      </button>`;
    }).join("");

    track.addEventListener("click", (e) => {
      const p = e.target.closest(".phone");
      if (!p) return;
      const s = items[Number(p.dataset.i)];
      if (!ytId(s.youtube) && !vimeoId(s.vimeo) && !s.video && s.url) window.open(s.url, "_blank", "noopener");
      else openModal({ ...s, vertical: true, category: s.platform });
    });

    const step = () => { const p = $(".phone", track); return p ? p.getBoundingClientRect().width + 24 : 300; };
    $("[data-shorts-prev]").addEventListener("click", () => track.scrollBy({ left: -step() * 2, behavior: reduced ? "auto" : "smooth" }));
    $("[data-shorts-next]").addEventListener("click", () => track.scrollBy({ left: step() * 2, behavior: reduced ? "auto" : "smooth" }));

    // mouse drag-to-scroll (touch uses native scrolling)
    let down = false, moved = false, sx = 0, sl = 0;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false; sx = e.clientX; sl = track.scrollLeft;
    });
    addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (!moved && Math.abs(dx) > 6) { moved = true; track.classList.add("is-dragging"); }
      if (moved) track.scrollLeft = sl - dx;
    });
    addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      if (moved) {
        track.classList.remove("is-dragging");
        // snap to the nearest phone
        const w = step();
        track.scrollTo({ left: Math.round(track.scrollLeft / w) * w, behavior: reduced ? "auto" : "smooth" });
      }
    });
    track.addEventListener("click", (e) => { if (moved) { e.stopImmediatePropagation(); e.preventDefault(); moved = false; } }, true);
  }

  /* ==========================================================================
     Story: scrubbable edit timeline
     ======================================================================== */
  function story() {
    const items = (S.timeline || []).slice().sort((a, b) => a.year - b.year);
    if (!items.length) { $(".nle").remove(); return; }
    const start = items[0].year, end = items[items.length - 1].year + 1, span = end - start;
    items.forEach((it, i) => {
      it.s = it.year;
      it.e = i < items.length - 1 ? items[i + 1].year : end;
      if (it.e <= it.s) it.e = it.s + 0.5;
    });

    const tl = $("[data-timeline]"), area = $(".timeline__area", tl), ruler = $("[data-ruler]");
    const head = $("[data-playhead]"), playBtn = $("[data-story-play]"), tcEl = $("[data-story-tc]");
    const screen = $("[data-monitor]");
    const m = { kanji: $("[data-m-kanji]"), year: $("[data-m-year]"), title: $("[data-m-title]"), text: $("[data-m-text]") };
    const pct = (t) => ((t - start) / span) * 100;

    // ruler
    ruler.style.setProperty("--ticks", span * 4);
    let rhtml = "";
    for (let y = start; y <= end; y++) rhtml += `<span style="left:${pct(y)}%">${y === end ? "" : "'" + String(y).slice(-2)}</span>`;
    ruler.innerHTML = rhtml;

    // clips
    items.forEach((it) => {
      const track = $(`[data-track="${it.track === "V2" ? "V2" : "V1"}"]`, area);
      const c = document.createElement("div");
      c.className = "clip";
      c.dataset.track = it.track === "V2" ? "V2" : "V1";
      c.style.left = `calc(${pct(it.s)}% + 2px)`;
      c.style.width = `calc(${((it.e - it.s) / span) * 100}% - 4px)`;
      c.innerHTML = `<b lang="ja">${esc(it.kanji || "")}</b><span>${esc(it.title)}</span>`;
      track.appendChild(c);
      it.el = c;
    });

    // waveform (deterministic)
    const wave = $("[data-wave]");
    const N = 180;
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    let d = "";
    for (let i = 0; i < N; i++) {
      const env = 0.35 + 0.65 * Math.abs(Math.sin(i / 11) * Math.cos(i / 29));
      const h = clamp(env * (0.35 + rnd() * 0.65), 0.05, 1) * 18;
      d += `M${i * 2 + 0.5} ${20 - h}v${h * 2}`;
    }
    wave.setAttribute("viewBox", `0 0 ${N * 2} 40`);
    wave.innerHTML = `<path d="${d}" stroke="currentColor" stroke-width="1.2" fill="none"/>`;

    let t = start + 0.001, active = null, playing = false, raf = 0;
    const render = (it) => {
      m.kanji.textContent = it.kanji || "";
      m.year.textContent = it.year;
      m.title.textContent = it.title;
      m.text.textContent = it.text || "";
      if (!reduced) { screen.classList.remove("is-cut"); void screen.offsetWidth; screen.classList.add("is-cut"); }
      items.forEach((x) => x.el.classList.toggle("is-active", x === it));
    };
    const setT = (v) => {
      t = clamp(v, start, end - 0.0001);
      head.style.left = `${pct(t)}%`;
      tcEl.textContent = tc((t - start) * 60);
      const it = items.find((x) => t >= x.s && t < x.e) || items[items.length - 1];
      if (it !== active) { active = it; render(it); }
      tl.setAttribute("aria-valuemin", start);
      tl.setAttribute("aria-valuemax", end);
      tl.setAttribute("aria-valuenow", Math.floor(t));
      tl.setAttribute("aria-valuetext", `${it.year}: ${it.title}`);
    };
    const setPlaying = (on) => {
      playing = on;
      playBtn.innerHTML = icon(on ? "pause" : "play");
      playBtn.setAttribute("aria-label", on ? "Pause timeline" : "Play timeline");
      cancelAnimationFrame(raf);
      if (!on) return;
      if (t >= end - 0.01) setT(start);
      let last = performance.now();
      const speed = span / 14; // whole story in ~14s
      const loop = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        setT(t + dt * speed);
        if (t >= end - 0.001) { setPlaying(false); return; }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };
    setT(t);

    playBtn.addEventListener("click", () => setPlaying(!playing));

    // scrub
    let dragging = false;
    const fromX = (x) => { const r = area.getBoundingClientRect(); return start + clamp((x - r.left) / r.width, 0, 1) * span; };
    area.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      dragging = true;
      setPlaying(false);
      area.setPointerCapture(e.pointerId);
      setT(fromX(e.clientX));
    });
    area.addEventListener("pointermove", (e) => { if (dragging) setT(fromX(e.clientX)); });
    const stop = () => { dragging = false; };
    area.addEventListener("pointerup", stop);
    area.addEventListener("pointercancel", stop);

    // keyboard
    tl.addEventListener("keydown", (e) => {
      const i = items.indexOf(active);
      if (e.key === "ArrowRight") { e.preventDefault(); setPlaying(false); if (i < items.length - 1) setT(items[i + 1].s + 0.001); else setT(end); }
      else if (e.key === "ArrowLeft") {
        e.preventDefault(); setPlaying(false);
        if (t - active.s > 0.15 || i === 0) setT(active.s + 0.001); else setT(items[i - 1].s + 0.001);
      }
      else if (e.key === "Home") { e.preventDefault(); setPlaying(false); setT(start); }
      else if (e.key === "End") { e.preventDefault(); setPlaying(false); setT(end); }
      else if (e.key === " " || e.key === "k" || e.key === "K") { e.preventDefault(); setPlaying(!playing); }
    });

    // autoplay once, the first time it scrolls into view
    if (!reduced) onView($(".nle"), () => { if (!dragging && t <= start + 0.01) setPlaying(true); }, { threshold: 0.55 });
  }

  /* ==========================================================================
     Toolkit keycaps (respond to the real keyboard too)
     ======================================================================== */
  function toolkit() {
    const tools = S.tools || [];
    const wrap = $("[data-keys]");
    if (!tools.length) { $("#toolkit").remove(); return; }
    wrap.innerHTML = tools.map((t, i) => `
      <button class="key" style="--k:${esc(t.color || "#e3120b")}" data-i="${i}" aria-label="${esc(t.name)}, shortcut ${esc(t.key)}">
        <span class="key__letter">${esc(t.key)}</span>
        <span class="key__abbr">${esc(t.abbr)}</span>
        <span class="key__name">${esc(t.name)}</span>
      </button>`).join("");
    const keys = $$(".key", wrap);
    const lcd = $(".lcd"), lk = $("[data-lcd-key]"), ln = $("[data-lcd-name]"), lnote = $("[data-lcd-note]");
    let cur = -1;
    const select = (i, press) => {
      const t = tools[i];
      if (press) {
        keys[i].classList.add("is-down");
        setTimeout(() => keys[i].classList.remove("is-down"), 150);
      }
      if (i === cur) return;
      cur = i;
      keys.forEach((k, j) => { k.classList.toggle("is-active", j === i); k.setAttribute("aria-pressed", String(j === i)); });
      lk.textContent = t.key;
      lcd.style.setProperty("--k", t.color || "#e3120b");
      lk.style.setProperty("--k", t.color || "#e3120b");
      ln.textContent = t.name;
      lnote.textContent = t.note || "";
      if (!reduced) { lcd.classList.remove("is-flash"); void lcd.offsetWidth; lcd.classList.add("is-flash"); }
    };
    select(0, false);
    wrap.addEventListener("click", (e) => { const k = e.target.closest(".key"); if (k) select(Number(k.dataset.i), true); });

    let inView = false;
    new IntersectionObserver(([e]) => (inView = e.isIntersecting), { threshold: 0.3 }).observe($("#toolkit"));
    addEventListener("keydown", (e) => {
      if (!inView || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if (e.target.closest && e.target.closest("input, textarea, [contenteditable], [role=slider]")) return;
      if ($("[data-modal]").open) return;
      const i = tools.findIndex((t) => String(t.key).toUpperCase() === e.key.toUpperCase());
      if (i >= 0) select(i, true);
    });
  }

  /* ==========================================================================
     Color grade before/after
     ======================================================================== */
  // An original dusk scene drawn on canvas, used until you add your own frame (gradeImage)
  function drawScene() {
    const W = 1600, H = 900;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const g = c.getContext("2d");
    const horizon = H * 0.62;

    // sky
    let gr = g.createLinearGradient(0, 0, 0, horizon);
    gr.addColorStop(0, "#14213f"); gr.addColorStop(0.45, "#5b3a74"); gr.addColorStop(0.75, "#d0566a"); gr.addColorStop(1, "#ffb067");
    g.fillStyle = gr; g.fillRect(0, 0, W, horizon);
    // stars
    let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    g.fillStyle = "rgba(255,255,255,.7)";
    for (let i = 0; i < 120; i++) { const y = rnd() * horizon * 0.45; g.globalAlpha = 0.2 + rnd() * 0.6; g.fillRect(rnd() * W, y, 1.6, 1.6); }
    g.globalAlpha = 1;
    // sun
    const sx = W * 0.6, sy = horizon - 40, sr = 150;
    gr = g.createRadialGradient(sx, sy, 0, sx, sy, sr * 3.2);
    gr.addColorStop(0, "rgba(255,190,120,.85)"); gr.addColorStop(1, "rgba(255,120,80,0)");
    g.fillStyle = gr; g.fillRect(0, 0, W, horizon);
    gr = g.createLinearGradient(0, sy - sr, 0, sy + sr);
    gr.addColorStop(0, "#ffd29a"); gr.addColorStop(1, "#ff5a36");
    g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, sr, 0, Math.PI * 2); g.fill();

    // mountain ridges
    const ridge = (base, amp, color, f1, f2, ph) => {
      g.fillStyle = color; g.beginPath(); g.moveTo(0, horizon);
      for (let x = 0; x <= W; x += 8) {
        const y = base - Math.abs(Math.sin(x * f1 + ph)) * amp - Math.sin(x * f2 + ph * 2) * amp * 0.35;
        g.lineTo(x, y);
      }
      g.lineTo(W, horizon); g.closePath(); g.fill();
    };
    ridge(horizon - 30, 150, "rgba(120,66,110,.75)", 0.0021, 0.009, 1.3);
    ridge(horizon - 10, 110, "rgba(70,38,80,.9)", 0.0033, 0.013, 0.4);
    ridge(horizon + 2, 60, "#2a1530", 0.0052, 0.02, 2.1);

    // water
    gr = g.createLinearGradient(0, horizon, 0, H);
    gr.addColorStop(0, "#7a3b5c"); gr.addColorStop(0.4, "#2b1a3a"); gr.addColorStop(1, "#0d0b1a");
    g.fillStyle = gr; g.fillRect(0, horizon, W, H - horizon);
    // sun reflection
    for (let i = 0; i < 70; i++) {
      const y = horizon + 6 + i * 4.2;
      const w = (sr * 1.6) * (1 - i / 90) * (0.6 + rnd() * 0.6);
      g.fillStyle = `rgba(255,${150 + rnd() * 60},${90 + rnd() * 40},${0.55 * (1 - i / 75)})`;
      g.fillRect(sx - w / 2 + (rnd() - 0.5) * 30, y, w, 1.8);
    }
    // ripples
    g.fillStyle = "rgba(255,255,255,.05)";
    for (let i = 0; i < 160; i++) g.fillRect(rnd() * W, horizon + rnd() * (H - horizon), 20 + rnd() * 80, 1);

    // torii gate standing in the water
    const torii = (cx, base, s, color, alpha) => {
      g.save(); g.globalAlpha = alpha; g.fillStyle = color;
      const pw = 16 * s, ph = 230 * s, gap = 150 * s;
      g.fillRect(cx - gap / 2 - pw / 2, base - ph, pw, ph);
      g.fillRect(cx + gap / 2 - pw / 2, base - ph, pw, ph);
      g.fillRect(cx - gap / 2 - 26 * s, base - ph + 46 * s, gap + 52 * s, 13 * s); // nuki
      g.beginPath(); // kasagi with upturned ends
      g.moveTo(cx - gap / 2 - 58 * s, base - ph - 6 * s);
      g.quadraticCurveTo(cx, base - ph + 12 * s, cx + gap / 2 + 58 * s, base - ph - 6 * s);
      g.lineTo(cx + gap / 2 + 52 * s, base - ph + 14 * s);
      g.quadraticCurveTo(cx, base - ph + 30 * s, cx - gap / 2 - 52 * s, base - ph + 14 * s);
      g.closePath(); g.fill();
      g.fillRect(cx - 7 * s, base - ph + 14 * s, 14 * s, 34 * s); // gakuzuka
      g.restore();
    };
    const tx = W * 0.3, tb = horizon + 70;
    torii(tx, tb, 1, "#1a0c14", 1);
    g.save(); g.translate(0, tb * 2); g.scale(1, -1); torii(tx, tb, 1, "#1a0c14", 0.35); g.restore();
    // tiny figure on a boat
    g.fillStyle = "#130a12";
    g.beginPath(); g.ellipse(W * 0.78, horizon + 120, 60, 9, 0, 0, Math.PI * 2); g.fill();
    g.fillRect(W * 0.78 - 4, horizon + 78, 9, 36);
    g.beginPath(); g.arc(W * 0.78, horizon + 72, 9, 0, Math.PI * 2); g.fill();
    g.fillRect(W * 0.78 + 4, horizon + 40, 2.5, 80);

    // vignette
    gr = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.75);
    gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,.55)");
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    return c.toDataURL("image/jpeg", 0.86);
  }

  function grade() {
    const stage = $("[data-grade]");
    if (!stage) return;
    const range = $("[data-grade-range]"), name = $("[data-grade-name]"), tint = $("[data-grade-tint]");
    const graded = $("[data-grade-graded]"), log = $("[data-grade-log]");
    let loaded = false;
    const load = () => {
      if (loaded) return; loaded = true;
      const src = S.gradeImage || drawScene();
      [log, graded].forEach((el) => (el.style.backgroundImage = `url("${src}")`));
    };
    onView(stage, load, { rootMargin: "400px 0px", threshold: 0 });

    const looks = [
      { name: "Teal & Orange", sw: "linear-gradient(135deg,#0f766e 50%,#f97316 50%)", filter: "contrast(1.18) saturate(1.35)", tint: "linear-gradient(180deg,#0d9488 0%,#0d9488 45%,#fb923c 100%)", blend: "soft-light", op: 0.6 },
      { name: "Crimson Night", sw: "linear-gradient(135deg,#120707 50%,#e3120b 50%)", filter: "contrast(1.3) saturate(1.25) brightness(.92)", tint: "radial-gradient(circle at 60% 60%,#ff2a1a,#250000 70%)", blend: "soft-light", op: 0.75 },
      { name: "Warm Film", sw: "linear-gradient(135deg,#f59e0b 50%,#7c2d12 50%)", filter: "sepia(.35) saturate(1.25) contrast(1.08) brightness(1.04)", tint: "#ff9a3c", blend: "soft-light", op: 0.35 },
      { name: "Noir", sw: "linear-gradient(135deg,#f2ede4 50%,#0a0a0b 50%)", filter: "grayscale(1) contrast(1.5) brightness(.95)", tint: "transparent", blend: "normal", op: 0 },
      { name: "Neon", sw: "linear-gradient(135deg,#d946ef 50%,#06b6d4 50%)", filter: "saturate(1.6) contrast(1.2) hue-rotate(-14deg)", tint: "linear-gradient(90deg,#d946ef,#06b6d4)", blend: "overlay", op: 0.4 },
    ];
    const lw = $("[data-looks]");
    lw.innerHTML = looks.map((l, i) => `<button class="look" role="radio" aria-checked="${i === 0}" data-i="${i}"><i style="--sw:${l.sw}"></i>${esc(l.name)}</button>`).join("");
    const setLook = (i) => {
      const l = looks[i];
      graded.style.setProperty("--look-filter", l.filter);
      tint.style.setProperty("--look-tint", l.tint);
      tint.style.setProperty("--look-blend", l.blend);
      tint.style.setProperty("--look-op", l.op);
      name.textContent = l.name;
      $$(".look", lw).forEach((b, j) => b.setAttribute("aria-checked", String(i === j)));
    };
    setLook(0);
    lw.addEventListener("click", (e) => { const b = e.target.closest(".look"); if (b) setLook(Number(b.dataset.i)); });
    lw.addEventListener("keydown", (e) => {
      if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
      const btns = $$(".look", lw), cur = btns.findIndex((b) => b.getAttribute("aria-checked") === "true");
      const n = (cur + (e.key === "ArrowRight" ? 1 : -1) + btns.length) % btns.length;
      setLook(n); btns[n].focus(); e.preventDefault();
    });

    const setPos = (p) => { p = clamp(p, 0, 100); stage.style.setProperty("--pos", p + "%"); range.value = p; };
    range.addEventListener("input", () => setPos(Number(range.value)));
    let drag = false;
    const fromX = (x) => { const r = stage.getBoundingClientRect(); return ((x - r.left) / r.width) * 100; };
    stage.addEventListener("pointerdown", (e) => { drag = true; stage.setPointerCapture(e.pointerId); setPos(fromX(e.clientX)); range.focus({ preventScroll: true }); });
    stage.addEventListener("pointermove", (e) => { if (drag) setPos(fromX(e.clientX)); });
    stage.addEventListener("pointerup", () => (drag = false));
    stage.addEventListener("pointercancel", () => (drag = false));

    // a little sweep to show it's interactive
    if (!reduced) onView(stage, () => {
      const t0 = performance.now(), dur = 1400;
      const step = (now) => {
        if (drag) return;
        const p = clamp((now - t0) / dur, 0, 1);
        const e = 1 - Math.pow(1 - p, 3);
        setPos(88 - (88 - 50) * e);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
  }

  /* ==========================================================================
     Services: tilt cards + render queue
     ======================================================================== */
  function services() {
    const grid = $("[data-services]");
    grid.innerHTML = (S.services || []).map((s, i) => `
      <article class="svc reveal" style="transition-delay:${(i % 3) * 80}ms">
        <span class="svc__num">${pad(i + 1)}</span>
        <span class="svc__icon">${icon(s.icon || "film")}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
      </article>`).join("");
    if (fine && !reduced) {
      $$(".svc", grid).forEach((c) => {
        c.addEventListener("pointermove", (e) => {
          const r = c.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          c.style.setProperty("--ry", `${(px - 0.5) * 10}deg`);
          c.style.setProperty("--rx", `${(0.5 - py) * 10}deg`);
          c.style.setProperty("--x", `${px * 100}%`);
          c.style.setProperty("--y", `${py * 100}%`);
        });
        c.addEventListener("pointerleave", () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
      });
    }

    const steps = S.process || [];
    const list = $("[data-queue-list]"), status = $("[data-queue-status]");
    if (!steps.length) { $("[data-queue]").remove(); return; }
    list.innerHTML = steps.map((p, i) => `
      <li>
        <span class="q__idx">${pad(i + 1)}</span>
        <span class="q__name">${esc(p.title)}<span class="q__desc">${esc(p.text)}</span></span>
        <span class="q__bar"><i></i></span>
        <span class="q__state">Queued</span>
      </li>`).join("");
    const rows = $$("li", list);
    const finishRow = (li) => { li.style.setProperty("--p", 100); li.className = "is-done"; $(".q__state", li).innerHTML = `${icon("check")}Done`; };
    status.textContent = `0 / ${steps.length} complete`;
    if (reduced) { rows.forEach(finishRow); status.textContent = `${steps.length} / ${steps.length} complete`; return; }
    onView($("[data-queue]"), () => {
      let i = 0;
      const next = () => {
        if (i >= rows.length) return;
        const li = rows[i], st = $(".q__state", li), t0 = performance.now(), dur = 700 + Math.random() * 500;
        li.className = "is-rendering";
        const tick = (now) => {
          const p = clamp((now - t0) / dur, 0, 1);
          li.style.setProperty("--p", (p * 100).toFixed(1));
          st.textContent = `Rendering ${Math.round(p * 100)}%`;
          if (p < 1) return requestAnimationFrame(tick);
          finishRow(li);
          i++;
          status.textContent = `${i} / ${rows.length} complete`;
          setTimeout(next, 120);
        };
        requestAnimationFrame(tick);
      };
      next();
    }, { threshold: 0.4 });
  }

  /* ==========================================================================
     Contact: email, copy, clock, export-dialog form
     ======================================================================== */
  function contact() {
    const email = S.email || "";
    $$("[data-email]").forEach((a) => { a.href = `mailto:${email}`; a.textContent = email; });
    const phoneLine = $("[data-phone-line]");
    if (S.phone) { const a = $("[data-phone]"); a.href = `tel:${S.phone.replace(/[^\d+]/g, "")}`; a.textContent = S.phone; }
    else phoneLine.remove();

    $("[data-copy-email]").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(email); toast("Email copied to clipboard ✓"); }
      catch (e) { toast(email); }
    });

    // live local clock
    const clock = $("[data-clock]");
    const tick = () => {
      try {
        clock.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: S.timezone || undefined }).format(new Date());
      } catch (e) {
        clock.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" }).format(new Date());
      }
    };
    tick(); setInterval(tick, 20000);

    // chips
    $("[data-types]").innerHTML = (S.projectTypes || []).map((t) =>
      `<label class="chip"><input type="checkbox" name="type" value="${esc(t)}"><span>${esc(t)}</span></label>`).join("");
    $("[data-budgets]").innerHTML = (S.budgets || []).map((t) =>
      `<label class="chip"><input type="radio" name="budget" value="${esc(t)}"><span>${esc(t)}</span></label>`).join("");

    const form = $("[data-form]"), btn = $("[data-export]"), err = $("[data-form-error]");
    const label = $(".export__label", btn), pctEl = $(".export__pct", btn);
    let busy = false;
    form.addEventListener("input", (e) => { const f = e.target.closest(".field"); if (f) f.classList.remove("is-invalid"); err.textContent = ""; });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (busy) return;
      const fd = new FormData(form);
      const data = {
        name: String(fd.get("name") || "").trim(),
        email: String(fd.get("email") || "").trim(),
        message: String(fd.get("message") || "").trim(),
        types: fd.getAll("type").join(", "),
        budget: String(fd.get("budget") || ""),
      };
      const bad = [];
      if (!data.name) bad.push("name");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) bad.push("email");
      if (!data.message) bad.push("message");
      if (bad.length) {
        bad.forEach((n) => form.elements[n].closest(".field").classList.add("is-invalid"));
        err.textContent = `Export failed: check ${bad.join(", ")}.`;
        form.elements[bad[0]].focus();
        return;
      }

      busy = true;
      btn.classList.add("is-busy");
      label.textContent = "Exporting…";
      await new Promise((res) => {
        const t0 = performance.now(), dur = reduced ? 1 : 1300;
        const step = (now) => {
          const p = clamp((now - t0) / dur, 0, 1);
          const e2 = 1 - Math.pow(1 - p, 2);
          btn.style.setProperty("--p", (e2 * 100).toFixed(1));
          pctEl.textContent = `${Math.round(e2 * 100)}%`;
          if (p < 1) requestAnimationFrame(step); else res();
        };
        requestAnimationFrame(step);
      });

      const subject = `New project: ${data.types || "Enquiry"} from ${data.name}`;
      const body = `Hi ${S.name ? S.name.split(" ")[0] : ""},\n\n${data.message}\n\n— — —\nName: ${data.name}\nEmail: ${data.email}\nProject: ${data.types || "-"}\nBudget: ${data.budget || "-"}\n`;
      const mailto = () => { location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; };
      let msg = "Opening your email app…";
      if (S.formEndpoint) {
        try {
          const r = await fetch(S.formEndpoint, {
            method: "POST",
            headers: { Accept: "application/json", "Content-Type": "application/json" },
            body: JSON.stringify({ ...data, _subject: subject }),
          });
          if (!r.ok) throw new Error(r.status);
          msg = "Sent ✓ I'll get back to you soon";
          form.reset();
        } catch (er) { mailto(); }
      } else mailto();

      btn.classList.remove("is-busy");
      btn.classList.add("is-done");
      label.textContent = msg;
      pctEl.textContent = "Done";
      setTimeout(() => {
        btn.classList.remove("is-done");
        btn.style.setProperty("--p", 0);
        label.textContent = "Export & send";
        pctEl.textContent = "H.264 · 4K";
        busy = false;
      }, 4200);
    });
  }

  /* ==========================================================================
     Footer: spotlight fill on the giant name
     ======================================================================== */
  function footer() {
    const big = $("[data-footer-big]");
    if (!big || !fine) return;
    big.addEventListener("pointermove", (e) => {
      const r = big.getBoundingClientRect();
      big.style.setProperty("--fx", `${e.clientX - r.left}px`);
      big.style.setProperty("--fy", `${e.clientY - r.top}px`);
    });
    big.addEventListener("pointerleave", () => big.style.setProperty("--fx", "-50%"));
  }

  /* ==========================================================================
     Player / project modal
     ======================================================================== */
  const modal = $("[data-modal]"), mPlayer = $("[data-modal-player]"), mInfo = $("[data-modal-info]");
  let lastFocus = null;
  function openModal(it) {
    const yt = ytId(it.youtube), vm = vimeoId(it.vimeo);
    const vertical = !!it.vertical;
    modal.className = "modal" + (vertical ? " modal--vertical" : "");
    let player;
    if (yt) {
      player = `<iframe src="https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="${esc(it.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    } else if (vm) {
      player = `<iframe src="https://player.vimeo.com/video/${vm}?autoplay=1&title=0&byline=0&portrait=0" title="${esc(it.title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    } else if (it.video) {
      player = `<video src="${esc(it.video)}" controls autoplay playsinline></video>`;
    } else {
      const t = thumbFor(it, vertical);
      const art = t ? imgHTML(t) : vertical ? vposterHTML(it) : posterHTML(it);
      const note = it.reel ? "The new reel is in the edit. In the meantime, have a look at the work below." : "Video link coming soon";
      player = `${art}<div class="modal__soon"><i></i>${esc(note)}</div>`;
    }
    mPlayer.innerHTML = player;

    const rows = [
      ["Client", it.client], ["Role", it.role], ["Year", it.year], ["Length", it.duration],
      ["Platform", it.platform], ["Views", it.views],
    ].filter((r) => r[1]);
    const link = it.url
      ? { href: it.url, text: `Open on ${it.platform || "site"}` }
      : yt ? { href: `https://www.youtube.com/watch?v=${yt}`, text: "Watch on YouTube" } : null;
    mInfo.innerHTML = `
      ${it.category ? `<span class="tag tag--red" style="align-self:flex-start">${esc(it.category)}</span>` : ""}
      <h3 class="modal__title">${esc(it.title)}</h3>
      ${it.subtitle ? `<p class="modal__sub">${esc(it.subtitle)}</p>` : ""}
      ${rows.length ? `<dl class="modal__dl">${rows.map((r) => `<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join("")}</dl>` : ""}
      ${it.description ? `<p class="modal__desc">${esc(it.description)}</p>` : ""}
      ${it.reel ? `<p class="modal__desc">${esc(S.tagline || "")}</p>` : ""}
      ${it.tools && it.tools.length ? `<div class="modal__tools">${it.tools.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : ""}
      ${link ? `<a class="btn btn--ghost btn--sm" href="${esc(link.href)}" target="_blank" rel="noopener">${esc(link.text)} ${icon("out")}</a>` : ""}
      ${it.reel ? `<a class="btn btn--red btn--sm" href="#contact" data-modal-close>Start a project ${icon("arrow")}</a>` : ""}`;

    lastFocus = document.activeElement;
    cursorAPI.disable();
    modal.showModal();
    $("[data-modal-close]", modal).focus();
  }
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest("[data-modal-close]")) modal.close();
  });
  modal.addEventListener("close", () => {
    mPlayer.innerHTML = "";
    cursorAPI.enable();
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  });

  /* ==========================================================================
     Reveal on scroll
     ======================================================================== */
  function reveals() {
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    $$(".reveal").forEach((el) => io.observe(el));
  }

  /* ==========================================================================
     Boot
     ======================================================================== */
  const safe = (fn) => { try { fn(); } catch (e) { console.error(`[portfolio] ${fn.name} failed`, e); } };
  safe(bindings);
  [cursor, nav, hero, marquee, stats, reel, work, shorts, story, toolkit, grade, services, contact, footer, reveals].forEach(safe);
  intro(() => $(".hero").classList.add("is-ready"));
})();
