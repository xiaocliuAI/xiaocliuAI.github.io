const RESUME_DATA = {
  zh: {
    pageTitle: "Chunyan Liu — 简历",
    ui: {
      back: "返回主页",
      print: "导出 PDF",
      toLight: "纸感浅色",
      toDark: "深色模式",
    },
    header: {
      title: "Principal Applied Scientist · 大模型产品 · 搜索与推荐 · 计算机视觉",
      location: "中国 · 北京",
    },
    sections: {
      summary: "职业概述",
      achievements: "核心成果",
      experience: "工作经历",
      skills: "核心技能",
      sideProjects: "独立产品与开源",
      education: "教育背景",
    },
    summary:
      "微软 <strong>13 年</strong>消费级 AI 产品与算法研发经验，历任 <strong>Principal Applied Scientist / Tech Lead</strong>，覆盖 <strong>Bing、微软小冰（XiaoIce）、MSN 与 Microsoft Edge</strong>。横跨应用 AI 全栈（LLM Agent 与评测、搜索排序、个性化推荐、计算机视觉），擅长把前沿能力从原型带向全球规模上线。现任 Edge 大模型功能技术负责人与 DRI，带领精干团队并与北京及雷德蒙德跨地域协作。中英双语流利。",
    highlights: [
      {
        metric: "Groundedness <span>+5.5</span> · Accuracy <span>+3.5</span>",
        desc: "主导 Edge 上下文 AI 搜索提示词与证据体系重构，同时将冗余网页搜索调用从 34% 降至 8%。",
      },
      {
        metric: "<span>7,000 万</span> 次/日请求",
        desc: "从零构建 Edge Site & App Index 平台，支撑 5+ 核心浏览器入口，站点图标索引增长 10.4 倍。",
      },
      {
        metric: "CTR <span>+4.3%</span> · 添加成功率 <span>+24% / +28%</span>",
        desc: "推动 Edge 移动端 Top Sites 标题改写与站点添加流程重塑（iOS +24%，Android +28%）。",
      },
      {
        metric: "小冰高流量 <span>标杆功能</span>",
        desc: "端到端设计并上线微软小冰个性化颜值测评与 13 万+ 人物识别知识图谱索引。",
      },
    ],
    companyMeta: "微软（Microsoft Corporation）· 北京 | 2013 – 至今",
    experience: [
      {
        role: "Microsoft Edge · AI & Machine Learning — Principal Applied Scientist, Tech Lead",
        period: "2022 – 至今",
        initiatives: [
          {
            title: "Edge 上下文感知 AI 搜索",
            period: "2026",
            bullets: [
              "带领 4 人团队负责 Edge AI 搜索模式中的用户上下文（打开的标签页、图片、文件、截屏）体验，并把关每次 Edge 发布的质量门禁。",
              "重构答案生成提示词，将用户自身内容作为首要证据：<strong>Groundedness +5.5</strong>、<strong>Factual Accuracy +3.5</strong>、冗余网页搜索调用由 <strong>34% 降至 8%</strong>；Groundedness 超越上一代 Copilot 后端（96.9 vs 93.5）。",
              "搭建完整评测体系：上下文专项指标、标签页/图片/文件测试集，以及每次后端变更的自动化评分卡，并向 Agent 驱动评测演进。",
              "端到端原型验证自动标签页选择与「截屏即 AI 搜索」，并协作推进端侧模型以降低延迟、大模型成本和隐私暴露。",
              "推动 Edge 从「Bing 发布后再集成」转向「在 Bing AI 搜索内协同共建」，使 Edge 版本紧随 Bing 同步发布。",
            ],
          },
          {
            title: "Edge Journeys · LLM 任务续接 Agent",
            period: "2025 – 至今",
            bullets: [
              "作为技术负责人与 DRI，负责面向消费级与企业级 Edge 的 LLM 任务续接 Agent，从方案设计一路带到 GA 及持续质量保障。",
              "撰写系统设计（API 契约、灰度门禁、输入输出安全、数据处理、性能指标与发布标准）及端到端认证鉴权设计。",
              "将服务迁移至 Microsoft 365 共享 AI 托管平台，实现消费级与企业级统一后端；负责隐私、Responsible AI、合规评审及 LLM GPU 算力规划。",
            ],
          },
          {
            title: "Site & App Index、地址栏与移动端",
            period: "2022 – 2024",
            bullets: [
              "从零构建并带领 3 人团队打造 Site & App Index（网站、Web 应用与扩展的元数据、图标与搜索服务），接入 5+ Edge 场景，日请求量达 <strong>7,000 万</strong>。",
              "站点图标索引规模增长 <strong>10.4 倍</strong>（7.7 万 → 80.2 万），应用索引达 45.6 万，覆盖率分别达 79% 与 90%。",
              "上线移动端 Top Sites 标题改写（<strong>CTR +4.3%</strong>）、添加站点重构（<strong>iOS +24%、Android +28%</strong>）、Edge 侧栏应用商店（打开率 +0.6%、互动 +1.9%）及新版扩展搜索排序（<strong>转化率 +3.9%</strong>）。",
              "提出并落地地址栏满意度核心发布指标与直达导航建议；交付 AI 识图编辑（智能消除、超分、背景虚化）与 AI 浏览器主题。",
              "担任团队算力预算与安全负责人：规划计算容量并推动服务认证全面迁移至联邦身份凭据（Federated Identity Credentials）。",
            ],
          },
        ],
      },
      {
        role: "MSN News & Feeds · 推荐算法 — Applied Scientist",
        period: "2020 – 2022",
        bullets: [
          "从零搭建 MSN 信息流负反馈建模系统（近实时流处理、训练样本构建、离线与在线评测），并于 2021 年 3 月全球上线首版。",
          "融合主题与 Embedding 特征训练排序降权模型，在兴趣管理中上线「隐藏话题」及强化降权策略，显著降低用户负反馈投诉。",
        ],
      },
      {
        role: "微软小冰（XiaoIce）AI 聊天机器人 · 计算机视觉 — Applied Scientist",
        period: "2015 – 2020",
        bullets: [
          "与产品、设计及后端协作端到端打造个性化颜值测评功能，成为小冰最受欢迎的高流量核心功能之一。",
          "构建 <strong>13 万+</strong> 关联知识图谱的人物识别索引，建立热点人物自动入库流水线，并顺利下线旧服务。",
          "将人脸识别与人脸质量模型上线至小冰实时相机系统，落地嵌入式端侧 MobileNet 模型并建立人脸识别评测基准。",
          "交付微信短视频配文与日本小冰 Rinna 宠物狗识别功能，并完成地标识别原型验证。",
        ],
      },
      {
        role: "Bing Search · 中日韩市场直达答案 — Applied Scientist",
        period: "2013 – 2015",
        bullets: [
          "搭建中日韩（CJK）市场答案触发流水线（别名打分、自动触发与反馈闭环），持续提升答案准确率与召回率。",
          "放开中国区答案数量限制并拓展页面新位置，提升答案收益（Answer Surplus）<strong>1.35%</strong>；推动日本区网页后触发上线，并将图片与视频排序模型移植至韩国市场。",
        ],
      },
    ],
    skills: [
      {
        category: "大模型与生成式 AI",
        items: "LLM Agents、Prompt Engineering、Context Grounding、多模态（图片/文件）输入、LLM 评测与 LLM-as-Judge、自动化评测流水线、Responsible AI。",
      },
      {
        category: "搜索、排序与推荐",
        items: "答案触发、Learning to Rank、个性化推荐、负反馈建模、指标体系设计、A/B 实验。",
      },
      {
        category: "计算机视觉",
        items: "CNNs、人脸检测与识别、人脸质量评估、图像描述（Image Captioning）、端侧模型（MobileNet）。",
      },
      {
        category: "工程与云平台",
        items: "Python、大规模数据流水线、Azure 在线服务、Azure AD 与联邦身份认证、安全灰度发布。",
      },
      {
        category: "技术领导力",
        items: "Tech Lead & DRI、跨地域协作（北京 / 雷德蒙德）、隐私与 RAI 评审、算力容量规划、工程师与实习生带教。",
      },
    ],
    sideProjects: [
      "<strong>鸭叽 AI 错题本</strong>（Web / 微信小程序）：面向家庭复习的 AI 作业批改、题图矢量重塑、举一反三与一键打印练习卷工具。",
      "<strong>Anchor</strong>（macOS）：轻量窗口级专注保护工具，通过菜单栏与全局快捷键锁定当前工作窗口，并支持优雅退出。",
      "<strong>ADT 海外获客与跟进 CRM</strong>：面向制造出海场景的线索发现、相关性打分、多源邮箱核验与人审邮件跟进流水线。",
      "<strong>naval-advisor</strong>（开源 Skill · github.com/xiaocliuAI/naval-skill）：跨平台 AI Agent 决策校准 Skill。",
    ],
    education: [
      {
        school: "哈尔滨工业大学（Harbin Institute of Technology）",
        degree: "硕士学位",
        period: "2011 – 2013",
      },
      {
        school: "哈尔滨工程大学（Harbin Engineering University）",
        degree: "学士学位",
        period: "2007 – 2011",
      },
    ],
  },
  en: {
    pageTitle: "Chunyan Liu — Résumé",
    ui: {
      back: "Back to Home",
      print: "Export PDF",
      toLight: "Paper Light",
      toDark: "Dark Mode",
    },
    header: {
      title: "PRINCIPAL APPLIED SCIENTIST · LLM PRODUCTS · SEARCH & RECOMMENDATION · COMPUTER VISION",
      location: "Beijing, China",
    },
    sections: {
      summary: "Professional Summary",
      achievements: "Selected Achievements",
      experience: "Professional Experience",
      skills: "Core Skills",
      sideProjects: "Selected Independent Work & Open Source",
      education: "Education",
    },
    summary:
      "Principal Applied Scientist with <strong>13 years at Microsoft</strong> building consumer AI products across <strong>Bing, the XiaoIce chatbot, MSN, and Microsoft Edge</strong>. Works across the applied-AI stack (LLM agents and evaluation, search and ranking, recommendation, computer vision) and takes features from prototype to global launch. Currently tech lead and accountable owner for LLM features in Edge, leading small teams and partnering across Beijing and Redmond. Bilingual in Chinese and English.",
    highlights: [
      {
        metric: "Groundedness <span>+5.5</span> · Accuracy <span>+3.5</span>",
        desc: "Context-aware AI search in Edge, while cutting unnecessary web-search calls from 34% to 8%.",
      },
      {
        metric: "<span>70M</span> Requests / Day",
        desc: "Built Edge's Site & App Index platform serving 5+ product surfaces; grew site-icon index 10.4x.",
      },
      {
        metric: "CTR <span>+4.3%</span> · Add-Site <span>+24% / +28%</span>",
        desc: "Lifted Edge mobile Top Sites click-through by 4.3% and add-site success by 24% (iOS) and 28% (Android).",
      },
      {
        metric: "Flagship <span>High-Traffic</span> Feature",
        desc: "Designed and shipped XiaoIce's personalized face-beauty feature end to end and a 130K+ celebrity index.",
      },
    ],
    companyMeta: "Microsoft Corporation · Beijing, China | 2013 – Present",
    experience: [
      {
        role: "Microsoft Edge · AI & Machine Learning — Principal Applied Scientist, Tech Lead",
        period: "2022 – Present",
        initiatives: [
          {
            title: "Context-aware AI search in Edge",
            period: "2026",
            bullets: [
              "Lead a four-person team that owns user context (open tabs, images, files, screen capture) in Edge's AI search mode, and the quality gate for every Edge release flight.",
              "Redesigned answer-generation prompts to treat the user's own content as primary evidence: <strong>groundedness +5.5</strong>, <strong>factual accuracy +3.5</strong>, web-search calls from <strong>34% to 8%</strong>; outscored the previous Copilot backend on groundedness (96.9 vs 93.5).",
              "Built the evaluation stack: context-specific metrics, tab, image and file test sets, and automated scorecards for every backend change, now moving toward agent-run evaluation.",
              "Prototyped automatic tab selection and screenshot-to-AI-search end to end; partnering on an on-device model to reduce latency, LLM cost and privacy exposure.",
              "Shifted Edge from integrating after Bing ships to co-building inside Bing's AI search, so Edge flights follow directly behind Bing.",
            ],
          },
          {
            title: "Edge Journeys, LLM task-continuation agent",
            period: "2025 – Present",
            bullets: [
              "Tech lead and DRI for an LLM agent that helps users pick up and finish ongoing tasks across consumer and enterprise Edge, from design through GA and ongoing quality.",
              "Wrote the system design (API contract, flight gating, input and output safety, data handling, performance targets, rollout gates) and the end-to-end authentication design.",
              "Moved the service onto Microsoft 365's shared AI hosting platform and unified consumer and enterprise on one backend; owned privacy, Responsible AI and compliance reviews and LLM GPU capacity.",
            ],
          },
          {
            title: "Site & App Index, address bar and mobile",
            period: "2022 – 2024",
            bullets: [
              "Built and led (three engineers) the Site & App Index, a metadata, icon and search service for websites, web apps and extensions, adopted by 5+ Edge surfaces at <strong>70M requests a day</strong>.",
              "Grew the site-icon index <strong>10.4x</strong> (77K to 802K) and the app index to 456K; coverage 79% and 90%.",
              "Shipped Top Sites title reformulation on mobile (<strong>CTR +4.3%</strong>), the add-site redesign (<strong>add success +24% iOS, +28% Android</strong>), the Edge sidebar app store (open rate +0.6%, engagement +1.9%) and a new extension search ranker (<strong>conversion +3.9%</strong>).",
              "Proposed and shipped an address-bar satisfaction metric (a ship criterion) and direct-navigation suggestions.",
              "Delivered AI image-viewer features (smart erase, super-resolution, background blur) and AI browser themes.",
              "Served as the team's budget and security champion: planned compute capacity and moved service authentication to federated identity credentials.",
            ],
          },
        ],
      },
      {
        role: "MSN News & Feeds · Recommendation — Applied Scientist",
        period: "2020 – 2022",
        bullets: [
          "Built negative-feedback modeling for the MSN news feed from scratch (near-real-time processor, training data, offline and online evaluation) and shipped the first version globally in March 2021.",
          'Trained models combining topic and embedding features; shipped "hide topic" in the interest manager and a stronger demotion algorithm that resolved a large share of user complaints.',
        ],
      },
      {
        role: "XiaoIce AI Chatbot · Computer Vision — Applied Scientist",
        period: "2015 – 2020",
        bullets: [
          "Designed and shipped personalized face beauty end to end with PM, design and backend partners; it became one of XiaoIce's most popular high-traffic features.",
          "Built a <strong>130K+</strong> celebrity recognition index linked to the knowledge graph, with a pipeline that adds new celebrities as they trend, and retired the legacy service.",
          "Shipped face-recognition and face-quality models to XiaoIce's real-time camera system and a MobileNet model for embedded devices; built the face-recognition benchmark.",
          "Shipped image commenting for WeChat short videos and dog recognition for Rinna, XiaoIce's Japanese counterpart; built a landmark-recognition prototype.",
        ],
      },
      {
        role: "Bing Search · Answers for Chinese, Japanese and Korean Markets — Applied Scientist",
        period: "2013 – 2015",
        bullets: [
          "Built answer-triggering pipelines (alias scoring, auto-triggering, feedback loop) that improved answer precision and recall in CJK markets.",
          "Removed answer-count limits and opened new page positions in China, raising answer surplus by <strong>1.35%</strong>; enabled post-web answer triggering in Japan and ported image and video rankers to Korea.",
        ],
      },
    ],
    skills: [
      {
        category: "LLM & GenAI",
        items: "LLM agents, prompt engineering, context grounding, multimodal (image and file) inputs, LLM evaluation and LLM-as-judge, automated evaluation pipelines, Responsible AI.",
      },
      {
        category: "Search, Ranking & Recommendation",
        items: "Answer triggering, learning to rank, personalization, negative-feedback modeling, metric design, A/B experimentation.",
      },
      {
        category: "Computer Vision",
        items: "CNNs, face detection and recognition, face-quality models, image captioning, on-device models (MobileNet).",
      },
      {
        category: "Engineering",
        items: "Python, large-scale data pipelines, online services on Azure, Azure AD and federated identity, safe deployment.",
      },
      {
        category: "Leadership",
        items: "Tech lead and DRI, cross-geo partner management, privacy and RAI reviews, capacity planning, mentoring engineers and interns.",
      },
    ],
    sideProjects: [
      "<strong>Yaji AI Errorbook</strong> (Web & WeChat Mini Program): AI homework review, diagram reconstruction, similar-problem practice, and printable worksheets for families.",
      "<strong>Anchor</strong> (macOS): Lightweight window-level focus utility with menu-bar controls, global shortcuts, and a calm exit flow.",
      "<strong>ADT Overseas Lead-Gen & Outreach CRM</strong>: End-to-end B2B lead discovery, scoring, multi-source email verification, and human-reviewed English outreach pipeline.",
      "<strong>naval-advisor</strong> (Open-Source Skill · github.com/xiaocliuAI/naval-skill): Cross-agent decision-making Skill built on The Almanack of Naval Ravikant.",
    ],
    education: [
      {
        school: "Harbin Institute of Technology",
        degree: "Master's Degree",
        period: "2011 – 2013",
      },
      {
        school: "Harbin Engineering University",
        degree: "Bachelor's Degree",
        period: "2007 – 2011",
      },
    ],
  },
};

