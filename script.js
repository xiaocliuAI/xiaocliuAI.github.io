const translations = {
  zh: {
    title: "Chunyan Liu",
    header: {
      role: "Microsoft Edge",
      resume: "简历",
    },
    nav: {
      intro: "简介",
      experience: "履历",
      projects: "作品",
      contact: "联系",
    },
    intro: {
      winTitle: "简介",
      winMeta: "北京",
      role: "Principal Applied Scientist, Microsoft Edge",
      p1: "我在微软从事应用 AI 研发十三年，先后参与和主导了 Bing 搜索、微软小冰、MSN 信息流与 Microsoft Edge 的多代产品。目前带队负责 Edge 中的上下文 AI 搜索与大模型任务续接 Agent，把底层模型能力从原型一步步推进到全球上线。",
      p2: "工作之外，我保持亲手做小产品的习惯，主要关注 AI 教育与企业提效两个方向，也在维护内容专栏「师姐带你玩儿AI」，用平实的方式记录一手模型实测与能直接复用的工作流。",
      ctaProjects: "浏览作品 →",
      ctaResume: "查看完整简历",
      aside: [
        { k: "当前角色", v: "Principal Applied Scientist · Tech Lead" },
        { k: "技术方向", v: "LLM Agents · AI Search · Ranking · CV" },
        { k: "业余构建", v: "AI 教育产品 · 企业 Agent · 师姐带你玩儿AI" },
      ],
    },
    experience: {
      winTitle: "微软履历",
      winMeta: "2013 – 至今",
      heading: "微软 13 年消费级 AI 研发",
      fullResume: "阅读完整双语简历",
      items: [
        {
          period: "2022 – 至今",
          role: "Principal Applied Scientist, Tech Lead",
          team: "Microsoft Edge",
          desc: "带队负责上下文 AI 搜索（Groundedness +5.5、冗余搜索 34% → 8%）、LLM 任务续接 Agent（Edge Journeys）至 GA，以及日均 7,000 万请求的 Site & App Index 平台。",
        },
        {
          period: "2020 – 2022",
          role: "Applied Scientist",
          team: "MSN News & Feeds",
          desc: "从零构建信息流负反馈建模与近实时处理体系，全球上线「隐藏话题」与融合主题/Embedding 的强化降权算法，显著减少用户投诉。",
        },
        {
          period: "2015 – 2020",
          role: "Applied Scientist",
          team: "微软小冰 · 计算机视觉",
          desc: "端到端打造小冰个性化颜值测评并成为高流量代表功能；构建 13 万+ 人物识别知识图谱索引，落地实时相机人脸模型与端侧 MobileNet。",
        },
        {
          period: "2013 – 2015",
          role: "Applied Scientist",
          team: "Bing Search",
          desc: "搭建中日韩市场直达答案触发流水线，提升中国区答案收益 1.35%，并推动日本与韩国搜索触发及图视排序落地。",
        },
      ],
    },
    contact: {
      winTitle: "联系",
      winMeta: "欢迎交流",
      heading: "有想聊的？写信给我。",
      desc: "如果你在做 AI 教育、企业 Agent 工作流，或者对前面的某个项目和实测感兴趣，随时欢迎通过邮件联系。",
      resume: "在线简历（支持导出 PDF）",
    },
    ui: {
      hint: "← → 或滑动切换",
      copy: "复制邮箱",
      copied: "已复制",
      inspect: "查看大图",
      watchDemo: "播放演示",
      workPrefix: "作品",
    },
  },
  en: {
    title: "Chunyan Liu",
    header: {
      role: "Microsoft Edge",
      resume: "Résumé",
    },
    nav: {
      intro: "About",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
    },
    intro: {
      winTitle: "About",
      winMeta: "Beijing",
      role: "Principal Applied Scientist, Microsoft Edge",
      p1: "I’ve spent thirteen years at Microsoft building consumer AI products across Bing, XiaoIce, MSN, and Microsoft Edge. Today I lead context-aware AI search and LLM task-continuation agents in Edge, taking features from early prototypes to global launch.",
      p2: "Outside of my day job, I build small, practical AI tools for education and enterprise workflows, and write Shijie Plays AI—sharing first-hand model benchmarks and repeatable workflows in plain language.",
      ctaProjects: "Browse projects →",
      ctaResume: "Full résumé",
      aside: [
        { k: "Current role", v: "Principal Applied Scientist · Tech Lead" },
        { k: "Focus areas", v: "LLM Agents · AI Search · Ranking · CV" },
        { k: "Side projects", v: "AI Education · Enterprise Agents · Shijie Plays AI" },
      ],
    },
    experience: {
      winTitle: "Experience",
      winMeta: "2013 – Present",
      heading: "13 Years Building AI at Microsoft",
      fullResume: "Read full résumé",
      items: [
        {
          period: "2022 – Now",
          role: "Principal Applied Scientist, Tech Lead",
          team: "Microsoft Edge",
          desc: "Leading context-aware AI search (groundedness +5.5, unnecessary web searches 34% → 8%), Edge Journeys LLM agent from design to GA, and the 70M-req/day Site & App Index platform.",
        },
        {
          period: "2020 – 2022",
          role: "Applied Scientist",
          team: "MSN News & Feeds",
          desc: "Built negative-feedback modeling for the MSN feed from scratch, shipping topic and embedding demotion globally to resolve a large share of user complaints.",
        },
        {
          period: "2015 – 2020",
          role: "Applied Scientist",
          team: "XiaoIce · Computer Vision",
          desc: "Designed and shipped XiaoIce’s personalized face-beauty feature end to end; built a 130K+ celebrity index and shipped real-time face models and on-device MobileNet.",
        },
        {
          period: "2013 – 2015",
          role: "Applied Scientist",
          team: "Bing Search",
          desc: "Built answer-triggering pipelines for China, Japan, and Korea, raising answer surplus by 1.35% in China and porting image and video rankers to Korea.",
        },
      ],
    },
    contact: {
      winTitle: "Contact",
      winMeta: "Say hello",
      heading: "Want to chat? Send a note.",
      desc: "If you’re working on AI in education, enterprise agent workflows, or want to exchange notes on any project here, I’d love to hear from you.",
      resume: "Online Résumé (PDF export)",
    },
    ui: {
      hint: "← → or swipe",
      copy: "Copy",
      copied: "Copied",
      inspect: "Full view",
      watchDemo: "Play demo",
      workPrefix: "Project",
    },
  },
};

