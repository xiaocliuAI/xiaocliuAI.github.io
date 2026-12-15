const translations = {
  zh: {
    title: "Chunyan Liu",
    header: {
      subtitle: "Principal Applied Scientist, Microsoft Edge",
      resume: "简历",
    },
    intro: {
      p1: "我在微软从事应用 AI 研发十三年，先后参与和主导了 Bing 搜索、微软小冰、MSN 信息流与 Microsoft Edge 的多代产品。目前带队负责 Edge 中的上下文 AI 搜索与大模型任务续接 Agent，把底层模型能力从原型一步步推进到全球上线。",
      p2: "工作之外，我保持亲手做小产品的习惯，主要关注 AI 教育与企业提效两个方向，也在维护内容专栏「师姐带你玩儿AI」，用平实的方式记录一手模型实测与能直接复用的工作流。",
    },
    sections: {
      projects: "作品与实践",
      experience: "微软履历",
      contact: "联系",
    },
    projects: {
      hint: "点选项目切换预览，点击画面查看大图",
    },
    experience: {
      fullResume: "完整简历",
      items: [
        {
          period: "2022 – 至今",
          role: "Principal Applied Scientist, Tech Lead",
          team: "Microsoft Edge",
          desc: "带队负责上下文感知 AI 搜索（Groundedness 提升 5.5 分、冗余网页搜索由 34% 降至 8%）、LLM 任务续接 Agent（Edge Journeys）从设计到 GA，以及日均 7,000 万请求的 Site & App Index 平台。",
        },
        {
          period: "2020 – 2022",
          role: "Applied Scientist",
          team: "MSN News & Feeds",
          desc: "从零构建信息流负反馈建模与近实时处理体系，上线「隐藏话题」与融合主题及 Embedding 的强化降权算法，显著减少用户投诉。",
        },
        {
          period: "2015 – 2020",
          role: "Applied Scientist",
          team: "微软小冰 · 计算机视觉",
          desc: "端到端打造小冰个性化颜值测评并成为高流量代表功能；构建 13 万+ 人物识别知识图谱索引，上线实时相机人脸模型与端侧 MobileNet。",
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
      copy: "如果你在做 AI 教育、企业 Agent 工作流，或者想就以上项目交流，欢迎写信给我。",
    },
    footer: {
      location: "北京",
    },
    ui: {
      copy: "复制邮箱",
      copied: "已复制",
      inspect: "查看大图",
      watchDemo: "播放演示",
    },
  },
  en: {
    title: "Chunyan Liu",
    header: {
      subtitle: "Principal Applied Scientist, Microsoft Edge",
      resume: "Résumé",
    },
    intro: {
      p1: "I’ve spent thirteen years at Microsoft building consumer AI products across Bing, XiaoIce, MSN, and Microsoft Edge. Today I lead context-aware AI search and LLM task-continuation agents in Edge, taking features from early prototypes to global launch.",
      p2: "Outside of my day job, I build small, practical AI tools for education and enterprise workflows, and write Shijie Plays AI—sharing first-hand model benchmarks and repeatable workflows in plain language.",
    },
    sections: {
      projects: "Selected work",
      experience: "Experience",
      contact: "Contact",
    },
    projects: {
      hint: "Select a project to preview, click frame to enlarge",
    },
    experience: {
      fullResume: "Full résumé",
      items: [
        {
          period: "2022 – Now",
          role: "Principal Applied Scientist, Tech Lead",
          team: "Microsoft Edge",
          desc: "Leading context-aware AI search (groundedness +5.5, unnecessary web searches reduced from 34% to 8%), the Edge Journeys LLM agent from design to GA, and the 70M-req/day Site & App Index platform.",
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
          desc: "Designed and shipped XiaoIce’s personalized face-beauty feature end to end; built a 130K+ celebrity recognition index and shipped real-time camera face models and on-device MobileNet.",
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
      copy: "If you’re working on AI in education, enterprise agent workflows, or want to exchange notes on any project above, feel free to write.",
    },
    footer: {
      location: "Beijing",
    },
    ui: {
      copy: "Copy email",
      copied: "Copied",
      inspect: "Full view",
      watchDemo: "Play demo",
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

let currentLang = getInitialLang();
let selectedIndex = 0;
let lightboxIndex = -1;

function getProjects() {
  return window.PROJECTS_CONFIG || [];
}

function updateStage(index, animate = true) {
  const projects = getProjects();
  if (!projects.length) return;
  const safeIdx = Math.max(0, Math.min(index, projects.length - 1));
  selectedIndex = safeIdx;

  const p = projects[safeIdx];
  const copy = p[currentLang] || p.zh;
  const ui = translations[currentLang].ui;

  const trigger = document.getElementById("stage-trigger");
  const img = document.getElementById("stage-image");
  const badge = document.getElementById("stage-badge");
  const titleEl = document.getElementById("stage-title");
  const tagsEl = document.getElementById("stage-tags");
  const actionsEl = document.getElementById("stage-actions");

  const hasVideo = Boolean(p.video && p.video.trim());
  const extraLinks = (p.links || []).filter((l) => l.url && l.url.trim());

  if (trigger && img) {
    const applySrc = () => {
      img.src = p.screenshot || "";
      img.alt = copy.title;
      trigger.classList.remove("is-fading");
    };
    if (animate && img.getAttribute("src") && img.getAttribute("src") !== p.screenshot) {
      trigger.classList.add("is-fading");
      setTimeout(applySrc, 110);
    } else {
      applySrc();
    }
    trigger.setAttribute("data-open-index", String(safeIdx));
    trigger.setAttribute("data-media-type", hasVideo ? "video" : "image");
  }

  if (badge) {
    if (hasVideo) {
      badge.hidden = false;
      badge.textContent = p.videoDuration ? `▶ ${p.videoDuration}` : `▶ ${ui.watchDemo}`;
    } else {
      badge.hidden = true;
    }
  }

  if (titleEl) titleEl.textContent = copy.title;
  if (tagsEl) tagsEl.textContent = (copy.tags || []).join(" / ");

  if (actionsEl) {
    const items = [];
    if (hasVideo) {
      items.push(
        `<button class="stage-action-btn" type="button" data-open-index="${safeIdx}" data-media-type="video">${escapeHtml(ui.watchDemo)}</button>`
      );
    }
    items.push(
      `<button class="stage-action-btn" type="button" data-open-index="${safeIdx}" data-media-type="image">${escapeHtml(ui.inspect)}</button>`
    );
    extraLinks.forEach((link) => {
      const label = typeof link.label === "string" ? link.label : link.label[currentLang] || link.label.zh;
      items.push(
        `<a class="text-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`
      );
    });
    actionsEl.innerHTML = items.join("");
  }

  document.querySelectorAll(".project-row").forEach((row, i) => {
    const active = i === safeIdx;
    row.classList.toggle("is-active", active);
    row.setAttribute("aria-selected", active ? "true" : "false");
  });
}

function renderProjects(lang) {
  const list = document.getElementById("project-list");
  const projects = getProjects();
  if (!list || !projects.length) return;

  list.innerHTML = projects
    .map((p, idx) => {
      const copy = p[lang] || p.zh;
      const active = idx === selectedIndex;
      return `
        <li class="project-row ${active ? "is-active" : ""}" role="option" aria-selected="${active ? "true" : "false"}">
          <button class="project-row-btn" type="button" data-select-project="${idx}">
            <span class="project-row-top">
              <span class="project-row-name">
                <span class="active-dot" aria-hidden="true"></span>
                <span>${escapeHtml(copy.title)}</span>
              </span>
              <span class="project-row-cat">${escapeHtml(copy.meta)}</span>
            </span>
            <p class="project-row-desc">${escapeHtml(copy.desc)}</p>
          </button>
        </li>`;
    })
    .join("");

  updateStage(selectedIndex, false);
}

function renderExperience(lang) {
  const list = document.getElementById("experience-list");
  const items = (translations[lang] || translations.zh).experience.items;
  if (!list) return;

  list.innerHTML = items
    .map(
      (item) => `
      <li class="exp-item">
        <a class="exp-link" href="./resume.html">
          <div class="exp-period">${escapeHtml(item.period)}</div>
          <div>
            <h3 class="exp-role">${escapeHtml(item.role)} <span class="exp-team">— ${escapeHtml(item.team)}</span></h3>
            <p class="exp-desc">${escapeHtml(item.desc)}</p>
          </div>
        </a>
      </li>`
    )
    .join("");
}

function openLightboxAt(index, forceType) {
  const projects = getProjects();
  if (!projects.length) return;

  const safeIdx = ((index % projects.length) + projects.length) % projects.length;
  lightboxIndex = safeIdx;
  const p = projects[safeIdx];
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
  if (counterEl) counterEl.textContent = `${safeIdx + 1} / ${projects.length}`;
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
        return `<a class="text-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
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
  lightboxIndex = -1;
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
    const selectBtn = e.target.closest("[data-select-project]");
    if (selectBtn) {
      const idx = Number(selectBtn.getAttribute("data-select-project"));
      if (!Number.isNaN(idx)) {
        updateStage(idx, true);
        const stage = document.getElementById("project-stage");
        if (stage) {
          const rect = stage.getBoundingClientRect();
          if (rect.top < 16) {
            stage.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        }
      }
      return;
    }

    const openBtn = e.target.closest("[data-open-index]");
    if (openBtn) {
      const idx = Number(openBtn.getAttribute("data-open-index"));
      const mediaType = openBtn.getAttribute("data-media-type");
      if (!Number.isNaN(idx)) openLightboxAt(idx, mediaType);
      return;
    }

    if (e.target.closest("[data-close-lightbox]")) {
      closeLightbox();
    }
  });

  // Gentle hover preview on desktop pointer devices
  const projectList = document.getElementById("project-list");
  if (projectList && window.matchMedia("(hover: hover)").matches) {
    projectList.addEventListener("pointerover", (e) => {
      const btn = e.target.closest("[data-select-project]");
      if (!btn) return;
      const idx = Number(btn.getAttribute("data-select-project"));
      if (!Number.isNaN(idx) && idx !== selectedIndex) {
        updateStage(idx, true);
      }
    });
  }

  document.getElementById("lightbox-prev")?.addEventListener("click", () => {
    if (lightboxIndex >= 0) openLightboxAt(lightboxIndex - 1);
  });

  document.getElementById("lightbox-next")?.addEventListener("click", () => {
    if (lightboxIndex >= 0) openLightboxAt(lightboxIndex + 1);
  });

  document.addEventListener("keydown", (e) => {
    if (lightboxIndex < 0) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightboxAt(lightboxIndex - 1);
    if (e.key === "ArrowRight") openLightboxAt(lightboxIndex + 1);
  });

  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    let timer = null;
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email");
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = translations[currentLang].ui.copied;
        clearTimeout(timer);
        timer = setTimeout(() => {
          copyBtn.textContent = translations[currentLang].ui.copy;
        }, 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
});
