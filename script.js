const translations = {
  zh: {
    title: "Chunyan Liu",
    nav: {
      work: "作品",
      experience: "经历",
      about: "关于",
      resume: "简历 ↗",
    },
    hero: {
      kicker: "BEIJING · MICROSOFT EDGE · APPLIED AI",
      headline: "把前沿模型能力，<br />做成<em>顺手好用</em>的产品。",
      lead: "微软 13 年应用 AI 研发，现任 <strong>Microsoft Edge Principal Applied Scientist &amp; Tech Lead</strong>。工作之内主导上下文 AI 搜索与 LLM 任务 Agent；工作之外，在 <strong>AI × 教育</strong> 与 <strong>AI × 企业提效</strong> 一线亲手造工具、写实测。",
    },
    dossier: {
      roleLabel: "CURRENT",
      roleVal: "Principal Applied Scientist · Microsoft Edge",
      stackLabel: "DOMAIN",
      stackVal: "LLM Agents · AI Search · Ranking · CV",
      sideLabel: "INDEPENDENT",
      sideVal: "AI × 教育产品 · 企业 Agent · 师姐带你玩儿AI",
      contactLabel: "DIRECT",
      resumeLink: "完整简历 ↗",
    },
    metrics: {
      m1: "微软消费级 AI 研发（Bing · 小冰 · MSN · Edge）",
      m2: "Edge Site & App Index 日均请求规模",
      m3: "上下文 AI 搜索 Groundedness 提升，冗余搜索 34% → 8%",
      m4: "小冰人物识别知识图谱索引与高流量 CV 落地",
    },
    work: {
      heading: "代表作品与实践",
      note: "围绕真实场景构建的产品、开源 Skill 与实测 · 点击展图可高清浏览",
    },
    experience: {
      heading: "大厂履历 · Microsoft",
      viewResume: "阅读完整双语简历（支持导出 PDF）",
      items: [
        {
          period: "2022 — 至今",
          role: "Principal Applied Scientist, Tech Lead",
          team: "Microsoft Edge · AI & Machine Learning",
          desc: "带队负责 Edge 上下文 AI 搜索（Groundedness +5.5、Factual Accuracy +3.5、冗余网页搜索调用由 34% 降至 8%）、LLM 任务续接 Agent（Edge Journeys）从架构设计到全球 GA，以及日均 7,000 万请求的 Site & App Index 平台。",
          tags: "LLM Agents · AI Search · Evaluation · Azure",
        },
        {
          period: "2020 — 2022",
          role: "Applied Scientist",
          team: "MSN News & Feeds · Recommendation",
          desc: "从零构建 MSN 信息流负反馈建模体系（近实时处理、样本构建与离在线评测），全球上线「隐藏话题」与融合主题/Embedding 的强化降权模型，显著降低用户负反馈投诉。",
          tags: "Recommendation · Ranking · A/B Testing",
        },
        {
          period: "2015 — 2020",
          role: "Applied Scientist",
          team: "微软小冰（XiaoIce）· Computer Vision",
          desc: "端到端主导小冰个性化颜值测评并成为高流量标杆功能；构建 13 万+ 关联知识图谱的人物识别索引，落地实时相机人脸识别/质量模型与端侧 MobileNet，并交付微信短视频配文及日本 Rinna 宠物识别。",
          tags: "Computer Vision · CNNs · MobileNet · Face Recognition",
        },
        {
          period: "2013 — 2015",
          role: "Applied Scientist",
          team: "Bing Search · 中日韩市场直达答案",
          desc: "搭建中日韩市场直达答案触发流水线（别名打分、自动触发与反馈闭环），提升中国区答案收益 1.35%，推进日本网页后触发上线，并将图片与视频排序模型移植至韩国市场。",
          tags: "Search · Learning to Rank · Answer Triggering",
        },
      ],
    },
    about: {
      heading: "关于与方法",
      quote: "“先实测底层模型的能力边界，再用最克制的交互把端到端流程真正跑通。”",
      p1: "我在<strong>微软</strong>从事应用 AI 研发已有 <strong>13 年</strong>，先后参与和主导了 <strong>Bing 搜索、微软小冰、MSN 信息流与 Microsoft Edge</strong> 的多代核心产品。目前作为 <strong>Principal Applied Scientist &amp; Tech Lead</strong>，带队负责 Edge 中的上下文感知 AI 搜索与 LLM 任务续接 Agent，关注如何把前沿模型能力扎实做成亿级用户顺手可用的体验。",
      p2: "工作之外，我保持亲手造工具的习惯，长期探索两个真实场景：<strong>AI × 教育</strong> 与 <strong>AI × 企业提效</strong>。无论是产品还是工程架构，我都习惯从真实痛点切入，拒绝为了“看起来完整”而堆砌功能。",
      p3: "与此同时，我也通过专栏<strong>「师姐带你玩儿AI」</strong>，用平实、可验证的方式分享一线模型对比、工具选型与能直接复用的工作流，希望能帮真正想用好 AI 的人少走弯路。",
    },
    footer: {
      kicker: "GET IN TOUCH",
      headline: "在做 AI 教育或企业 Agent？欢迎写信聊聊。",
      resume: "在线简历",
    },
    ui: {
      copied: "已复制邮箱",
      inspect: "查看大图",
      watchDemo: "观看演示",
    },
  },
  en: {
    title: "Chunyan Liu",
    nav: {
      work: "Work",
      experience: "Experience",
      about: "About",
      resume: "Résumé ↗",
    },
    hero: {
      kicker: "BEIJING · MICROSOFT EDGE · APPLIED AI",
      headline: "Turning frontier AI into <em>calm, dependable</em> products.",
      lead: "13 years building consumer AI at Microsoft, now <strong>Principal Applied Scientist &amp; Tech Lead at Microsoft Edge</strong>. Leading context-aware AI search and LLM agents by day; crafting practical tools for <strong>AI × Education</strong> and <strong>Enterprise</strong> on the side.",
    },
    dossier: {
      roleLabel: "CURRENT",
      roleVal: "Principal Applied Scientist · Microsoft Edge",
      stackLabel: "DOMAIN",
      stackVal: "LLM Agents · AI Search · Ranking · CV",
      sideLabel: "INDEPENDENT",
      sideVal: "AI × Education · Enterprise Agents · Shijie Plays AI",
      contactLabel: "DIRECT",
      resumeLink: "Full Résumé ↗",
    },
    metrics: {
      m1: "Consumer AI at Microsoft (Bing · XiaoIce · MSN · Edge)",
      m2: "Daily requests served by Edge Site & App Index",
      m3: "Groundedness gain in AI Search; web calls 34% → 8%",
      m4: "Celebrity recognition index & flagship CV launches",
    },
    work: {
      heading: "Selected Work",
      note: "Products, open-source skills, and field notes built from real workflows — click any print to inspect",
    },
    experience: {
      heading: "Experience · Microsoft",
      viewResume: "Read Full Bilingual Résumé (PDF Export)",
      items: [
        {
          period: "2022 — PRESENT",
          role: "Principal Applied Scientist, Tech Lead",
          team: "Microsoft Edge · AI & Machine Learning",
          desc: "Lead context-aware AI search in Edge (groundedness +5.5, factual accuracy +3.5, unnecessary web searches cut from 34% to 8%), Edge Journeys LLM task-continuation agent from design to GA, and the 70M-req/day Site & App Index platform.",
          tags: "LLM Agents · AI Search · Evaluation · Azure",
        },
        {
          period: "2020 — 2022",
          role: "Applied Scientist",
          team: "MSN News & Feeds · Recommendation",
          desc: "Built negative-feedback modeling for the MSN news feed from scratch (near-real-time processor, training data, offline/online eval), shipping topic & embedding demotion globally to resolve a large share of user complaints.",
          tags: "Recommendation · Ranking · A/B Testing",
        },
        {
          period: "2015 — 2020",
          role: "Applied Scientist",
          team: "XiaoIce AI Chatbot · Computer Vision",
          desc: "Designed and shipped XiaoIce's personalized face-beauty feature end to end; built a 130K+ celebrity recognition index linked to the knowledge graph, shipped real-time camera face models and on-device MobileNet, plus image commenting and Rinna dog recognition.",
          tags: "Computer Vision · CNNs · MobileNet · Face Recognition",
        },
        {
          period: "2013 — 2015",
          role: "Applied Scientist",
          team: "Bing Search · CJK Markets Answers",
          desc: "Built answer-triggering pipelines (alias scoring, auto-triggering, feedback loops) for China, Japan, and Korea; raised answer surplus by 1.35% in China, enabled post-web triggering in Japan, and ported image/video rankers to Korea.",
          tags: "Search · Learning to Rank · Answer Triggering",
        },
      ],
    },
    about: {
      heading: "About & Craft",
      quote: "“Test the underlying model’s boundaries first, then keep the interface quiet and end-to-end reliable.”",
      p1: "I’ve spent <strong>13 years at Microsoft</strong> building consumer AI products across <strong>Bing, XiaoIce, MSN, and Microsoft Edge</strong>. Today, as a <strong>Principal Applied Scientist &amp; Tech Lead</strong>, I lead context-aware AI search and LLM task-continuation agents in Edge—taking model capabilities from early prototypes to global launches.",
      p2: "Outside of my day job, I build practical tools around two problems I care about deeply: <strong>AI × Education</strong> and <strong>AI × Enterprise</strong>. Across both large-scale products and independent builds, I start from concrete friction rather than piling on features for show.",
      p3: "I also write <strong>Shijie Plays AI</strong>, sharing first-hand model benchmarks, candid tool selection guides, and repeatable workflows in plain language.",
    },
    footer: {
      kicker: "GET IN TOUCH",
      headline: "Working on AI in education or enterprise? Let’s talk.",
      resume: "Online Résumé",
    },
    ui: {
      copied: "Email copied",
      inspect: "INSPECT",
      watchDemo: "WATCH DEMO",
    },
  },
};