function getByPath(obj, path) {
  return path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), obj);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getInitialLang() {
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "en" || param === "zh") return param;
  const saved = localStorage.getItem("site-lang");
  if (saved === "en" || saved === "zh") return saved;
  return "zh";
}

function getInitialSlide() {
  const param = Number(new URLSearchParams(window.location.search).get("slide"));
  if (!Number.isNaN(param) && param >= 0) return param;
  return 0;
}

let currentLang = getInitialLang();
let activeSlide = getInitialSlide();
let slidesMeta = [];
let lightboxOpen = false;

function getProjects() {
  return window.PROJECTS_CONFIG || [];
}

function renderDeck(lang) {
  const d = translations[lang] || translations.zh;
  const projects = getProjects();
  const track = document.getElementById("deck-track");
  const dotsEl = document.getElementById("slide-dots");
  if (!track || !dotsEl) return;

  slidesMeta = [];
  const htmlParts = [];

  // 1. Intro window
  slidesMeta.push({ group: "intro", label: d.intro.winTitle });
  htmlParts.push(`
    <section class="slide-window" data-slide-index="0" data-group="intro" aria-label="${escapeHtml(d.intro.winTitle)}">
      <div class="win-bar">
        <span class="win-bar-title">${escapeHtml(d.intro.winTitle)}</span>
        <span>${escapeHtml(d.intro.winMeta)}</span>
      </div>
      <div class="win-body">
        <div class="intro-layout">
          <div>
            <h1 class="intro-name">Chunyan Liu</h1>
            <p class="intro-role">${escapeHtml(d.intro.role)}</p>
            <div class="intro-copy">
              <p>${escapeHtml(d.intro.p1)}</p>
              <p>${escapeHtml(d.intro.p2)}</p>
            </div>
            <div class="intro-actions">
              <button class="btn-solid" type="button" data-jump-index="2">${escapeHtml(d.intro.ctaProjects)}</button>
              <a class="btn-ghost" href="./resume.html">${escapeHtml(d.intro.ctaResume)}</a>
            </div>
          </div>
          <aside class="intro-aside">
            ${d.intro.aside
              .map(
                (item) => `
              <div class="aside-item">
                <div class="aside-k">${escapeHtml(item.k)}</div>
                <div class="aside-v">${escapeHtml(item.v)}</div>
              </div>`
              )
              .join("")}
          </aside>
        </div>
      </div>
    </section>
  `);

  // 2. Experience window
  slidesMeta.push({ group: "experience", label: d.experience.winTitle });
  htmlParts.push(`
    <section class="slide-window" data-slide-index="1" data-group="experience" aria-label="${escapeHtml(d.experience.winTitle)}">
      <div class="win-bar">
        <span class="win-bar-title">${escapeHtml(d.experience.winTitle)}</span>
        <span>${escapeHtml(d.experience.winMeta)}</span>
      </div>
      <div class="win-body exp-body">
        <div class="exp-head">
          <h2 class="exp-heading">${escapeHtml(d.experience.heading)}</h2>
          <a class="text-action" href="./resume.html">${escapeHtml(d.experience.fullResume)}</a>
        </div>
        <ol class="exp-list">
          ${d.experience.items
            .map(
              (item) => `
            <li class="exp-row">
              <div class="exp-period">${escapeHtml(item.period)}</div>
              <div>
                <h3 class="exp-title">${escapeHtml(item.role)} <span class="exp-team">— ${escapeHtml(item.team)}</span></h3>
                <p class="exp-desc">${escapeHtml(item.desc)}</p>
              </div>
            </li>`
            )
            .join("")}
        </ol>
      </div>
    </section>
  `);

  // 3..N. One clean sliding window per project
  projects.forEach((p, pIdx) => {
    const slideIdx = 2 + pIdx;
    const copy = p[lang] || p.zh;
    const hasVideo = Boolean(p.video && p.video.trim());
    const extraLinks = (p.links || []).filter((l) => l.url && l.url.trim());

    slidesMeta.push({ group: "projects", label: copy.title });

    const actions = [];
    if (hasVideo) {
      const dur = p.videoDuration ? ` (${escapeHtml(p.videoDuration)})` : "";
      actions.push(
        `<button class="text-action" type="button" data-open-project="${pIdx}" data-media-type="video">▶ ${escapeHtml(d.ui.watchDemo)}${dur}</button>`
      );
    }
    actions.push(
      `<button class="text-action" type="button" data-open-project="${pIdx}" data-media-type="image">${escapeHtml(d.ui.inspect)}</button>`
    );
    extraLinks.forEach((link) => {
      const label = typeof link.label === "string" ? link.label : link.label[lang] || link.label.zh;
      actions.push(
        `<a class="text-action" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`
      );
    });

    htmlParts.push(`
      <section class="slide-window" data-slide-index="${slideIdx}" data-group="projects" aria-label="${escapeHtml(copy.title)}">
        <div class="win-bar">
          <span class="win-bar-title">${escapeHtml(d.ui.workPrefix)} ${pIdx + 1} / ${projects.length}</span>
          <span>${escapeHtml(copy.meta)}</span>
        </div>
        <div class="win-body">
          <div class="project-layout">
            <button
              class="project-stage-btn"
              type="button"
              data-open-project="${pIdx}"
              data-media-type="${hasVideo ? "video" : "image"}"
              aria-label="${escapeHtml(hasVideo ? d.ui.watchDemo : d.ui.inspect)}: ${escapeHtml(copy.title)}"
            >
              <span class="project-frame">
                <img src="${escapeHtml(p.screenshot || "")}" alt="${escapeHtml(copy.title)}" loading="lazy" />
              </span>
              <span class="stage-pill ${hasVideo ? "is-video" : ""}">
                ${hasVideo ? "▶ " + escapeHtml(p.videoDuration || d.ui.watchDemo) : escapeHtml(d.ui.inspect)}
              </span>
            </button>

            <div>
              <h2 class="project-name">${escapeHtml(copy.title)}</h2>
              <p class="project-desc">${escapeHtml(copy.desc)}</p>
              <div class="project-tags">
                ${(copy.tags || []).map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
              </div>
              <div class="project-actions">${actions.join("")}</div>
            </div>
          </div>
        </div>
      </section>
    `);
  });

  // Final Contact window
  const contactIdx = 2 + projects.length;
  slidesMeta.push({ group: "contact", label: d.contact.winTitle });
  htmlParts.push(`
    <section class="slide-window" data-slide-index="${contactIdx}" data-group="contact" aria-label="${escapeHtml(d.contact.winTitle)}">
      <div class="win-bar">
        <span class="win-bar-title">${escapeHtml(d.contact.winTitle)}</span>
        <span>${escapeHtml(d.contact.winMeta)}</span>
      </div>
      <div class="win-body">
        <div class="contact-layout">
          <h2 class="contact-heading">${escapeHtml(d.contact.heading)}</h2>
          <p class="contact-desc">${escapeHtml(d.contact.desc)}</p>
          <div class="contact-email-box">
            <a class="contact-email-link" href="mailto:xiaocliu007@outlook.com">xiaocliu007@outlook.com</a>
            <button class="copy-chip" id="copy-email" type="button" data-email="xiaocliu007@outlook.com">${escapeHtml(d.ui.copy)}</button>
          </div>
          <div class="contact-links">
            <a class="text-action" href="./resume.html">${escapeHtml(d.contact.resume)}</a>
            <a class="text-action" href="https://github.com/xiaocliuAI" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>
      </div>
    </section>
  `);

  track.innerHTML = htmlParts.join("");

  dotsEl.innerHTML = slidesMeta
    .map(
      (s, i) =>
        `<button class="dot-btn" type="button" data-jump-index="${i}" role="tab" aria-label="${escapeHtml(s.label)}" title="${escapeHtml(s.label)}"></button>`
    )
    .join("");

  updateActiveUI(activeSlide);
  scrollToSlide(activeSlide, "instant");
}

