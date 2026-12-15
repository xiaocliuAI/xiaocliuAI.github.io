/**
 * 项目展示配置（一处修改，全站生效）
 *
 * 如何添加真实截图 / 短视频 / 外链：
 * 1. 截图放到：assets/images/<文件名>.png（或 .jpg / .webp），建议 16:10 或 16:9
 * 2. 短视频放到：assets/videos/<文件名>.mp4，建议 15–45 秒、H.264 编码、< 10MB
 * 3. 在对应项目里填上 screenshot / video / primaryUrl / links，保存并 git push 即可。
 *    留空（""）的元素会自动隐藏，不会出现破图或死链。
 */
window.PROJECTS_CONFIG = [
  {
    id: "errorbook",
    screenshot: "./assets/images/errorbook.png",
    video: "",      // 例如："./assets/videos/errorbook-demo.mp4"
    videoDuration: "", // 例如："0:30"
    primaryUrl: "", // 例如："https://your-errorbook-url.com"
    links: [
      // { label: { zh: "在线体验", en: "Live Site" }, url: "https://..." },
      // { label: { zh: "小红书", en: "Xiaohongshu" }, url: "https://..." },
    ],
    zh: {
      meta: "AI × 教育",
      title: "鸭叽 AI 错题本",
      desc: "面向家庭复习场景的 AI 作业批改与错题整理工具（Web + 微信小程序）。串联拍照核对、题图去手写与矢量重塑、举一反三到一键打印练习卷，降低家长和孩子的日常整理成本。",
      tags: ["Web", "微信小程序", "Multimodal AI"],
    },
    en: {
      meta: "AI × EDUCATION",
      title: "Yaji AI Errorbook",
      desc: "An AI homework review and mistake-tracking tool (Web & WeChat Mini Program) for families. Connects photo capture, diagram cleanup and reconstruction, similar-problem practice, and one-click printable worksheets.",
      tags: ["Web", "WeChat Mini Program", "Multimodal AI"],
    },
  },
  {
    id: "anchor",
    screenshot: "./assets/images/anchor.png",
    video: "",      // 例如："./assets/videos/anchor-demo.mp4"
    videoDuration: "",
    primaryUrl: "",
    links: [
      // { label: { zh: "产品介绍", en: "Overview" }, url: "https://..." },
    ],
    zh: {
      meta: "桌面工具",
      title: "Anchor · macOS 窗口专注保护",
      desc: "轻量、人性化的窗口级专注保护工具。通过菜单栏与全局快捷键锁定当前工作窗口，挡住多窗口来回切换带来的注意力碎片化，同时为突发事项保留随时优雅退出的余地。",
      tags: ["macOS", "Menu Bar", "专注保护"],
    },
    en: {
      meta: "DESKTOP APP",
      title: "Anchor · macOS Focus Utility",
      desc: "A lightweight, humane window-level focus tool for macOS. Lock into your active window via the menu bar or shortcut to curb context-switching, while keeping a calm escape hatch for real interruptions.",
      tags: ["macOS", "Menu Bar", "Focus"],
    },
  },
  {
    id: "adt",
    screenshot: "./assets/images/adt-crm.png",
    video: "",      // 例如："./assets/videos/adt-demo.mp4"
    videoDuration: "",
    primaryUrl: "",
    links: [],
    zh: {
      meta: "B2B 出海",
      title: "ADT 海外获客与跟进 CRM",
      desc: "面向 B2B 制造出海团队的智能获客与邮件跟进系统。基于分阶段评估流水线串联线索发现、相关性打分、多源邮箱核验、个性化英文开发信生成与跟进看板，坚持发信前人审与端到端可追溯。",
      tags: ["Lead-Gen Pipeline", "Email CRM", "Human-in-the-Loop"],
    },
    en: {
      meta: "B2B EXPORT",
      title: "ADT Overseas Lead-Gen & Outreach CRM",
      desc: "An AI-assisted B2B lead-generation and outreach CRM for industrial export teams. Connects lead discovery, relevance scoring, multi-source email verification, personalized English outreach, and follow-up tracking with human-in-the-loop review.",
      tags: ["Lead-Gen Pipeline", "Email CRM", "Human-in-the-Loop"],
    },
  },
  {
    id: "shijie",
    screenshot: "./assets/images/shijie-ai.png",
    video: "",
    videoDuration: "",
    primaryUrl: "", // 例如小红书主页链接
    links: [
      // { label: { zh: "小红书主页", en: "Xiaohongshu" }, url: "https://..." },
      // { label: { zh: "公众号", en: "WeChat" }, url: "https://..." },
    ],
    zh: {
      meta: "内容与实测",
      title: "师姐带你玩儿AI",
      desc: "面向非技术与跨界实践者的 AI 实战专栏。聚焦一手模型实测对比、工具排雷选型与可直接复用的落地工作流，力求克制、可验证、说人话。",
      tags: ["小红书", "公众号", "一线实测"],
    },
    en: {
      meta: "WRITING",
      title: "Shijie Plays AI",
      desc: "Practical AI field notes for non-specialists and cross-disciplinary builders. Focused on first-hand model benchmarks, candid tool selection guides, and repeatable workflows.",
      tags: ["Xiaohongshu", "WeChat", "Field Notes"],
    },
  },
  {
    id: "naval",
    screenshot: "./assets/images/naval-skill.png",
    video: "",
    videoDuration: "",
    primaryUrl: "https://github.com/xiaocliuAI/naval-skill",
    links: [
      { label: { zh: "GitHub 仓库", en: "GitHub Repo" }, url: "https://github.com/xiaocliuAI/naval-skill" },
    ],
    zh: {
      meta: "开源 Skill",
      title: "naval-advisor",
      desc: "将《纳瓦尔宝典》思维模型封装为跨平台 AI Agent Skill，作为职业选择、项目取舍与个人决策时的冷静校准器；日常写代码与处理事务时自动保持静默。",
      tags: ["Open Source", "Agent Skill", "Mental Models"],
    },
    en: {
      meta: "OPEN SOURCE",
      title: "naval-advisor",
      desc: "An open-source cross-agent Skill built on the mental models of The Almanack of Naval Ravikant. Serves as a calm sounding board for career and direction choices, staying silent during routine technical work.",
      tags: ["Open Source", "Agent Skill", "Mental Models"],
    },
  },
  {
    id: "enterprise",
    screenshot: "./assets/images/enterprise-kb.png",
    video: "",
    videoDuration: "",
    primaryUrl: "",
    links: [],
    zh: {
      meta: "企业实践",
      title: "企业 AI 知识库与 Agent 架构实践",
      desc: "面向真实企业环境的知识库与对话助手落地探索：处理微盘与群聊资料的权限边界、版本持续更新以及常见办公文档协作，并用可扩展的 Skill / MCP 架构接入日常工作流。",
      tags: ["Knowledge Base", "MCP / Skills", "Workflow"],
    },
    en: {
      meta: "ENTERPRISE",
      title: "Enterprise AI Knowledge & Agent Workflows",
      desc: "Hands-on architecture and practice for enterprise knowledge bases and conversational agents: permission boundaries, continuous sync from team drives and chats, office docs, and extensible Skill / MCP integration.",
      tags: ["Knowledge Base", "MCP / Skills", "Workflow"],
    },
  },
];