const HTML_KEYS = new Set(["hero.headline", "hero.lead", "about.p1", "about.p2", "about.p3"]);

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

let currentLang = getInitialLang();
let activeMediaIndex = -1;

function getGalleryProjects() {
  return (window.PROJECTS_CONFIG || []).filter(
    (p) => (p.screenshot && p.screenshot.trim()) || (p.video && p.video.trim())
  );
}

function buildWorkBlock(p, idx, lang, ui) {
  const copy = p[lang] || p.zh;
  const gallery = getGalleryProjects();
  const galleryIndex = gallery.findIndex((g) => g.id === p.id);
  const hasShot = Boolean(p.screenshot && p.screenshot.trim());
  const hasVideo = Boolean(p.video && p.video.trim());
  const hasPrimary = Boolean(p.primaryUrl && p.primaryUrl.trim());
  const extraLinks = (p.links || []).filter((l) => l.url && l.url.trim());
  const numStr = String(idx + 1).padStart(2, "0");

  const plinthHtml = hasShot
    ? `<button
        class="plinth-btn"
        type="button"
        data-gallery-index="${galleryIndex}"
        data-media-type="${hasVideo ? "video" : "image"}"
        aria-label="${escapeHtml(hasVideo ? ui.watchDemo : ui.inspect)}: ${escapeHtml(copy.title)}"
      >
        <span class="plinth-frame">
          <img src="${escapeHtml(p.screenshot)}" alt="${escapeHtml(copy.title)}" loading="lazy" />
        </span>
        <span class="plinth-pill ${hasVideo ? "is-video" : ""}">
          ${hasVideo ? "▶ " + escapeHtml(p.videoDuration || ui.watchDemo) : escapeHtml(ui.inspect) + " ↗"}
        </span>
      </button>`
    : "";

  const titleHtml = hasPrimary
    ? `<h3 class="work-title"><a href="${escapeHtml(p.primaryUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(copy.title)} <span>↗</span></a></h3>`
    : `<h3 class="work-title">${escapeHtml(copy.title)}</h3>`;

  const actions = [];
  if (hasVideo) {
    const dur = p.videoDuration ? ` (${escapeHtml(p.videoDuration)})` : "";
    actions.push(
      `<button class="work-action-link" type="button" data-gallery-index="${galleryIndex}" data-media-type="video">▶ ${escapeHtml(ui.watchDemo)}${dur}</button>`
    );
  }
  extraLinks.forEach((link) => {
    const label = typeof link.label === "string" ? link.label : link.label[lang] || link.label.zh;
    actions.push(
      `<a class="work-action-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`
    );
  });

  const specs = (copy.tags || []).join(" · ");

  const copyHtml = `
    <div class="work-copy">
      <div class="work-meta mono">
        <span class="work-num">${numStr}</span>
        <span>${escapeHtml(copy.meta)}</span>
      </div>
      ${titleHtml}
      <p class="work-desc">${escapeHtml(copy.desc)}</p>
      <div class="work-foot">
        <span class="work-specs">${escapeHtml(specs)}</span>
        ${actions.length ? `<div class="work-actions">${actions.join("")}</div>` : ""}
      </div>
    </div>
  `;

  return { plinthHtml, copyHtml };
}