function updateActiveUI(index) {
  const total = slidesMeta.length;
  if (!total) return;
  const safeIdx = Math.max(0, Math.min(index, total - 1));
  activeSlide = safeIdx;

  document.querySelectorAll(".slide-window").forEach((win, i) => {
    win.classList.toggle("is-active", i === safeIdx);
  });

  document.querySelectorAll(".dot-btn").forEach((dot, i) => {
    const active = i === safeIdx;
    dot.classList.toggle("is-active", active);
    dot.setAttribute("aria-selected", active ? "true" : "false");
  });

  const currentGroup = slidesMeta[safeIdx].group;
  document.querySelectorAll(".group-tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.getAttribute("data-jump-group") === currentGroup);
  });

  const counterEl = document.getElementById("slide-counter");
  const labelEl = document.getElementById("slide-label");
  if (counterEl) counterEl.textContent = `${safeIdx + 1} / ${total}`;
  if (labelEl) labelEl.textContent = slidesMeta[safeIdx].label;

  const prevBtn = document.getElementById("btn-prev");
  const nextBtn = document.getElementById("btn-next");
  if (prevBtn) prevBtn.disabled = safeIdx === 0;
  if (nextBtn) nextBtn.disabled = safeIdx === total - 1;
}

function scrollToSlide(index, behavior = "smooth") {
  const track = document.getElementById("deck-track");
  const wins = track ? track.querySelectorAll(".slide-window") : [];
  if (!track || !wins.length) return;
  const safeIdx = Math.max(0, Math.min(index, wins.length - 1));
  const target = wins[safeIdx];
  const left = target.offsetLeft - (track.clientWidth - target.clientWidth) / 2;
  track.scrollTo({ left, behavior });
  updateActiveUI(safeIdx);
}

