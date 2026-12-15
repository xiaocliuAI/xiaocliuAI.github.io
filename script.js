const translations = {
  zh: {
    title: "Chunyan Liu",
    sidebar: {
      role: "Principal Applied Scientist · Microsoft Edge",
      tagline: "13 年消费级 AI 产品与算法研发，专注大模型 Agent、搜索与推荐；工作之外亲手构建 AI × 教育与企业提效工具。",
    },
    nav: {
      about: "关于",
      experience: "经历",
      projects: "作品与实践",
    },
    experience: {
      viewResume: "查看完整简历",
      items: [
        {
          period: "2022 — 至今",
          title: "Principal Applied Scientist, Tech Lead · Microsoft Edge",
          desc: "带队负责 Edge 上下文 AI 搜索（Groundedness +5.5、Factual Accuracy +3.5、冗余网页搜索调用由 34% 降至 8%）、LLM 任务续接 Agent（Edge Journeys）从架构设计到全球 GA，以及日均 7,000 万请求的 Site & App Index 平台。",
          tags: ["LLM Agents", "AI Search", "Evaluation", "Azure"],
        },
        {
          period: "2020 — 2022",
          title: "Applied Scientist · MSN News & Feeds",
          desc: "从零构建 MSN 信息流负反馈建模体系（近实时处理、样本构建与离在线评测），全球上线「隐藏话题」与融合主题/Embedding 的强化降权模型，显著降低用户负反馈投诉。",
          tags: ["Recommendation", "Ranking", "A/B Testing"],
        },
        {
          period: "2015 — 2020",
          title: "Applied Scientist · 微软小冰（XiaoIce）计算机视觉",
          desc: "端到端主导小冰个性化颜值测评并成为高流量标杆功能；构建 13 万+ 关联知识图谱的人物识别索引，落地实时相机人脸识别/质量模型与端侧 MobileNet，并交付微信短视频配文及日本 Rinna 宠物识别。",
          tags: ["Computer Vision", "CNNs", "MobileNet", "Face Recognition"],
        },
        {
          period: "2013 — 2015",
          title: "Applied Scientist · Bing Search（中日韩市场）",
          desc: "搭建中日韩市场直达答案触发流水线（别名打分、自动触发与反馈闭环），提升中国区答案收益 1.35%，推进日本网页后触发上线，并将图片与视频排序模型移植至韩国市场。",
          tags: ["Search", "Learning to Rank", "Answer Triggering"],
        },
      ],
    },
    about: {
      p1: "我在<strong>微软</strong>从事应用 AI 研发已有 <strong>13 年</strong>，先后参与和主导了 <strong>Bing 搜索、微软小冰、MSN 信息流与 Microsoft Edge</strong> 的多代核心产品。目前作为 <strong>Principal Applied Scientist &amp; Tech Lead</strong>，带队负责 Edge 中的上下文感知 AI 搜索与 LLM 任务续接 Agent，关注如何把底层模型能力扎实变成亿级用户顺手可用的体验。",
      p2: "工作之外，我保持亲手造工具的习惯，主要探索两个真实场景：<strong>AI × 教育</strong> 与 <strong>AI × 企业提效</strong>。无论是产品还是工程架构，我都更看重一件事——先实测底层模型的能力边界，用最克制的交互把端到端流程真正跑通，不为“看起来完整”堆砌功能。",
      p3: "与此同时，我也在维护内容专栏<strong>「师姐带你玩儿AI」</strong>，用平实、可验证的方式分享一线模型对比、工具选型与能直接复用的工作流，希望能帮真正想用好 AI 的人少走弯路。",
    },
    footer: {
      note: '如果你在探索 AI 教育、企业 Agent 工作流，或想就以上项目交流，欢迎写信至 <a href="mailto:xiaocliu007@outlook.com">xiaocliu007@outlook.com</a>。',
    },
    ui: {
      copied: "已复制邮箱",
      watchDemo: "观看演示",
      viewScreenshot: "查看截图",
    },
  },
  en: {
    title: "Chunyan Liu",
    sidebar: {
      role: "Principal Applied Scientist · Microsoft Edge",
      tagline: "13 years building consumer AI products at Microsoft across LLMs, search, and vision; building practical AI tools for education and enterprise on the side.",
    },
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
    },
    experience: {
      viewResume: "View Full Résumé",
      items: [
        {
          period: "2022 — PRESENT",
          title: "Principal Applied Scientist, Tech Lead · Microsoft Edge",
          desc: "Lead context-aware AI search in Edge (groundedness +5.5, factual accuracy +3.5, unnecessary web searches cut from 34% to 8%), Edge Journeys LLM task-continuation agent from design to GA, and the 70M-req/day Site & App Index platform.",
          tags: ["LLM Agents", "AI Search", "Evaluation", "Azure"],
        },
        {
          period: "2020 — 2022",
          title: "Applied Scientist · MSN News & Feeds",
          desc: "Built negative-feedback modeling for the MSN news feed from scratch (near-real-time processor, training data, offline/online eval), shipping topic & embedding demotion globally to resolve a large share of user complaints.",
          tags: ["Recommendation", "Ranking", "A/B Testing"],
        },
        {
          period: "2015 — 2020",
          title: "Applied Scientist · XiaoIce AI Chatbot (Computer Vision)",
          desc: "Designed and shipped XiaoIce's personalized face-beauty feature end to end; built a 130K+ celebrity recognition index linked to the knowledge graph, shipped real-time camera face models and on-device MobileNet, plus image commenting and Rinna dog recognition.",
          tags: ["Computer Vision", "CNNs", "MobileNet", "Face Recognition"],
        },
        {
          period: "2013 — 2015",
          title: "Applied Scientist · Bing Search (CJK Markets)",
          desc: "Built answer-triggering pipelines (alias scoring, auto-triggering, feedback loops) for China, Japan, and Korea; raised answer surplus by 1.35% in China, enabled post-web triggering in Japan, and ported image/video rankers to Korea.",
          tags: ["Search", "Learning to Rank", "Answer Triggering"],
        },
      ],
    },
    about: {
      p1: "I’ve spent <strong>13 years at Microsoft</strong> building consumer AI products across <strong>Bing, XiaoIce, MSN, and Microsoft Edge</strong>. Today, as a <strong>Principal Applied Scientist &amp; Tech Lead</strong>, I lead context-aware AI search and LLM task-continuation agents in Edge—taking model capabilities from early prototypes to global launches.",
      p2: "Outside of my day job, I build practical tools around two problems I care about deeply: <strong>AI × Education</strong> and <strong>AI × Enterprise</strong>. Across both large-scale products and side projects, I treat underlying model capability as a first-class variable and keep interfaces quiet, direct, and end-to-end reliable.",
      p3: "I also write <strong>Shijie Plays AI</strong>, sharing first-hand model benchmarks, candid tool selection guides, and repeatable workflows in plain language.",
    },
    footer: {
      note: 'Working on AI in education or enterprise workflows? Feel free to write to <a href="mailto:xiaocliu007@outlook.com">xiaocliu007@outlook.com</a>.',
    },
    ui: {
      copied: "Email copied",
      watchDemo: "Watch Demo",
      viewScreenshot: "Screenshot",
    },
  },
};