function getByPath(obj, path) {
  return path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), obj);
}

function getInitialLang() {
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "en" || param === "zh") return param;
  const saved = localStorage.getItem("site-lang");
  if (saved === "en" || saved === "zh") return saved;
  return "zh";
}

function getInitialTheme() {
  const saved = localStorage.getItem("resume-theme");
  if (saved === "light" || saved === "dark") return saved;
  return "light";
}

let currentLang = getInitialLang();
let currentTheme = getInitialTheme();

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("resume-theme", theme);
  const label = document.getElementById("theme-label");
  if (label) {
    const ui = RESUME_DATA[currentLang].ui;
    label.textContent = theme === "dark" ? ui.toLight : ui.toDark;
  }
}

function renderResume(lang) {
  const d = RESUME_DATA[lang] || RESUME_DATA.zh;
  currentLang = lang;
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  document.title = d.pageTitle;
  localStorage.setItem("site-lang", lang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = getByPath(d, key);
    if (typeof val !== "string") return;
    if (key === "summary") {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  const companyMeta = document.getElementById("company-meta");
  if (companyMeta) companyMeta.textContent = d.companyMeta;

  const highlightsEl = document.getElementById("highlights-grid");
  if (highlightsEl) {
    highlightsEl.innerHTML = d.highlights
      .map(
        (h) => `
        <div class="highlight-card">
          <div class="highlight-metric">${h.metric}</div>
          <p class="highlight-desc">${h.desc}</p>
        </div>`
      )
      .join("");
  }

  const timelineEl = document.getElementById("experience-timeline");
  if (timelineEl) {
    timelineEl.innerHTML = d.experience
      .map((role) => {
        const inner = role.initiatives
          ? role.initiatives
              .map(
                (init) => `
              <div class="sub-initiative">
                <h4 class="sub-title">${init.title} <span>${init.period}</span></h4>
                <ul class="bullet-list">${init.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
              </div>`
              )
              .join("")
          : `<ul class="bullet-list">${role.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`;

        return `
          <article class="role-block">
            <div class="role-head">
              <h3 class="role-title">${role.role}</h3>
              <span class="role-period">${role.period}</span>
            </div>
            ${inner}
          </article>`;
      })
      .join("");
  }

  const skillsEl = document.getElementById("skills-grid");
  if (skillsEl) {
    skillsEl.innerHTML = d.skills
      .map(
        (s) => `
        <div class="skill-group">
          <dt>${s.category}</dt>
          <dd>${s.items}</dd>
        </div>`
      )
      .join("");
  }

  const sideEl = document.getElementById("side-projects-list");
  if (sideEl) {
    sideEl.innerHTML = (d.sideProjects || []).map((item) => `<li>${item}</li>`).join("");
  }

  const eduEl = document.getElementById("edu-list");
  if (eduEl) {
    eduEl.innerHTML = d.education
      .map(
        (e) => `
        <li class="edu-item">
          <div>
            <span class="edu-school">${e.school}</span>
            <span class="edu-degree">· ${e.degree}</span>
          </div>
          <span class="edu-period">${e.period}</span>
        </li>`
      )
      .join("");
  }

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) langBtn.textContent = lang === "zh" ? "EN" : "中文";

  applyTheme(currentTheme);
}

function initSpotlight() {
  const el = document.getElementById("spotlight");
  if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.addEventListener(
    "pointermove",
    (e) => {
      el.style.background = `radial-gradient(640px at ${e.clientX}px ${e.clientY}px, rgba(29, 78, 216, 0.14), transparent 80%)`;
    },
    { passive: true }
  );
}

document.addEventListener("DOMContentLoaded", () => {
  renderResume(currentLang);
  initSpotlight();

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    renderResume(currentLang === "zh" ? "en" : "zh");
  });

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  document.getElementById("print-btn")?.addEventListener("click", () => {
    window.print();
  });
});