function syncActiveFromScroll() {
  const track = document.getElementById("deck-track");
  if (!track) return;
  const wins = Array.from(track.querySelectorAll(".slide-window"));
  if (!wins.length) return;
  const center = track.scrollLeft + track.clientWidth / 2;
  let closestIdx = 0;
  let minDist = Infinity;
  wins.forEach((win, i) => {
    const winCenter = win.offsetLeft + win.clientWidth / 2;
    const dist = Math.abs(winCenter - center);
    if (dist < minDist) {
      minDist = dist;
      closestIdx = i;
    }
  });
  if (closestIdx !== activeSlide) {
    updateActiveUI(closestIdx);
  }
}

/* Lightbox */
function openLightbox(projectIdx, forceType) {
  const projects = getProjects();
  const p = projects[projectIdx];
  if (!p) return;
  const copy = p[currentLang] || p.zh;

  const lightbox = document.getElementById("media-lightbox");
  const titleEl = document.getElementById("lightbox-title");
  const bodyEl = document.getElementById("lightbox-body");
  const captionEl = document.getElementById("lightbox-caption");
  const linksEl = document.getElementById("lightbox-links");
  if (!lightbox || !titleEl || !bodyEl) return;

  const hasVideo = Boolean(p.video && p.video.trim());
  const type = forceType || (hasVideo ? "video" : "image");
  const src = type === "video" ? p.video : p.screenshot;

  titleEl.textContent = copy.title;
  if (captionEl) captionEl.textContent = copy.desc;

  bodyEl.innerHTML = "";
  if (type === "video") {
    const video = document.createElement("video");
    video.src = src;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    bodyEl.appendChild(video);
  } else {
    const img = document.createElement("img");
    img.src = src;
    img.alt = copy.title;
    bodyEl.appendChild(img);
  }

  if (linksEl) {
    const extraLinks = (p.links || []).filter((l) => l.url && l.url.trim());
    linksEl.innerHTML = extraLinks
      .map((l) => {
        const label = typeof l.label === "string" ? l.label : l.label[currentLang] || l.label.zh;
        return `<a class="text-action" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`;
      })
      .join("");
  }

  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  lightboxOpen = true;
}

