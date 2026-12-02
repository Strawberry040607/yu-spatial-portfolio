/* ==========================================================================
   环艺横向册页作品集动态交互引擎（v1.0.5）
   含：弹性滑动导航胶囊 + 3D纸页翻阅显现 + 指标数字缓动 + 卡片3D微倾高光 +
       右侧页码导轨 + 一键「电子画册翻页模式」 + 2.8×高清缩放灯箱
   ========================================================================== */
(function () {
  "use strict";

  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) return;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.title = cfg.siteTitle || document.title;
  $("#reader-title").textContent = cfg.readerTitle || cfg.siteTitle;

  if (cfg.resumeAccent) {
    document.documentElement.style.setProperty("--resume-accent", cfg.resumeAccent);
    document.documentElement.style.setProperty("--active-accent", cfg.resumeAccent);
  }
  if (cfg.resumeAccentSoft) {
    document.documentElement.style.setProperty("--resume-accent-soft", cfg.resumeAccentSoft);
  }

  /* ------------------------------------------------------------------------
     1. 顶部目录导航 + 弹性横向滑动胶囊指示器
     ------------------------------------------------------------------------ */
  const navEntries = [{ id: "resume-sheet", label: "个人简历" }].concat(
    cfg.projects.map((p) => ({ id: `project-${p.id}`, label: p.navLabel }))
  );

  const navEl = $("#reader-nav");
  const navSlider = $("#nav-slider");

  navEntries.forEach((n, idx) => {
    const a = document.createElement("a");
    a.className = `nav-item${idx === 0 ? " is-active" : ""}`;
    a.href = `#${n.id}`;
    a.dataset.navTarget = n.id;
    a.textContent = n.label;
    navEl.appendChild(a);
  });

  const navItems = $$(".nav-item", navEl);

  function moveNavSlider(targetEl) {
    if (!navSlider || !targetEl) return;
    navSlider.style.width = `${targetEl.offsetWidth}px`;
    navSlider.style.transform = `translateX(${targetEl.offsetLeft}px)`;
  }

  function setActiveNav(id) {
    let activeEl = null;
    navItems.forEach((a) => {
      const match = a.dataset.navTarget === id;
      a.classList.toggle("is-active", match);
      if (match) activeEl = a;
    });
    if (activeEl) moveNavSlider(activeEl);
  }

  /* ------------------------------------------------------------------------
     2. Sheet 00：双栏中轴线个人简历（开场级联编排）
     ------------------------------------------------------------------------ */
  const r = cfg.resume;
  const eduHtml = Array.isArray(r.educationList)
    ? `<ul class="cv-edu-list">${r.educationList
        .map((e) => `<li><strong>${e.school}</strong> · ${e.major}<br/><span>${e.meta}</span></li>`)
        .join("")}</ul>`
    : `<p class="cv-para">${r.education || ""}</p>`;

  const awardsHtml = Array.isArray(r.awardsList)
    ? `<ul class="cv-awards-list">${r.awardsList.map((a) => `<li>${a}</li>`).join("")}</ul>`
    : `<p class="cv-para">${r.awards || ""}</p>`;

  const workHtml = (r.workExperiences || [])
    .map(
      (ex, i) => `
      <div class="exp-item" style="--ci:${i}">
        <div class="exp-head">
          <h3 class="exp-title">${ex.title}</h3>
          <span class="exp-meta">${ex.period}</span>
        </div>
        <p class="exp-desc">${ex.desc}</p>
      </div>
    `
    )
    .join("");

  const researchHtml = (r.projectExperiences || [])
    .map(
      (ex, i) => `
      <div class="exp-item" style="--ci:${i + 2}">
        <div class="exp-head">
          <h3 class="exp-title">${ex.title}</h3>
          <span class="exp-meta">${ex.period}</span>
        </div>
        <p class="exp-desc">${ex.desc}</p>
      </div>
    `
    )
    .join("");

  $("#resume-sheet").innerHTML = `
    <div class="resume-grid">
      <div class="resume-col-left">
        <div class="resume-top-row">
          <div>
            <h1 class="resume-heading"><span class="resume-dot"></span>${r.heading}</h1>
            <div class="resume-photo">
              <img src="${r.photo}" alt="${r.heading}" />
            </div>
            <p class="resume-photo-cap">${r.photoCaption}</p>
          </div>
          <div>
            <h2 class="cv-sec-title">个人信息</h2>
            <ul class="info-kv-list">
              ${r.basicInfo.map((i) => `<li><span class="k">${i.k}</span><span class="v">${i.v}</span></li>`).join("")}
            </ul>

            <h2 class="cv-sec-title" style="margin-top:14px">教育背景</h2>
            ${eduHtml}
          </div>
        </div>

        <div class="resume-sub-grid">
          <div>
            <h2 class="cv-sec-title">荣誉奖项</h2>
            ${awardsHtml}
          </div>
          <div>
            <h2 class="cv-sec-title">相关技能</h2>
            <div class="cv-skills-tags">
              ${r.skills.map((s, idx) => `<span class="cv-tag" style="--ci:${idx}">${s}</span>`).join("")}
            </div>
            <h2 class="cv-sec-title" style="margin-top:14px">自我评价</h2>
            <p class="cv-para">${r.selfEvaluation || ""}</p>
          </div>
        </div>
      </div>

      <div class="resume-col-right">
        <div>
          <h2 class="cv-sec-title">工作经历</h2>
          <div class="exp-list">${workHtml}</div>
        </div>

        <div>
          <h2 class="cv-sec-title">科研与项目经历</h2>
          <div class="exp-list">${researchHtml}</div>
        </div>

        <div class="toc-strip">
          <h2 class="cv-sec-title">本卷作品目录（点击直达 · 支持「翻页模式」与 2.8× 高清缩放）</h2>
          <div class="toc-chips">
            ${cfg.projects
              .map((p) => `<a class="toc-chip" href="#project-${p.id}" data-jump-project="project-${p.id}">${p.navLabel} · ${p.categoryTag}</a>`)
              .join("")}
          </div>
        </div>
      </div>
    </div>
  `;

  /* ------------------------------------------------------------------------
     3. 渲染各项目横向册页
     ------------------------------------------------------------------------ */
  const galleryRegistry = {};

  function registerProjectImages(p) {
    const all = [];
    (p.spread1?.rightVisuals || []).forEach((v) => all.push(v));
    if (p.spread2?.mainDiagram) all.push(p.spread2.mainDiagram);
    if (p.spread2?.subDiagram) all.push(p.spread2.subDiagram);
    (p.spread3?.renders || []).forEach((v) => all.push(v));
    (p.spread3?.boards || []).forEach((v) => all.push(v));
    galleryRegistry[p.id] = all;
    return all;
  }

  function renderFigure(pid, item, mode = "photo") {
    const list = galleryRegistry[pid];
    const idx = list.findIndex((x) => x.src === item.src && x.title === item.title);
    const btnClass =
      mode === "board"
        ? "figure-btn figure-btn-board"
        : mode === "diagram"
        ? "figure-btn figure-btn-diagram"
        : "figure-btn figure-btn-photo";

    return `
      <figure class="figure-card stagger-item" style="--d:${Math.min(idx % 4, 3) * 90}ms">
        <button type="button" class="${btnClass}" data-lb-pid="${pid}" data-lb-idx="${idx >= 0 ? idx : 0}" aria-label="放大查看 ${item.title}">
          <img src="${item.src}" alt="${item.title}" loading="lazy" />
          <span class="figure-zoom-badge" aria-hidden="true">放大细看 ↗</span>
        </button>
        <figcaption class="figure-cap">
          <strong>${item.title}</strong>
          <span>${item.caption}</span>
        </figcaption>
      </figure>
    `;
  }

  const projectsRoot = $("#projects-root");
  projectsRoot.innerHTML = cfg.projects
    .map((p) => {
      registerProjectImages(p);
      const styleVars = `--p-accent:${p.accent};--p-accent-soft:${p.accentSoft};--p-accent-border:${p.accentBorder};`;
      let pageNo = 1;

      const spread1Html = `
        <article class="spread-sheet project-spread" style="${styleVars}" data-parent-nav="project-${p.id}" data-accent="${p.accent}" data-sheet-label="${p.navLabel} · 第 ${pageNo} 页">
          <div class="spread-body">
            <header class="spread-header">
              <div class="spread-title-group">
                <h2 class="spread-main-title"><span class="quote">${p.quoteTitle}</span> —— ${p.mainTitle}</h2>
                <p class="spread-en-sub">${p.enTitle || p.en || ""}</p>
              </div>
              <span class="spread-badge">${p.categoryTag}</span>
            </header>

            <div class="spread-1-layout">
              <div class="text-stack">
                <p class="summary-lead stagger-item" style="--d:40ms">${p.summary}</p>
                <div class="metrics-grid">
                  ${p.metrics
                    .map(
                      (m, mi) => `
                    <div class="metric-cell stagger-item" style="--d:${80 + mi * 95}ms">
                      <span class="ml">${m.label}</span>
                      <span class="mv" data-countup="${m.value}">${m.value}</span>
                    </div>
                  `
                    )
                    .join("")}
                </div>
                ${p.spread1.leftBlocks
                  .map(
                    (b, bi) => `
                  <div class="detail-block stagger-item" style="--d:${260 + bi * 90}ms">
                    <h3 class="sec-label">${b.title} <span>${b.en}</span></h3>
                    <p>${b.text}</p>
                  </div>
                `
                  )
                  .join("")}
              </div>

              <div class="visual-stack">
                ${p.spread1.rightVisuals.map((v) => renderFigure(p.id, v, v.type || "diagram")).join("")}
              </div>
            </div>
          </div>
          <aside class="spread-spine" aria-hidden="true">
            <span class="spine-num">${pageNo++}</span>
            <span class="spine-text">${p.spineTitle}</span>
          </aside>
        </article>
      `;

      const spread2Html = p.spread2
        ? `
        <article class="spread-sheet project-spread" style="${styleVars}" data-parent-nav="project-${p.id}" data-accent="${p.accent}" data-sheet-label="${p.navLabel} · 第 ${pageNo} 页">
          <div class="spread-body">
            <header class="spread-header">
              <div class="spread-title-group">
                <h2 class="spread-main-title"><span class="quote">${p.quoteTitle}</span> · ${p.spread2.title}</h2>
                <p class="spread-en-sub">${p.spread2.en}</p>
              </div>
              <span class="spread-badge">总体规划与设计解析</span>
            </header>

            <div class="spread-2-layout">
              <div class="text-stack">
                <div class="stagger-item" style="--d:60ms">
                  <h3 class="sec-label">${p.spread2.nodesTitle} <span>SPATIAL NODES</span></h3>
                  <ul class="nodes-grid">
                    ${p.spread2.nodes
                      .map((name, idx) => `<li><span class="node-idx">${idx + 1}</span><span>${name}</span></li>`)
                      .join("")}
                  </ul>
                </div>
                ${p.spread2.strategyBlocks
                  .map(
                    (b, bi) => `
                  <div class="detail-block stagger-item" style="--d:${160 + bi * 90}ms">
                    <h3 class="sec-label">${b.title} <span>${b.en}</span></h3>
                    <p>${b.text}</p>
                  </div>
                `
                  )
                  .join("")}
              </div>

              <div class="visual-stack">
                ${renderFigure(p.id, p.spread2.mainDiagram, "diagram")}
                ${p.spread2.subDiagram ? renderFigure(p.id, p.spread2.subDiagram, "diagram") : ""}
              </div>
            </div>
          </div>
          <aside class="spread-spine" aria-hidden="true">
            <span class="spine-num">${pageNo++}</span>
            <span class="spine-text">${p.spineTitle}</span>
          </aside>
        </article>
      `
        : "";

      const bCount = p.spread3.boards.length;
      const boardsClass = bCount === 1 ? "boards-row is-single" : bCount >= 3 ? "boards-row is-three" : "boards-row";

      const spread3Html = `
        <article class="spread-sheet project-spread" style="${styleVars}" data-parent-nav="project-${p.id}" data-accent="${p.accent}" data-sheet-label="${p.navLabel} · 第 ${pageNo} 页">
          <div class="spread-body">
            <header class="spread-header">
              <div class="spread-title-group">
                <h2 class="spread-main-title"><span class="quote">${p.quoteTitle}</span> · ${p.spread3.title}</h2>
                <p class="spread-en-sub">${p.spread3.en}</p>
              </div>
              <span class="spread-badge">效果图与高清展板</span>
            </header>

            <div>
              <h3 class="sec-label">核心空间效果图 <span>RENDERINGS · 点击放大</span></h3>
              <div class="renders-grid">
                ${p.spread3.renders.map((v) => renderFigure(p.id, v, "photo")).join("")}
              </div>
            </div>

            <div class="boards-strip">
              <h3 class="sec-label">原始完整高清展板 <span>EXHIBITION BOARDS · 支持 2.8× 缩放细看</span></h3>
              <div class="${boardsClass}">
                ${p.spread3.boards.map((v) => renderFigure(p.id, v, "board")).join("")}
              </div>
            </div>
          </div>
          <aside class="spread-spine" aria-hidden="true">
            <span class="spine-num">${pageNo++}</span>
            <span class="spine-text">${p.spineTitle}</span>
          </aside>
        </article>
      `;

      return `<section class="project-group" id="project-${p.id}" data-nav="project-${p.id}">
        ${spread1Html}
        ${spread2Html}
        ${spread3Html}
      </section>`;
    })
    .join("");

  $("#footer-copy").textContent = cfg.footerCopy;

  /* ------------------------------------------------------------------------
     4. 卡片 3D 微倾与高光跟随（鼠标悬停立刻有高级手感）
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion) {
    $$(".figure-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 5.2;
        const ry = (px - 0.5) * 5.2;
        card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. 滚动进度条、章节主题色切换、右侧页码导轨、3D 纸页翻阅显现与数字缓动
     ------------------------------------------------------------------------ */
  const readerBar = $(".reader-bar");
  const progressBar = $("#reading-progress-bar");
  const backTopPill = $("#back-top-pill");
  const backTopLabel = $("#back-top-label");
  const sheetRail = $("#sheet-rail");
  const navSections = $$("[data-nav]");
  const allSheets = $$(".spread-sheet");

  const sectionMeta = {
    "resume-sheet": { label: "个人简历", accent: cfg.resumeAccent || "#9f3d2e" }
  };
  cfg.projects.forEach((p) => {
    sectionMeta[`project-${p.id}`] = { label: p.navLabel, accent: p.accent };
  });

  // 构建右侧圆点索引导轨
  allSheets.forEach((sheet, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `rail-dot${idx === 0 ? " is-current" : ""}`;
    dot.dataset.tip = sheet.dataset.sheetLabel || `第 ${idx + 1} 页`;
    dot.setAttribute("aria-label", `跳转到 ${dot.dataset.tip}`);
    dot.addEventListener("click", () => {
      sheet.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    });
    sheetRail.appendChild(dot);
  });
  const railDots = $$(".rail-dot", sheetRail);

  function animateMetricValue(el) {
    if (prefersReducedMotion || el.dataset.counted) return;
    const raw = el.dataset.countup || el.textContent;
    const match = raw.match(/^([\d,]+(?:\.\d+)?)(.*)$/);
    if (!match) return;
    const numStr = match[1];
    const suffix = match[2];
    const target = parseFloat(numStr.replace(/,/g, ""));
    if (!Number.isFinite(target) || target < 2 || suffix.startsWith(":")) return;

    el.dataset.counted = "1";
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
    const hasComma = numStr.includes(",");
    const duration = 1100;
    const startTime = performance.now();

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;
      let formatted = current.toFixed(decimals);
      if (hasComma) {
        const parts = formatted.split(".");
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        formatted = parts.join(".");
      }
      el.textContent = `${formatted}${suffix}`;
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = raw;
      }
    }
    requestAnimationFrame(step);
  }

  let isFlipMode = false;
  let flipIndex = 0;

  function updateScrollChoreography() {
    if (isFlipMode) return;
    const scrollY = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));

    if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;
    if (readerBar) readerBar.classList.toggle("is-scrolled", scrollY > 12);

    let activeId = navSections[0]?.dataset.nav;
    for (const sec of navSections) {
      if (sec.getBoundingClientRect().top <= 160) {
        activeId = sec.dataset.nav;
      }
    }
    if (activeId) {
      setActiveNav(activeId);
      const meta = sectionMeta[activeId];
      if (meta) {
        document.documentElement.style.setProperty("--active-accent", meta.accent);
        if (backTopLabel) {
          backTopLabel.textContent = activeId === "resume-sheet" ? "返回顶部" : `${meta.label} · 回顶`;
        }
      }
    }

    // 同步右侧圆点导轨
    let currentSheetIdx = 0;
    allSheets.forEach((sh, i) => {
      if (sh.getBoundingClientRect().top <= window.innerHeight * 0.42) currentSheetIdx = i;
    });
    railDots.forEach((d, i) => d.classList.toggle("is-current", i === currentSheetIdx));

    if (backTopPill) backTopPill.classList.toggle("is-visible", scrollY > 360);
  }

  window.addEventListener("scroll", updateScrollChoreography, { passive: true });
  window.addEventListener("resize", () => {
    const active = $(".nav-item.is-active", navEl);
    if (active) moveNavSlider(active);
  });

  if (backTopPill) {
    backTopPill.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  // 纸页翻阅显现观察器（threshold 0.16 让用户肉眼清晰看见纸页 3D 展平与书脊滑出）
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    allSheets.forEach((sheet, idx) => {
      if (idx === 0) {
        sheet.classList.add("is-revealed");
      } else {
        sheet.classList.add("reveal-pending");
      }
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const sheet = entry.target;
          sheet.classList.remove("reveal-pending");
          sheet.classList.add("is-revealed");
          $$("[data-countup]", sheet).forEach(animateMetricValue);
          revealObserver.unobserve(sheet);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -60px 0px" }
    );

    allSheets.forEach((sheet, idx) => {
      if (idx > 0) revealObserver.observe(sheet);
    });
  } else {
    allSheets.forEach((sheet) => sheet.classList.add("is-revealed"));
  }

  // 首次加载定位滑动胶囊
  requestAnimationFrame(() => {
    updateScrollChoreography();
    const initialActive = $(".nav-item.is-active", navEl);
    if (initialActive) moveNavSlider(initialActive);
  });

  /* ------------------------------------------------------------------------
     6. 一键切换「电子画册翻页模式」
     ------------------------------------------------------------------------ */
  const btnToggleMode = $("#btn-toggle-mode");
  const modeBtnText = $("#mode-btn-text");
  const flipControls = $("#flip-controls");
  const flipPrev = $("#flip-prev");
  const flipNext = $("#flip-next");
  const flipPageNum = $("#flip-page-num");
  const flipPageName = $("#flip-page-name");

  function showFlipSheet(targetIndex, dir = "next") {
    const total = allSheets.length;
    flipIndex = Math.max(0, Math.min(total - 1, targetIndex));

    allSheets.forEach((sh, i) => {
      sh.classList.remove("is-flip-current", "flip-enter-next", "flip-enter-prev", "reveal-pending");
      if (i === flipIndex) {
        sh.classList.add("is-revealed", "is-flip-current", dir === "prev" ? "flip-enter-prev" : "flip-enter-next");
        $$("[data-countup]", sh).forEach((el) => {
          delete el.dataset.counted;
          animateMetricValue(el);
        });
      }
    });

    const cur = allSheets[flipIndex];
    const parentNav = cur.dataset.parentNav || cur.dataset.nav || "resume-sheet";
    const accent = cur.dataset.accent || cfg.resumeAccent || "#9f3d2e";
    document.documentElement.style.setProperty("--active-accent", accent);
    setActiveNav(parentNav);

    const pct = ((flipIndex + 1) / total) * 100;
    if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;

    flipPageNum.textContent = `${String(flipIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    flipPageName.textContent = cur.dataset.sheetLabel || "";
    flipPrev.disabled = flipIndex === 0;
    flipNext.disabled = flipIndex === total - 1;

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setFlipMode(enable, startSheetIdx = 0) {
    isFlipMode = enable;
    document.body.classList.toggle("flip-mode", enable);
    btnToggleMode.classList.toggle("is-flip-active", enable);
    modeBtnText.textContent = enable ? "长卷模式" : "翻页模式";
    flipControls.setAttribute("aria-hidden", enable ? "false" : "true");

    if (enable) {
      showFlipSheet(startSheetIdx, "next");
      showToast("已切换至「电子画册翻页模式」· 支持键盘 ← / → 翻页");
    } else {
      allSheets.forEach((sh) => {
        sh.classList.remove("is-flip-current", "flip-enter-next", "flip-enter-prev");
        sh.classList.add("is-revealed");
      });
      updateScrollChoreography();
      showToast("已切换回「长卷滚动模式」");
    }
  }

  btnToggleMode.addEventListener("click", () => {
    if (!isFlipMode) {
      let curIdx = 0;
      allSheets.forEach((sh, i) => {
        if (sh.getBoundingClientRect().top <= window.innerHeight * 0.45) curIdx = i;
      });
      setFlipMode(true, curIdx);
    } else {
      setFlipMode(false);
    }
  });

  flipPrev.addEventListener("click", () => showFlipSheet(flipIndex - 1, "prev"));
  flipNext.addEventListener("click", () => showFlipSheet(flipIndex + 1, "next"));

  // 顶部导航 & 简历目录跳转：兼容长卷与翻页两种模式
  function jumpToSection(navId, event) {
    if (isFlipMode) {
      event.preventDefault();
      const idx = allSheets.findIndex((sh) => (sh.dataset.parentNav || sh.dataset.nav) === navId);
      if (idx >= 0) showFlipSheet(idx, idx >= flipIndex ? "next" : "prev");
    } else {
      setActiveNav(navId);
    }
  }

  navItems.forEach((a) => {
    a.addEventListener("click", (e) => jumpToSection(a.dataset.navTarget, e));
  });

  $$("[data-jump-project]").forEach((a) => {
    a.addEventListener("click", (e) => jumpToSection(a.dataset.jumpProject, e));
  });

  /* ------------------------------------------------------------------------
     7. 顶部操作：复制邮箱 & 导出 PDF
     ------------------------------------------------------------------------ */
  $("#btn-copy-email-top").addEventListener("click", async () => {
    const email = cfg.resume.email;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`已复制邮箱：${email}`);
    } catch {
      showToast(`请手动复制：${email}`);
    }
  });

  $("#btn-export-pdf").addEventListener("click", () => window.print());

  /* ------------------------------------------------------------------------
     8. 2.8× 高清缩放看图灯箱
     ------------------------------------------------------------------------ */
  const lightbox = $("#lightbox");
  const lbImg = $("#lb-img");
  const lbCanvas = $("#lb-canvas");
  const lbTitle = $("#lb-title");
  const lbCaption = $("#lb-caption");
  const lbCounter = $("#lb-counter");
  const lbZoomReset = $("#lb-zoom-reset");
  const lbThumbs = $("#lb-thumbs");

  let lbList = [];
  let lbIdx = 0;
  let lbScale = 1;
  let lbTx = 0;
  let lbTy = 0;
  let lbDragging = false;
  let lbMoved = false;
  let lbStartX = 0;
  let lbStartY = 0;

  function applyLbTransform() {
    lbImg.style.transform = `translate3d(${lbTx}px, ${lbTy}px, 0) scale(${lbScale})`;
    lbZoomReset.textContent = `${Math.round(lbScale * 100)}%`;
    lbCanvas.classList.toggle("is-zoomed", lbScale > 1.01);
  }

  function resetLbZoom() {
    lbScale = 1;
    lbTx = 0;
    lbTy = 0;
    applyLbTransform();
  }

  function renderLightboxItem() {
    const item = lbList[lbIdx];
    if (!item) return;
    resetLbZoom();
    lbImg.classList.remove("is-switching");
    void lbImg.offsetWidth;
    lbImg.src = item.src;
    lbImg.classList.add("is-switching");
    lbImg.alt = item.title || "";
    lbTitle.textContent = item.title || "";
    lbCaption.textContent = item.caption || "";
    lbCounter.textContent = `${lbIdx + 1} / ${lbList.length}`;

    lbThumbs.innerHTML = lbList
      .map(
        (it, i) => `
      <button type="button" class="lb-thumb${i === lbIdx ? " is-active" : ""}" data-lbi="${i}" aria-label="第 ${i + 1} 张">
        <img src="${it.src}" alt="" />
      </button>
    `
      )
      .join("");

    $$(".lb-thumb", lbThumbs).forEach((btn) => {
      btn.addEventListener("click", () => {
        lbIdx = Number(btn.dataset.lbi);
        renderLightboxItem();
      });
    });

    const showNav = lbList.length > 1;
    $("#lb-prev").style.display = showNav ? "inline-flex" : "none";
    $("#lb-next").style.display = showNav ? "inline-flex" : "none";
    lbThumbs.style.display = showNav ? "flex" : "none";
  }

  function openLightbox(items, startIdx = 0) {
    lbList = items;
    lbIdx = startIdx;
    renderLightboxItem();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function stepZoom(delta) {
    lbScale = Math.min(2.8, Math.max(1, Number((lbScale + delta).toFixed(2))));
    if (lbScale === 1) {
      lbTx = 0;
      lbTy = 0;
    }
    applyLbTransform();
  }

  $$("[data-lb-pid]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const list = galleryRegistry[btn.dataset.lbPid];
      const idx = Number(btn.dataset.lbIdx) || 0;
      if (list) openLightbox(list, idx);
    });
  });

  $("#lb-close").addEventListener("click", closeLightbox);
  $("#lb-backdrop").addEventListener("click", closeLightbox);
  $("#lb-prev").addEventListener("click", () => {
    lbIdx = (lbIdx - 1 + lbList.length) % lbList.length;
    renderLightboxItem();
  });
  $("#lb-next").addEventListener("click", () => {
    lbIdx = (lbIdx + 1) % lbList.length;
    renderLightboxItem();
  });
  $("#lb-zoom-in").addEventListener("click", () => stepZoom(0.45));
  $("#lb-zoom-out").addEventListener("click", () => stepZoom(-0.45));
  $("#lb-zoom-reset").addEventListener("click", resetLbZoom);

  $("#lb-viewport").addEventListener(
    "wheel",
    (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      e.preventDefault();
      stepZoom(e.deltaY < 0 ? 0.25 : -0.25);
    },
    { passive: false }
  );

  lbCanvas.addEventListener("pointerdown", (e) => {
    if (lbScale <= 1.01) return;
    lbDragging = true;
    lbMoved = false;
    lbStartX = e.clientX - lbTx;
    lbStartY = e.clientY - lbTy;
    lbCanvas.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!lbDragging) return;
    lbMoved = true;
    lbTx = e.clientX - lbStartX;
    lbTy = e.clientY - lbStartY;
    applyLbTransform();
  });

  window.addEventListener("pointerup", () => {
    lbDragging = false;
    lbCanvas.classList.remove("is-dragging");
  });

  lbImg.addEventListener("click", () => {
    if (lbMoved) {
      lbMoved = false;
      return;
    }
    if (lbScale > 1.05) {
      resetLbZoom();
    } else {
      lbScale = 2.05;
      applyLbTransform();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("is-open")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft" && lbList.length > 1) {
        lbIdx = (lbIdx - 1 + lbList.length) % lbList.length;
        renderLightboxItem();
      }
      if (e.key === "ArrowRight" && lbList.length > 1) {
        lbIdx = (lbIdx + 1) % lbList.length;
        renderLightboxItem();
      }
      if (e.key === "+" || e.key === "=") stepZoom(0.4);
      if (e.key === "-") stepZoom(-0.4);
      return;
    }

    if (isFlipMode) {
      if (e.key === "ArrowRight" || e.key === "PageDown") showFlipSheet(flipIndex + 1, "next");
      if (e.key === "ArrowLeft" || e.key === "PageUp") showFlipSheet(flipIndex - 1, "prev");
    }
  });

  /* Toast */
  const toastEl = $("#toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 2600);
  }
})();