function renderProjects(lang) {
  const container = document.getElementById("projects-showcase");
  const projects = window.PROJECTS_CONFIG || [];
  const ui = (translations[lang] || translations.zh).ui;
  if (!container || !projects.length) return;

  const lead = projects[0];
  const pair = projects.slice(1, 3);
  const trio = projects.slice(3);

  const parts = [];

  if (lead) {
    const { plinthHtml, copyHtml } = buildWorkBlock(lead, 0, lang, ui);
    parts.push(`<article class="work-lead">${plinthHtml}${copyHtml}</article>`);
  }

  if (pair.length) {
    const cards = pair
      .map((p, i) => {
        const { plinthHtml, copyHtml } = buildWorkBlock(p, i + 1, lang, ui);
        return `<article class="work-card">${plinthHtml}${copyHtml}</article>`;
      })
      .join("");
    parts.push(`<div class="work-pair">${cards}</div>`);
  }

  if (trio.length) {
    const cards = trio
      .map((p, i) => {
        const { plinthHtml, copyHtml } = buildWorkBlock(p, i + 3, lang, ui);
        return `<article class="work-card">${plinthHtml}${copyHtml}</article>`;
      })
      .join("");
    parts.push(`<div class="work-trio">${cards}</div>`);
  }

  container.innerHTML = parts.join("");
}