const HTML_KEYS = new Set(["about.p1", "about.p2", "about.p3", "footer.note"]);

const ARROW_SVG = `<svg class="arrow-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z" clip-rule="evenodd" /></svg>`;
const PLAY_SVG = `<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M6.3 2.84A1.5 1.5 0 0 0 4 4.11v11.78a1.5 1.5 0 0 0 2.3 1.27l9.344-5.891a1.5 1.5 0 0 0 0-2.538L6.3 2.841Z" /></svg>`;
const LINK_SVG = `<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z" clip-rule="evenodd" /></svg>`;
const IMAGE_SVG = `<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M1 5.25A2.25 2.25 0 0 1 3.25 3h13.5A2.25 2.25 0 0 1 19 5.25v9.5A2.25 2.25 0 0 1 16.75 17H3.25A2.25 2.25 0 0 1 1 14.75v-9.5Zm1.5 5.81v3.69c0 .414.336.75.75.75h13.5a.75.75 0 0 0 .75-.75v-2.69l-2.22-2.219a.75.75 0 0 0-1.06 0l-1.91 1.909.47.47a.75.75 0 1 1-1.06 1.06L6.53 8.091a.75.75 0 0 0-1.06 0l-2.97 2.97ZM12 7a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" clip-rule="evenodd" /></svg>`;

