(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const P = PROFILE;

  const ICONS = {
    brain: '<path d="M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 003 3V4zM15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-3 3V4z"/>',
    text: '<path d="M4 6h16M4 12h10M4 18h16"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>',
    code: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
    layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
    network: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5l-6 5.5M12 11.5l6 5.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
    link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
    pin: '<path d="M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    git: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.5-.5-2.2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 00-1.300-3.200 4.300 4.300 0 00-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 00-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.300 4.300 0 00-.1 3.200A4.600 4.600 0 004 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2.200V21"/>',
  };
  const ico = (n) => `<svg viewBox="0 0 24 24">${ICONS[n]}</svg>`;

  /* ---------- static content ---------- */
  $("#tagline").textContent = P.tagline;
  $("#summary").textContent = P.summary;
  $("#hero-resume").href = P.resume;
  $("#nav-resume").href = P.resume;
  $("#photo").src = P.photo;
  $("#yr").textContent = new Date().getFullYear();

  $("#stats").innerHTML = P.stats
    .map((s) => `<div class="stat"><b data-to="${s.v}">0</b><span>${s.l}</span></div>`)
    .join("");
  $$("#stats b").forEach((b, i) => {
    const s = P.stats[i];
    b.dataset.suffix = s.s;
  });

  $("#edu").innerHTML = EDUCATION.map(
    (e) => `<div><span class="when">${e.period}</span><h4>${e.title}</h4><p>${e.place}${e.note ? " · " + e.note : ""}</p></div>`
  ).join("");

  $("#skillGrid").innerHTML = SKILLS.map(
    (s, i) => `<div class="skill reveal" style="--d:${i * 0.07}s">${ico(s.i)}<h3>${s.t}</h3><div class="tags">${s.items
      .map((x) => `<span>${x}</span>`)
      .join("")}</div></div>`
  ).join("");
  const mq = SKILLS.flatMap((s) => s.items).map((x) => `<span>${x}</span>`).join("");
  $("#marquee").innerHTML = mq + mq;

  const card = (list) => list.map(
    (p, i) => `<button class="proj reveal" style="--a:${p.accent};--d:${i * 0.09}s" data-id="${p.id}">
      <div class="top"><b>${p.tag}</b><em>${p.year}</em></div>
      <h3>${p.title}</h3><p>${p.blurb}</p>
      <div class="tags">${p.stack.map((x) => `<span>${x}</span>`).join("")}</div>
      <div class="readmore">${p.group === "case" ? "Read case study" : "View project"} <i>→</i></div></button>`
  ).join("");

  $("#caseGrid").innerHTML = card(PROJECTS.filter((p) => p.group === "case"));
  $("#projGrid").innerHTML = card(PROJECTS.filter((p) => p.group === "project"));

  const certById = Object.fromEntries(CERTS.map((c) => [c.id, c]));
  const certFor = (id) => ({ ...(certById[id] || {}), id });
  const extraCert = {
    police: { t: "Internship Certificate — Cyber Crime", o: "Tambaram City Police, Tamil Nadu Police" },
    mindfulai: { t: "Internship Completion — Data Analytics", o: "MindFulAI Technologies Pvt. Ltd." },
    velozity: { t: "Internship Completion — Web Development", o: "Velozity Global Solutions" },
  };
  $("#exp").innerHTML = EXPERIENCE.map(
    (e) => `<div class="reveal"><span class="when">${e.period}</span><h4>${e.role}</h4><div class="org">${e.org}</div>
      <ul>${e.pts.map((x) => `<li>${x}</li>`).join("")}</ul>
      <button class="link-btn" data-cert="${e.cert}">view certificate ↗</button></div>`
  ).join("");

  const cat = { ai: "AI & Data", intern: "Internship", event: "Event" };
  $("#certGrid").innerHTML = CERTS.map(
    (c) => `<button class="cert" data-cat="${c.cat}" data-cert="${c.id}">
      <div class="im"><img loading="lazy" src="assets/certs/${c.id}.jpg" alt="${c.t} certificate"></div>
      <div class="tx"><b>${c.t}</b><span>${c.o}</span><span>${c.d} · ${cat[c.cat]}</span>${c.badge ? '<span class="bd">✓ Credly verified badge</span>' : ""}</div></button>`
  ).join("");

  const rows = [
    ["mail", P.email, "mailto:" + P.email],
    ["phone", P.phone, "tel:" + P.phone.replace(/\s/g, "")],
    ["link", "LinkedIn", P.linkedin],
    P.github ? ["git", "GitHub", P.github] : null,
  ].filter(Boolean);
  $("#contactRow").innerHTML = rows
    .map((r) => `<a class="mag" href="${r[2]}" ${r[2].startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${ico(r[0])}${r[1]}</a>`)
    .join("");

  /* terminal "whoami" – typed on reveal */
  const who = $("#whoami");
  const whoLines = [["", "whoami"], ...P.whoami.map(([k, v]) => [k, v])];
  let whoDone = false;
  function typeWho() {
    if (whoDone) return;
    whoDone = true;
    who.innerHTML = "";
    let i = 0;
    (function next() {
      if (i >= whoLines.length) { who.insertAdjacentHTML("beforeend", '<div><span class="p">$</span> <span class="caret">▌</span></div>'); return; }
      const [k, v] = whoLines[i++];
      const div = document.createElement("div");
      who.appendChild(div);
      if (!k) {
        div.innerHTML = '<span class="p">$</span> ';
        typeInto(div, v, 55, () => setTimeout(next, 250));
      } else {
        div.innerHTML = `<span class="k">${k.padEnd(10, " ")}</span><span class="v"></span>`;
        typeInto($(".v", div), v, 14, () => setTimeout(next, 90));
      }
    })();
  }
  function typeInto(el, text, speed, done) {
    if (reduce) { el.append(text); done && done(); return; }
    let n = 0;
    const t = setInterval(() => {
      el.append(text[n++]);
      if (n >= text.length) { clearInterval(t); done && done(); }
    }, speed);
  }
  $$(".k", who);

  /* ---------- boot intro ---------- */
  const boot = $("#boot");
  const logLines = [
    "> initialising portfolio.sys …",
    "> loading modules: ml, nlp, analytics …  [ OK ]",
    "> verifying certificates (9) …  [ OK ]",
    "> training models … accuracy improving",
    "> access granted. welcome.",
  ];
  let bootEnded = false;
  function endBoot() {
    if (bootEnded) return;
    bootEnded = true;
    boot.classList.add("done");
    setTimeout(() => boot.remove(), 900);
    startHero();
  }
  function runBoot() {
    const log = $("#boot-log"), fill = $("#boot-fill");
    let i = 0;
    (function nextLine() {
      if (bootEnded) return;
      if (i >= logLines.length) { fill.style.width = "100%"; return setTimeout(endBoot, 450); }
      const line = logLines[i++];
      fill.style.width = (i / logLines.length) * 100 + "%";
      let n = 0;
      const t = setInterval(() => {
        if (bootEnded) return clearInterval(t);
        log.textContent += line[n++];
        if (n >= line.length) { clearInterval(t); log.textContent += "\n"; setTimeout(nextLine, 140); }
      }, 11);
    })();
  }
  $("#boot-skip").addEventListener("click", endBoot);
  if (reduce || sessionStorage.getItem("booted2")) { try { } catch (e) {} bootEnded = true; boot.remove(); setTimeout(startHero, 50); }
  else { try { sessionStorage.setItem("booted2", "1"); } catch (e) {} runBoot(); }

  /* ---------- hero animations ---------- */
  let heroStarted = false;
  function startHero() {
    if (heroStarted) return;
    heroStarted = true;
    $$(".hero .reveal").forEach((el, i) => { el.style.setProperty("--d", i * 0.12 + "s"); setTimeout(() => el.classList.add("in"), 40); });
    scramble($("#name"), P.name);
    setTimeout(() => { const n = $("#name"); n.classList.add("go"); setTimeout(() => n.classList.remove("go"), 600); }, 1400);
    typeRoles();
    $$("#stats b").forEach(count);
  }
  function scramble(el, final) {
    if (reduce) return;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ01#$%&@";
    let frame = 0;
    const total = 32;
    const t = setInterval(() => {
      el.textContent = final.split("").map((c, i) => (c === " " ? " " : i < (frame / total) * final.length ? c : chars[Math.floor(Math.random() * chars.length)])).join("");
      if (++frame > total) { clearInterval(t); el.textContent = final; }
    }, 40);
  }
  function typeRoles() {
    const el = $("#typed");
    let r = 0, c = 0, del = false;
    if (reduce) { el.textContent = P.roles[0]; return; }
    (function tick() {
      const w = P.roles[r];
      el.textContent = w.slice(0, c);
      if (!del && c === w.length) { del = true; return setTimeout(tick, 1500); }
      if (del && c === 0) { del = false; r = (r + 1) % P.roles.length; }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 28 : 65);
    })();
  }
  function count(el) {
    const to = +el.dataset.to, suf = el.dataset.suffix || "";
    if (reduce) { el.innerHTML = to + "<em>" + suf + "</em>"; return; }
    const t0 = performance.now(), dur = 1400;
    (function f(t) {
      const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.innerHTML = Math.round(to * e) + (suf ? "<em>" + suf + "</em>" : "");
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
        if (e.target.classList.contains("term")) typeWho();
      }
    }),
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  $$(".reveal").forEach((el) => { if (!el.closest(".hero")) io.observe(el); });

  /* ---------- nav ---------- */
  const nav = $("#nav"), bar = $("#progress");
  const secs = $$("main section[id]");
  const links = $$("#links a");
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (y / h) * 100 + "%";
    nav.classList.toggle("stuck", y > 30);
    let cur = "";
    secs.forEach((s) => { if (s.offsetTop - 160 <= y) cur = s.id; });
    links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const burger = $("#burger"), menu = $("#links");
  burger.addEventListener("click", () => {
    const o = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
  });
  links.forEach((a) => a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

  /* ---------- cursor, tilt, spotlight, magnetic ---------- */
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  if (fine && !reduce) {
    const ring = $("#cursor"), dot = $("#cursor-dot");
    let x = 0, y = 0, rx = 0, ry = 0;
    addEventListener("mousemove", (e) => {
      x = e.clientX; y = e.clientY;
      document.body.classList.add("has-cursor");
      dot.style.transform = `translate(${x}px,${y}px)`;
    });
    (function loop() { rx += (x - rx) * 0.18; ry += (y - ry) * 0.18; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
    document.addEventListener("mouseover", (e) => document.body.classList.toggle("hovering", !!e.target.closest("a,button,.cert,.proj")));

    $$(".tilt").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${px * 12}deg) rotateX(${-py * 12}deg)`;
      });
      el.addEventListener("mouseleave", () => (el.style.transform = ""));
    });
    $$(".mag").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      });
      el.addEventListener("mouseleave", () => (el.style.transform = ""));
    });
  }
  $$(".skill,.proj").forEach((el) =>
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - r.left + "px");
      el.style.setProperty("--my", e.clientY - r.top + "px");
    })
  );

  /* ---------- certificate filter ---------- */
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#filters button").forEach((x) => x.classList.toggle("on", x === b));
    let n = 0;
    $$("#certGrid .cert").forEach((c) => {
      const show = b.dataset.f === "all" || c.dataset.cat === b.dataset.f;
      c.style.display = show ? "" : "none";
      if (show) { c.style.animation = "none"; void c.offsetWidth; c.style.animation = ""; c.style.animationDelay = n++ * 0.05 + "s"; }
    });
  });

  /* ---------- modals ---------- */
  const modal = $("#modal"), lb = $("#lightbox");
  function openM(m) { m.hidden = false; document.body.classList.add("lock"); requestAnimationFrame(() => m.classList.add("open")); }
  function closeM(m) { m.classList.remove("open"); document.body.classList.remove("lock"); setTimeout(() => (m.hidden = true), 300); }
  [modal, lb].forEach((m) => m.addEventListener("click", (e) => { if (e.target === m || e.target.closest(".x")) closeM(m); }));
  addEventListener("keydown", (e) => { if (e.key === "Escape") [modal, lb].forEach((m) => !m.hidden && closeM(m)); });

  function openCert(id) {
    const c = certById[id] ? certById[id] : { id, ...extraCert[id] };
    $("#lbImg").src = `assets/certs/${id}.jpg`;
    $("#lbImg").alt = c.t;
    $("#lbTitle").textContent = c.t;
    $("#lbOrg").textContent = [c.o, c.d].filter(Boolean).join(" · ");
    const bd = $("#lbBadge");
    bd.hidden = !c.badge;
    if (c.badge) bd.href = c.badge;
    if (!modal.hidden) closeM(modal);
    openM(lb);
  }
  document.addEventListener("click", (e) => {
    const c = e.target.closest("[data-cert]");
    if (c) return openCert(c.dataset.cert);
    const p = e.target.closest(".proj");
    if (p) openCase(PROJECTS.find((x) => x.id === p.dataset.id));
  });

  function openCase(p) {
    const meta = [p.paperTitle && `<div>Paper: <b>${p.paperTitle}</b></div>`, p.venue && `<div>Venue: <b>${p.venue}</b></div>`,
      `<div>Stack: <b>${p.stack.join(" · ")}</b></div>`].filter(Boolean).join("");
    $("#modalBody").innerHTML = `<div class="cs" style="--a:${p.accent}">
      <div class="cs-head"><span class="mono">${p.tag} · ${p.year}</span><h3>${p.title}</h3><div class="cs-meta mono">${meta}</div></div>
      <div class="cs-body">
        <div><h5>01 · The problem</h5><p>${p.problem}</p></div>
        <div><h5>02 · My role</h5><p>${p.role}</p></div>
        <div><h5>03 · How I approached it</h5><div class="flow">${p.approach
          .map(([t, d], i) => `<div class="step" style="--i:${i}"><b><i>${String(i + 1).padStart(2, "0")}</i>${t}</b><p>${d}</p></div>`).join("")}</div></div>
        <div><h5>04 · Outcome</h5><ul>${p.outcome.map((o) => `<li>${o}</li>`).join("")}</ul></div>
        <div><h5>05 · What I learned</h5><p class="quote">${p.learned}</p></div>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          ${p.cert ? `<button class="btn btn-sm" data-cert="${p.cert}">View certificate</button>` : ""}
          ${p.link ? `<a class="btn btn-sm" href="${p.link}" target="_blank" rel="noopener">Open link ↗</a>` : ""}
          <a class="btn btn-sm ghost" href="#contact" onclick="document.querySelector('#modal .x').click()">Discuss this project</a>
        </div>
      </div></div>`;
    $(".modal-card", modal).scrollTop = 0;
    openM(modal);
  }

  /* ---------- background: network of nodes ---------- */
  const cv = $("#bg"), ctx = cv.getContext("2d");
  let W, H, pts = [];
  const mouse = { x: -999, y: -999 };
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr;
    cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px";
    const n = Math.min(90, Math.floor((innerWidth * innerHeight) / 17000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35 * dpr, vy: (Math.random() - 0.5) * 0.35 * dpr }));
  }
  addEventListener("resize", resize); resize();
  addEventListener("mousemove", (e) => { const d = Math.min(devicePixelRatio || 1, 2); mouse.x = e.clientX * d; mouse.y = e.clientY * d; });
  function draw() {
    ctx.clearRect(0, 0, W, H);
    const d = Math.min(devicePixelRatio || 1, 2), L = 140 * d;
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.fillStyle = "rgba(192,132,252,.55)";
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.6 * d, 0, 7); ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], dx = a.x - b.x, dy = a.y - b.y, dist = Math.hypot(dx, dy);
        if (dist < L) { ctx.strokeStyle = `rgba(244,114,182,${0.16 * (1 - dist / L)})`; ctx.lineWidth = d; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      const m = pts[i], md = Math.hypot(m.x - mouse.x, m.y - mouse.y);
      if (md < L * 1.4) { ctx.strokeStyle = `rgba(192,132,252,${0.4 * (1 - md / (L * 1.4))})`; ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
    }
    requestAnimationFrame(draw);
  }
  if (reduce) { draw(); } else draw();
})();