function renderExperience(lang) {
  const list = document.getElementById("experience-list");
  const items = ((translations[lang] || translations.zh).experience || {}).items || [];
  if (!list) return;

  list.innerHTML = items
    .map(
      (item) => `
      <li class="exp-row">
        <a class="exp-row-link" href="./resume.html">
          <div class="mono exp-period">${escapeHtml(item.period)}</div>
          <div>
            <h3 class="exp-role">${escapeHtml(item.role)}</h3>
            <div class="exp-team">${escapeHtml(item.team)}</div>
          </div>
          <div class="exp-col-desc">
            <p class="exp-desc">${escapeHtml(item.desc)}</p>
            <div class="exp-tags">${escapeHtml(item.tags)}</div>
          </div>
          <div class="exp-arrow" aria-hidden="true">↗</div>
        </a>
      </li>`
    )
    .join("");
}

function renderLightboxAt(index, forceType) {
  const items = getGalleryProjects();
  if (!items.length) return;

  const safeIdx = ((index % items.length) + items.length) % items.length;
  activeMediaIndex = safeIdx;
  const p = items[safeIdx];
  const copy = p[currentLang] || p.zh;

  const lightbox = document.getElementById("media-lightbox");
  const titleEl = document.getElementById("lightbox-title");
  const counterEl = document.getElementById("lightbox-counter");
  const bodyEl = document.getElementById("lightbox-body");
  const captionEl = document.getElementById("lightbox-caption");
  const linksEl = document.getElementById("lightbox-links");
  if (!lightbox || !titleEl || !bodyEl) return;

  const hasVideo = Boolean(p.video && p.video.trim());
  const type = forceType || (hasVideo ? "video" : "image");
  const src = type === "video" ? p.video : p.screenshot;

  titleEl.textContent = copy.title;
  if (counterEl) counterEl.textContent = `${String(safeIdx + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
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
        return `<a class="work-action-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`;
      })
      .join("");
  }

  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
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
  document.body.style.overflow = "";
  activeMediaIndex = -1;
}

function applyLang(lang) {
  const dict = translations[lang] || translations.zh;
  currentLang = lang;
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  document.title = dict.title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = getByPath(dict, key);
    if (typeof val !== "string") return;
    if (HTML_KEYS.has(key)) {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  renderProjects(lang);
  renderExperience(lang);

  const btn = document.getElementById("lang-toggle");
  if (btn) btn.textContent = lang === "zh" ? "EN" : "中文";
  localStorage.setItem("site-lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  applyLang(currentLang);

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    applyLang(currentLang === "zh" ? "en" : "zh");
  });

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-gallery-index]");
    if (trigger) {
      const idx = Number(trigger.getAttribute("data-gallery-index"));
      const forceType = trigger.getAttribute("data-media-type");
      if (!Number.isNaN(idx) && idx >= 0) renderLightboxAt(idx, forceType);
      return;
    }
    if (e.target.closest("[data-close-lightbox]")) {
      closeLightbox();
    }
  });

  document.getElementById("lightbox-prev")?.addEventListener("click", () => {
    if (activeMediaIndex >= 0) renderLightboxAt(activeMediaIndex - 1);
  });

  document.getElementById("lightbox-next")?.addEventListener("click", () => {
    if (activeMediaIndex >= 0) renderLightboxAt(activeMediaIndex + 1);
  });

  document.addEventListener("keydown", (e) => {
    if (activeMediaIndex < 0) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") renderLightboxAt(activeMediaIndex - 1);
    if (e.key === "ArrowRight") renderLightboxAt(activeMediaIndex + 1);
  });

  const copyBtn = document.getElementById("copy-email");
  const feedback = document.getElementById("email-feedback");
  if (copyBtn && feedback) {
    let timer = null;
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email");
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        feedback.textContent = translations[currentLang].ui.copied;
        clearTimeout(timer);
        timer = setTimeout(() => {
          feedback.textContent = email;
        }, 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
});