function getByPath(obj, path) {
  return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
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

/* Lightbox controller */
function openLightbox({ type, src, title }) {
  const lightbox = document.getElementById("media-lightbox");
  const titleEl = document.getElementById("lightbox-title");
  const bodyEl = document.getElementById("lightbox-body");
  if (!lightbox || !titleEl || !bodyEl) return;

  titleEl.textContent = title || "";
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
    img.alt = title || "";
    bodyEl.appendChild(img);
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
}

function renderExperience(lang) {
  const list = document.getElementById("experience-list");
  const items = ((translations[lang] || translations.zh).experience || {}).items || [];
  if (!list) return;

  list.innerHTML = items
    .map((item) => {
      const tagsHtml = (item.tags || []).length
        ? `<ul class="tag-list" aria-label="Skills">${item.tags
            .map((t) => `<li>${escapeHtml(t)}</li>`)
            .join("")}</ul>`
        : "";
      return `
        <li class="item">
          <a class="item-card item-link" href="./resume.html">
            <div class="item-left">${escapeHtml(item.period)}</div>
            <div class="item-right">
              <h3 class="item-title">
                <span>${escapeHtml(item.title)}</span>
                ${ARROW_SVG}
              </h3>
              <p class="item-desc">${escapeHtml(item.desc)}</p>
              ${tagsHtml}
            </div>
          </a>
        </li>
      `;
    })
    .join("");
}

function renderProjects(lang) {
  const list = document.getElementById("projects-list");
  const projects = window.PROJECTS_CONFIG || [];
  const ui = (translations[lang] || translations.zh).ui;
  if (!list) return;

  list.innerHTML = projects
    .map((p) => {
      const copy = p[lang] || p.zh;
      const hasShot = Boolean(p.screenshot && p.screenshot.trim());
      const hasVideo = Boolean(p.video && p.video.trim());
      const hasPrimary = Boolean(p.primaryUrl && p.primaryUrl.trim());
      const extraLinks = (p.links || []).filter((l) => l.url && l.url.trim());

      // Left column: screenshot thumbnail when provided, otherwise clean category label
      const leftHtml = hasShot
        ? `<button
            class="thumb-btn"
            type="button"
            data-media-type="${hasVideo ? "video" : "image"}"
            data-media-src="${escapeHtml(hasVideo ? p.video : p.screenshot)}"
            data-media-title="${escapeHtml(copy.title)}"
            aria-label="${escapeHtml(hasVideo ? ui.watchDemo : ui.viewScreenshot)}: ${escapeHtml(copy.title)}"
          >
            <img src="${escapeHtml(p.screenshot)}" alt="${escapeHtml(copy.title)}" loading="lazy" />
            ${
              hasVideo
                ? `<span class="thumb-play-badge">${PLAY_SVG}${escapeHtml(p.videoDuration || "DEMO")}</span>`
                : ""
            }
          </button>`
        : `<div class="item-left">${escapeHtml(copy.meta)}</div>`;

      // Title (clickable link if primaryUrl exists)
      const titleHtml = hasPrimary
        ? `<h3 class="item-title"><a href="${escapeHtml(p.primaryUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(copy.title)}${ARROW_SVG}</a></h3>`
        : `<h3 class="item-title">${escapeHtml(copy.title)}</h3>`;

      // Action row: video demo button + screenshot button (if both exist) + external links
      const actionItems = [];
      if (hasVideo) {
        const dur = p.videoDuration ? ` (${escapeHtml(p.videoDuration)})` : "";
        actionItems.push(
          `<button class="action-chip" type="button" data-media-type="video" data-media-src="${escapeHtml(p.video)}" data-media-title="${escapeHtml(copy.title)}">${PLAY_SVG}<span>${escapeHtml(ui.watchDemo)}${dur}</span></button>`
        );
      }
      if (hasShot && hasVideo) {
        actionItems.push(
          `<button class="action-chip" type="button" data-media-type="image" data-media-src="${escapeHtml(p.screenshot)}" data-media-title="${escapeHtml(copy.title)}">${IMAGE_SVG}<span>${escapeHtml(ui.viewScreenshot)}</span></button>`
        );
      }
      extraLinks.forEach((link) => {
        const label = typeof link.label === "string" ? link.label : link.label[lang] || link.label.zh;
        actionItems.push(
          `<a class="action-chip is-ext" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${LINK_SVG}<span>${escapeHtml(label)}</span></a>`
        );
      });

      const actionsHtml = actionItems.length
        ? `<div class="item-actions">${actionItems.join("")}</div>`
        : "";

      const tagsHtml = (copy.tags || []).length
        ? `<ul class="tag-list" aria-label="Focus areas">${copy.tags
            .map((t) => `<li>${escapeHtml(t)}</li>`)
            .join("")}</ul>`
        : "";

      return `
        <li class="item">
          <div class="item-card">
            ${leftHtml}
            <div class="item-right">
              ${titleHtml}
              <p class="item-desc">${escapeHtml(copy.desc)}</p>
              ${actionsHtml}
              ${tagsHtml}
            </div>
          </div>
        </li>
      `;
    })
    .join("");
}

function applyLang(lang) {
  const dict = translations[lang] || translations.zh;
  currentLang = lang;
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  document.title = dict.title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = getByPath(dict, key);
    if (typeof value !== "string") return;
    if (HTML_KEYS.has(key)) {
      el.innerHTML = value;
    } else {
      el.textContent = value;
    }
  });

  renderExperience(lang);
  renderProjects(lang);

  const toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) {
    toggleBtn.textContent = lang === "zh" ? "EN" : "中文";
  }

  localStorage.setItem("site-lang", lang);
}

function initSpotlight() {
  const el = document.getElementById("spotlight");
  if (!el) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  window.addEventListener(
    "pointermove",
    (e) => {
      el.style.background = `radial-gradient(600px at ${e.clientX}px ${e.clientY}px, rgba(29, 78, 216, 0.15), transparent 80%)`;
    },
    { passive: true }
  );
}

function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  if (!sections.length || !navLinks.length) return;

  function setActive(id) {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-section") === id);
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

document.addEventListener("DOMContentLoaded", () => {
  applyLang(currentLang);
  initSpotlight();
  initScrollSpy();

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLang(currentLang === "zh" ? "en" : "zh");
    });
  }

  // Event delegation for screenshot / video triggers
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-media-src]");
    if (trigger) {
      openLightbox({
        type: trigger.getAttribute("data-media-type"),
        src: trigger.getAttribute("data-media-src"),
        title: trigger.getAttribute("data-media-title"),
      });
      return;
    }

    if (e.target.closest("[data-close-lightbox]")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
    }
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