function closeLightbox() {
  const lightbox = document.getElementById("media-lightbox");
  const bodyEl = document.getElementById("lightbox-body");
  if (!lightbox || !bodyEl) return;

  const video = bodyEl.querySelector("video");
  if (video) {
    video.pause();
    video.removeAttribute("src");
  }
  bodyEl.innerHTML = "";
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxOpen = false;
}

function applyLang(lang) {
  const dict = translations[lang] || translations.zh;
  currentLang = lang;
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  document.title = dict.title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = getByPath(dict, key);
    if (typeof val === "string") el.textContent = val;
  });

  renderDeck(lang);

  const btn = document.getElementById("lang-toggle");
  if (btn) btn.textContent = lang === "zh" ? "EN" : "中文";
  localStorage.setItem("site-lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  applyLang(currentLang);

  const track = document.getElementById("deck-track");
  if (track) {
    let raf = null;
    track.addEventListener(
      "scroll",
      () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          syncActiveFromScroll();
          raf = null;
        });
      },
      { passive: true }
    );

    // Smooth vertical mouse wheel -> horizontal slide switching
    let wheelLock = false;
    track.addEventListener(
      "wheel",
      (e) => {
        if (lightboxOpen) return;
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && Math.abs(e.deltaY) > 12) {
          // Allow vertical scroll inside a window if its body overflows
          const winBody = e.target.closest(".win-body");
          if (winBody && winBody.scrollHeight > winBody.clientHeight + 4) {
            const atTop = winBody.scrollTop <= 0 && e.deltaY < 0;
            const atBottom =
              winBody.scrollTop + winBody.clientHeight >= winBody.scrollHeight - 2 && e.deltaY > 0;
            if (!atTop && !atBottom) return;
          }
          e.preventDefault();
          if (wheelLock) return;
          wheelLock = true;
          scrollToSlide(activeSlide + (e.deltaY > 0 ? 1 : -1));
          setTimeout(() => {
            wheelLock = false;
          }, 340);
        }
      },
      { passive: false }
    );
  }

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    applyLang(currentLang === "zh" ? "en" : "zh");
  });

  document.getElementById("btn-prev")?.addEventListener("click", () => {
    scrollToSlide(activeSlide - 1);
  });

  document.getElementById("btn-next")?.addEventListener("click", () => {
    scrollToSlide(activeSlide + 1);
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-lightbox]")) {
      closeLightbox();
      return;
    }

    const openProj = e.target.closest("[data-open-project]");
    if (openProj) {
      const parentWin = openProj.closest(".slide-window");
      if (parentWin && !parentWin.classList.contains("is-active")) {
        const idx = Number(parentWin.getAttribute("data-slide-index"));
        if (!Number.isNaN(idx)) scrollToSlide(idx);
        return;
      }
      const pIdx = Number(openProj.getAttribute("data-open-project"));
      const mType = openProj.getAttribute("data-media-type");
      if (!Number.isNaN(pIdx)) openLightbox(pIdx, mType);
      return;
    }

    const copyBtn = e.target.closest("#copy-email");
    if (copyBtn) {
      const email = copyBtn.getAttribute("data-email");
      if (!email) return;
      navigator.clipboard
        .writeText(email)
        .then(() => {
          copyBtn.textContent = translations[currentLang].ui.copied;
          setTimeout(() => {
            copyBtn.textContent = translations[currentLang].ui.copy;
          }, 1800);
        })
        .catch(() => {
          window.location.href = `mailto:${email}`;
        });
      return;
    }

    const jumpGroup = e.target.closest("[data-jump-group]");
    if (jumpGroup) {
      const group = jumpGroup.getAttribute("data-jump-group");
      const targetIdx = slidesMeta.findIndex((s) => s.group === group);
      if (targetIdx >= 0) scrollToSlide(targetIdx);
      return;
    }

    const jumpIndex = e.target.closest("[data-jump-index]");
    if (jumpIndex) {
      const idx = Number(jumpIndex.getAttribute("data-jump-index"));
      if (!Number.isNaN(idx)) scrollToSlide(idx);
      return;
    }

    // Clicking a peeking neighbor window slides it into center focus
    const clickedWin = e.target.closest(".slide-window");
    if (clickedWin && !clickedWin.classList.contains("is-active")) {
      const idx = Number(clickedWin.getAttribute("data-slide-index"));
      if (!Number.isNaN(idx)) scrollToSlide(idx);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (lightboxOpen) {
      if (e.key === "Escape") closeLightbox();
      return;
    }
    if (e.key === "ArrowRight" || e.key === "PageDown") {
      e.preventDefault();
      scrollToSlide(activeSlide + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      scrollToSlide(activeSlide - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      scrollToSlide(0);
    } else if (e.key === "End") {
      e.preventDefault();
      scrollToSlide(slidesMeta.length - 1);
    }
  });

  window.addEventListener("resize", () => {
    scrollToSlide(activeSlide, "instant");
  });
});
