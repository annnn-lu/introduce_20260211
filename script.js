/* =========================
   i18n (single source of truth)
   ========================= */

const DEFAULT_LANG = "zh-TW";

const I18N = {
  "zh-TW": {
    header: { name: "盧韻安", name_en: "Yun An Lu" },
    nav: {
      home: "首頁",
      about: "關於我",
      experience: "工作經歷",
      lab: "研究&論文",
      works: "作品",
      skills: "技能",
      contact: "聯絡",
    },
    common: {
      more_highlights: "More",
      collapse_highlights: "Less",
      more: "More",
      less: "Less",
      project_link: "作品連結 →",
      back_to_top: "Back ↑",
    },
    hero: {
      photo_label: "盧韻安 | Project Engineer",
      photo_alt: "盧韻安個人照片",
      title: "專案工程師",
      subtitle: "企業數位轉型 × 系統導入",
      tag_erp: "ERP",
      tag_flow: "流程設計",
      tag_comm: "跨部門溝通",
      tag_impl: "系統落地",
      card1_title: "專案工程師",
      card1_desc: "將企業需求轉化為可落地的數位系統與流程",
      card2_title: "跨域整合背景",
      card2_desc: "商管 × 理工 × ESG，理解不同角色的關注點",
      more1_title: "核心能力",
      more1_desc: "需求釐清、流程設計、文件與系統落地",
      more2_title: "關鍵角色",
      more2_desc: "跨部門與技術團隊之間的溝通橋樑",
      btn_contact: "Contact Me",
      btn_works: "View Works",
      btn_slides: "View Slides →",
    },

    about: {
      heading: "關於我｜About Me",
      kicker: "PROFILE",
      name_primary: "盧韻安",
      name_secondary: "Debbie Lu",
      role: "專案工程師",
      quote: "在模糊需求中，將想法轉為可執行的系統與流程。",
      hobby_title: "興趣",
      hobby_1: "旅遊",
      hobby_2: "露營",
      hobby_3: "馬拉松",
      mbti_title: "MBTI:ISFJ-A",
      mbti_trait_1: "明確指令",
      mbti_trait_2: "面對面溝通",
      mbti_trait_3: "重視邏輯與細節",
      note_tag: "NOTE",
      note_text: "See more in Pick me.",
      pick_link: "Pick me →",
      edu_heading: "🎓 學歷 Education",
      edu_1_title: "中正大學｜碩士",
      edu_1_major: "企業管理研究所",
      edu_2_title: "中原大學｜學士",
      edu_2_major: "主修：物理系光電材料組",
      edu_3_title: "中原大學｜學士",
      edu_3_major: "輔修：工業系工業工程組",
    },

    experience: {
      heading: "工作經歷｜Experience",
      work04: {
        kicker: "WORK 04",
        title: "三洋維士比集團｜專案工程師",
        time: "2026 / 01 ～ now",
        highlight: "協助企業數位轉型與內部系統導入，橫跨需求、文件與教育訓練。",
        ul_1: "協助集團數位轉型。",
        ul_2: "撰寫技術文件。",
        ul_3: "教育訓練與技術支援。",
        d_1: "協助集團數位轉型（ERP 系統、電子簽核）。",
        d_2: "撰寫系統需求規格、設計文件、實施計畫。",
        d_3: "協助教育訓練，提供技術支援與問題排除。",
      },
      work03: {
        kicker: "WORK 03",
        title: "肚肚股份有限公司｜品牌專案經理",
        time: "2024 / 09 ～ 2025 / 12",
        highlight: "大型連鎖品牌、科技廠 POS 系統導入；管理多專案並成功落地需求。",
        ul_1_tail: " 間門市系統導入。",
        ul_2_tail: " 件專案並行管理。",
        ul_3: "建立 SOP 與需求評估。",
        d_1: "主導超過 1,300+ 門市（美芝城、Qburger、王品、客美多）。",
        d_1b: "推動科技廠員工餐廳 POS 上線（輝達、聯發科），負責會議與需求評估。",
        d_2_prefix: "同時管理 ",
        d_2_suffix: " 件專案，使用 WBS、甘特圖控管進度。",
        d_3: "跨部門協作並推動多項客製化功能落地。",
        d_4: "建立 SOP、需求評估與功能排序機制。",
        d_5: "參與海外導入與市場拓展評估。",
      },
      intern02: {
        kicker: "INTERN 02",
        title: "亞福儲能股份有限公司｜數據分析實習生",
        time: "2022 / 03 ～ 2024 / 06",
        highlight: "負責產業與技術資料分析，支援研發與策略簡報決策",
        ul_1: "電池技術分析與彙整。",
        ul_2: "專利與節能資料分析。",
        ul_3: "團隊簡報製作。",
        d_1: "分析電池技術與安規文獻 30 篇。",
        d_2: "專利資料（快充、無線充電、節能應用）20 篇。",
        d_3: "產業與價值鏈報告 10 篇。",
        d_4: "支援 Mentor 進行簡報與研發策略分析。",
      },
      intern01: {
        kicker: "INTERN 01",
        title: "浚展科技股份有限公司｜實習生",
        time: "2020 / 07 ～ 2020 / 09",
        highlight: "參與市場開發與技術專案，建立對產業與客戶需求的理解",
        ul_1: "國內外客戶開發。",
        ul_2: "客戶需求評估。",
        d_1: "潛在客戶開發與產品介紹、需求確認。",
        d_2: "參與光學影像相關技術專案。",
        d_3: "參與展會專案（螺絲螺帽展）。",
        d_4: "供應商評估分析。",
      },
    },

    skills: {
      heading: "技能｜Skills",
      g1_title: "基礎前端設計｜Frontend / UI",
      g1_t1: "HTML / Pug",
      g1_t2: "CSS / Sass",
      g1_t3: "JavaScript / jQuery",
      g2_title: "資料分析 & 其他｜Data Analysis & Others",
      g2_t1: "Excel（樞紐分析）",
      g2_t2: "PowerPoint",
      g2_t3: "DEA（資料包絡分析）",
      g2_t4: "AutoCAD",
      g3_title: "專案管理｜Project Management",
      g3_t1: "WBS / 甘特圖",
      g3_t2: "需求分析",
      g3_t3: "技術文件撰寫",
      g4_title: "語言｜Language",
      g4_t1: "English（TOEIC 750｜Listening & Reading）",
    },

    lab: {
      heading: "研究 ＆論文｜Lab & Thesis",
      lab1: {
        kicker: "研究室",
        title: "磁性奈米研究室",
        deck: "使用 XRD 與拉曼分析磁性材料特性",
        spec1_k: "研究主題",
        spec1_v: "Fe 相關磁性材料特性",
        spec2_k: "使用工具",
        spec2_v: "XRD｜拉曼（Raman）",
        spec3_k: "我的貢獻",
        spec3_v: "實驗流程建立與資料分析解讀",
        p1: "- 奈米結構之磁性研究以磁性物質之磁特性為主體，透過不同方式合成奈米磁性粒子，並進一步分析其物理特性與材料行為。",
        p2: "- 建立實驗設計、量測到結果解讀的完整流程，提升研究效率與可重現性。",
      },
      thesis: {
        kicker: "論文",
        title: "航空業 ESG 效率評估（19 間航空公司）",
        deck: "以 DEA 評估 ESG 相關指標並比較效率差異",
        spec1_k: "研究方法",
        spec1_v: "DEA（資料包絡分析）",
        spec2_k: "研究重點",
        spec2_v: "ESG 指標納入效率模型與比較",
        spec3_k: "管理意涵",
        spec3_v: "提供策略參考與效率提升方向",
        topic: "論文題目：應用資料包絡分析法與集群分析評估國際航空公司之 ESG 經營效率",
        li_1: "研究方法：DEA（資料包絡分析）＋保證區域＋分群分析",
        li_2: "研究重點：ESG 指標納入效率模型、跨航空公司效率差異比較、ESG 表現與營運效率之關聯",
        li_3: "結論/價值：提供管理者、政策制定者與利害關係人理解現況並制定未來策略的參考",
        li_4: "關鍵字：DEA、保證區域、分群分析、ESG、效率、航空業",
      },
      proposal: {
        kicker: "商業提案",
        title: "資料應用與競賽提案（精選）",
        deck: "企劃書撰寫 × 團隊協作 × 資料蒐集與分析",
        spec1_k: "精選提案",
        spec1_v: "保誠人壽商業競賽",
        spec2_k: "精選提案",
        spec2_v: "內政部統計處資料應用競賽",
        spec3_k: "核心能力",
        spec3_v: "溝通協作｜企劃撰寫｜資料分析｜創新提案",
        li_1: "工作坊（營運模式）＋提案發想＋企劃書撰寫",
        li_2: "資料蒐集與應用、企劃書撰寫、數據分析與視覺化",
        li_3: "國科會計畫助理：程序理解、報帳流程、資料收集與整理",
      },
    },

    works: {
      heading: "作品｜Works",
      do_label: "I do...",
      w1: {
        title: "動態天氣盒子｜Weather Box",
        desc: "SVG＋CSS Animation 製作晴／雨／多雲狀態切換與動態情境。",
        do_text: "SVG 繪製、動畫節奏、狀態視覺規則",
      },
      w2: {
        title: "手機介面互動｜Interaction Simulator",
        desc: "UI 切頁＋jQuery，模擬常見 App 互動流程與轉場節奏。",
        do_text: "版面結構、切頁邏輯、互動流程與轉場",
      },
      w3: {
        title: "政府｜地下水影片製作",
        desc: "將議題內容轉成視覺敘事，強化可理解性與觀看節奏。",
        do_text: "內容發想、分鏡方向、後製效果（字卡／轉場／節奏）",
      },
    },

    contact: {
      name: "盧韻安｜Yun An Lu",
      role: "專案工程師｜數位轉型・系統導入",
      location: "高雄, 台灣",
    },
  },

  en: {
    header: { name: "Yun An Lu", name_en: "Debbie Lu" },
    nav: {
      home: "Home",
      about: "About Me",
      experience: "Experience",
      lab: "Lab & Thesis",
      works: "Works",
      skills: "Skills",
      contact: "Contact",
    },
    common: {
      more_highlights: "More highlights",
      collapse_highlights: "Collapse",
      more: "more",
      less: "less",
      project_link: "View →",
      back_to_top: "Back to Top ↑",
    },
    hero: {
      photo_label: "Yun An Lu | Project Engineer",
      photo_alt: "Portrait photo of Yun An Lu",
      title: "Project Engineer",
      subtitle: "Digital Transformation × System Implementation",
      tag_erp: "ERP",
      tag_flow: "Process Design",
      tag_comm: "Cross-team Communication",
      tag_impl: "Implementation",
      card1_title: "Project Engineer",
      card1_desc: "Turn business needs into deliverable digital solutions and streamlined processes.",
      card2_title: "Cross-domain Background",
      card2_desc: "Business × Engineering × ESG — align priorities across different roles.",
      more1_title: "Core Strengths",
      more1_desc: "Requirement scoping, process design, documentation, and end-to-end implementation.",
      more2_title: "Key Role",
      more2_desc: "Serve as a communication bridge between cross-functional stakeholders and engineering teams.",
      btn_contact: "Contact Me",
      btn_works: "View Works",
      btn_slides: "View Slides →",
    },

    about: {
      heading: "About Me",
      kicker: "PROFILE",
      name_primary: "Yun-An Lu",
      name_secondary: "Debbie Lu",
      role: "Project Engineer",
      quote: "I turn ambiguous requirements into executable systems and processes.",
      hobby_title: "Interests",
      hobby_1: "Travel",
      hobby_2: "Camping",
      hobby_3: "Marathon Running",
      mbti_title: "MBTI: ISFJ-A",
      mbti_trait_1: "Clear instructions",
      mbti_trait_2: "Face-to-face communication",
      mbti_trait_3: "Strong attention to logic and detail.",
      note_tag: "NOTE",
      note_text: "See more in Pick me.",
      pick_link: "Pick me →",
      edu_heading: "🎓 Education",
      edu_1_title: "National Chung Cheng University | M.S.",
      edu_1_major: "Master of Business Administration",
      edu_2_title: "Chung Yuan Christian University | B.S.",
      edu_2_major: "Major: Physics (Optoelectronic Materials)",
      edu_3_title: "Chung Yuan Christian University | B.S.",
      edu_3_major: "Minor: Industrial Engineering",
    },

    experience: {
      heading: "Experience",
      work04: {
        kicker: "WORK 04",
        title: "Sanyo Pharmaceutical Co., Ltd. | Project Engineer",
        time: "Jan 2026 – Present",
        highlight:
          "Support digital transformation and internal system implementations across requirements, documentation, and training.",
        ul_1: "Support group-wide digital transformation initiatives.",
        ul_2: "Produced technical documentation.",
        ul_3: "Delivered user training and provided technical support.",
        d_1: "Support transformation projects (ERP systems, e-approval workflows).",
        d_2: "Produce requirement specs, design docs, and implementation plans.",
        d_3: "Assist training, troubleshooting, and ongoing support.",
      },
      work03: {
        kicker: "WORK 03",
        title: "Dudoo Co., Ltd. | Account Manager",
        time: "Sep 2024 – Dec 2025",
        highlight:
          "Led POS deployments for major restaurant chains and for tech-company cafeterias; managed multiple concurrent projects and delivered customized requirements.",
        ul_1_tail: " stores deployed.",
        ul_2_tail: " concurrent projects managed.",
        ul_3: "Built SOPs and requirement evaluation process.",
        d_1: "Led deployments for 1,300+ stores (brands incl. MACC, Qburger, Wowprime,  Komeda's Coffee).",
        d_1b: "Supported for tech-company employee cafeterias (NVIDIA, MediaTek), coordinating customers meetings and conducting requirement assessment.",
  d_2_prefix: "Managed ",
        d_2_suffix: " projects concurrently using WBS and Gantt charts.",
        d_3: "Coordinated cross-functional teams to deliver customized features.",
        d_4: "Established SOPs, requirement triage, and prioritization.",
        d_5: "Participated in overseas rollout and market expansion assessment.",
      },
      intern02: {
        kicker: "INTERN 02",
        title: "APh ePower Co., Ltd. | Data Analysis Intern",
        time: "Mar 2022 – Jun 2024",
        highlight:
          "Analyzed industry and technical information to support R&D and strategic decision-making.",
        ul_1: "Battery technology analysis and synthesis.",
        ul_2: "Patent & energy-saving data analysis.",
        ul_3: "Team presentation support.",
        d_1: "Reviewed 30 papers on battery tech and safety standards.",
        d_2: "Analyzed 20 patents (fast charging, wireless charging, energy-saving applications).",
        d_3: "Produced 10 industry and value-chain reports.",
        d_4: "Supported mentor with strategy slides and R&D analysis.",
      },
      intern01: {
        kicker: "INTERN 01",
        title: "CHUN CHAN TECH CO., LTD. | Intern",
        time: "Jul 2020 – Sep 2020",
        highlight:
          "Worked on market development and technical projects to better understand industry and customer needs.",
        ul_1: "Domestic & international client development.",
        ul_2: "Customer requirement assessment.",
        d_1: "Prospecting, product intro, and requirement confirmation.",
        d_2: "Contributed to optical imaging related technical projects.",
        d_3: "Supported exhibition project (screws & nuts expo).",
        d_4: "Vendor evaluation and analysis.",
      },
    },

    skills: {
      heading: "Skills",
      g1_title: "Frontend / UI",
      g1_t1: "HTML / Pug",
      g1_t2: "CSS / Sass",
      g1_t3: "JavaScript / jQuery",
      g2_title: "Data Analysis",
      g2_t1: "Excel (Pivot Tables)",
      g2_t2: "PowerPoint",
      g2_t3: "DEA (Data Envelopment Analysis)",
      g2_t3: "AutoCAD",
      g3_title: "Project Management",
      g3_t1: "WBS / Gantt Charts",
      g3_t2: "Requirement Analysis",
      g3_t3: "Technical Documentation",
      g4_title: "Language",
      g4_t1: "English (TOEIC 750 | Listening & Reading)",
    },

    lab: {
      heading: "Lab & Thesis",
      lab1: {
        kicker: "LAB",
        title: "Magnetic Nanomaterials Lab",
        deck: "Characterized magnetic materials with XRD and Raman analysis",
        spec1_k: "Topic",
        spec1_v: "Fe-related magnetic material properties",
        spec2_k: "Tools",
        spec2_v: "XRD | Raman",
        spec3_k: "My role",
        spec3_v: "Experiment workflow + data interpretation",
        p1: "- Synthesized nanoscale magnetic particles and analyzed physical properties and material behavior.",
        p2: "- Built an end-to-end workflow from design to measurement and interpretation to improve efficiency and reproducibility.",
      },
      thesis: {
        kicker: "THESIS",
        title: "Applying Data Envelopment Analysis and Cluster Analysis to Evaluate the ESG Operational Efficiency of International Airlines",
        deck: "Used DEA to evaluate ESG-related indicators and compare efficiency",
        spec1_k: "Method",
        spec1_v: "DEA (Data Envelopment Analysis)",
        spec2_k: "Focus",
        spec2_v: "Integrating ESG into efficiency models",
        spec3_k: "Implication",
        spec3_v: "Strategy insights and improvement directions",
        topic:
          "Thesis: Evaluating Airline ESG Performance Using DEA — A Study of 19 International Airlines",
        li_1: "Method: DEA + Assurance Region + Clustering",
        li_2: "Focus: ESG in efficiency models, cross-airline comparisons, ESG vs. operating efficiency",
        li_3: "Value: Practical references for managers, policymakers, and stakeholders",
        li_4: "Keywords: DEA, Assurance Region, Clustering, ESG, Efficiency, Airline industry",
      },
      proposal: {
        kicker: "PROPOSAL",
        title: "Data Competitions & Business Proposals (Selected)",
        deck: "Proposal writing × teamwork × data collection & analysis",
        spec1_k: "Selected",
        spec1_v: "Prudential Life business competition",
        spec2_k: "Selected",
        spec2_v: "MOI statistics data application competition",
        spec3_k: "Skills",
        spec3_v: "Collaboration | Proposal writing | Data analysis | Innovation",
        li_1: "Workshops (business model) + ideation + proposal writing",
        li_2: "Data collection & application, analytics, and visualization",
        li_3: "NSTC project assistant: process familiarity, reimbursements, data collection & organization",
      },
    },

    works: {
      heading: "Works",
      do_label: "I do...",
      w1: {
        title: "Weather Box",
        desc: "Built animated weather states (sunny/rainy/cloudy) with SVG and CSS animations.",
        do_text: "SVG drawing, animation timing, state visual rules",
      },
      w2: {
        title: "Interaction Simulator",
        desc: "Simulated common app flows with UI paging and jQuery, including transition timing.",
        do_text: "Layout structure, navigation logic, interaction flow & transitions",
      },
      w3: {
        title: "Groundwater Video Production",
        desc: "Turned policy content into visual storytelling for better clarity and pacing.",
        do_text: "Ideation, storyboard direction, post-production (titles/transitions/pacing)",
      },
    },

    contact: {
      name: "Yun An Lu",
      role: "Project Engineer | Digital Transformation & System Implementation",
      location: "Kaohsiung, Taiwan",
    },
  },
};

/* =========================
   helpers
   ========================= */

function getByPath(obj, path) {
  return path.split(".").reduce((acc, k) => (acc && acc[k] != null ? acc[k] : null), obj);
}

function tr(dict, key, fallback) {
  const v = getByPath(dict, key);
  return v == null ? fallback : v;
}

function syncDynamicLabels(dict) {
  // Experience more/less label
  document.querySelectorAll(".exp_toggle").forEach((btn) => {
    const expanded =
      btn.getAttribute("aria-expanded") === "true" || btn.classList.contains("active");
    const label = expanded ? tr(dict, "common.less", "less") : tr(dict, "common.more", "more");
    const firstSpan = btn.querySelector("span");
    if (firstSpan) firstSpan.textContent = label;
  });

  // Hero highlights label
  const wrap = document.querySelector(".hero_moreWrap");
  const text = document.querySelector(".hero_moreBtn .moreText");
  if (wrap && text) {
    const isOpen = wrap.classList.contains("is-open");
    text.textContent = isOpen
      ? tr(dict, "common.collapse_highlights", "收合亮點")
      : tr(dict, "common.more_highlights", "更多亮點");
  }
}

/* =========================
   apply language
   ========================= */

function applyLang(lang) {
  const dict = I18N[lang] || I18N[DEFAULT_LANG];

  // html lang
  document.documentElement.lang = lang === "en" ? "en" : "zh-Hant-TW";

  // text nodes
  const nodes = document.querySelectorAll("[data-i18n]");
  nodes.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = getByPath(dict, key);
    if (val != null) {
      el.textContent = val;
    } else {
      console.warn("[i18n missing]", lang, key, el);
    }
  });

  // attributes: data-i18n-attr="alt:hero.photo_alt,aria-label:xxx"
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    const raw = el.getAttribute("data-i18n-attr") || "";
    raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((pair) => {
        const idx = pair.indexOf(":");
        if (idx === -1) return;
        const attr = pair.slice(0, idx).trim();
        const key = pair.slice(idx + 1).trim();
        const val = getByPath(dict, key);
        if (attr && val != null) el.setAttribute(attr, val);
      });
  });

  // sync dynamic labels (more/less etc.)
  syncDynamicLabels(dict);

  // toggle button text
  const btn = document.getElementById("langToggle");
  if (btn) btn.textContent = lang === "en" ? "中文" : "EN";

  localStorage.setItem("lang", lang);

  console.log("[i18n applied]", lang, "nodes:", nodes.length);
}

/* =========================
   init (DOM ready)
   ========================= */

document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion =
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const headerEl = document.querySelector(".header");
  const headerOffset = () => (headerEl ? headerEl.offsetHeight : 0) + 10;

  const getLangDict = () => {
    const lang = localStorage.getItem("lang") || DEFAULT_LANG;
    return I18N[lang] || I18N[DEFAULT_LANG];
  };

  const refreshDynamic = () => syncDynamicLabels(getLangDict());

   
  // init language
  const saved = localStorage.getItem("lang") || DEFAULT_LANG;
  applyLang(saved);

  // language toggle
  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const cur = localStorage.getItem("lang") || DEFAULT_LANG;
      applyLang(cur === "en" ? DEFAULT_LANG : "en");
    });
  }
  
  // Smooth scroll with sticky header offset
  document.querySelectorAll('.nav a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const hash = a.getAttribute("href");
      const target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset();

      window.scrollTo({
        top,
        behavior: reducedMotion ? "auto" : "smooth",
      });

      // A11y: move focus to section after scroll
      target.setAttribute("tabindex", "-1");
      setTimeout(() => target.focus(), reducedMotion ? 0 : 450);
    });
  });


   // Experience + Hero toggles (final)
  const closeHero = () => {
    const wrap = document.querySelector(".hero_moreWrap");
    const btn = document.querySelector(".hero_moreBtn");
    const panel = document.querySelector(".hero_more");
    if (!wrap || !btn || !panel) return;

    wrap.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    panel.setAttribute("hidden", "true");

    if (window.jQuery) window.jQuery(panel).stop(true, true).slideUp(reducedMotion ? 0 : 200);
    else panel.style.display = "none";

    refreshDynamic();
  };

  // --- Setup aria-controls / hidden defaults ---
  // Hero
  {
    const btn = document.querySelector(".hero_moreBtn");
    const panel = document.querySelector(".hero_more");
    if (btn && panel) {
      if (!panel.id) panel.id = "heroMorePanel";
      btn.setAttribute("aria-controls", panel.id);
      btn.setAttribute("aria-expanded", "false");
      panel.setAttribute("hidden", "true");
      if (!window.jQuery) panel.style.display = "none";
    }
  }

  // Experience
  document.querySelectorAll(".experience_item").forEach((item, idx) => {
    const btn = item.querySelector(".exp_toggle");
    const detail = item.querySelector(".exp_detail");
    if (!btn || !detail) return;

    if (!detail.id) detail.id = `expDetail_${idx}`;
    btn.setAttribute("aria-controls", detail.id);
    btn.setAttribute("aria-expanded", "false");
    detail.setAttribute("hidden", "true");
    if (!window.jQuery) detail.style.display = "none";
  });

  // --- Click handlers ---
  if (window.jQuery) {
    const $ = window.jQuery;

    // Experience: single-open accordion
    $(".experience_list").on("click", ".exp_toggle", function () {
      const $btn = $(this);
      const $item = $btn.closest(".experience_item");
      const $detail = $item.find(".exp_detail");
      const isOpen = $btn.hasClass("active");

      // close others
      $(".exp_toggle.active").not($btn).each(function () {
        const $b = $(this);
        const $it = $b.closest(".experience_item");
        const $d = $it.find(".exp_detail");
        $b.removeClass("active").attr("aria-expanded", "false");
        $d.attr("hidden", "true").stop(true, true).slideUp(reducedMotion ? 0 : 200);
      });

      // toggle current
      $btn.toggleClass("active", !isOpen).attr("aria-expanded", String(!isOpen));
      if (!isOpen) {
        $detail.removeAttr("hidden").stop(true, true).slideDown(reducedMotion ? 0 : 220);
      } else {
        $detail.attr("hidden", "true").stop(true, true).slideUp(reducedMotion ? 0 : 200);
      }

      refreshDynamic();
    });

    // Hero: slide + outside click + ESC
    $(".hero_moreBtn").on("click", function () {
      const $btn = $(this);
      const $wrap = $btn.closest(".hero_moreWrap");
      const $panel = $wrap.find(".hero_more");
      const willOpen = !$wrap.hasClass("is-open");

      $wrap.toggleClass("is-open", willOpen);
      $btn.attr("aria-expanded", String(willOpen));

      if (willOpen) {
        $panel.removeAttr("hidden").stop(true, true).slideDown(reducedMotion ? 0 : 220);
      } else {
        $panel.attr("hidden", "true").stop(true, true).slideUp(reducedMotion ? 0 : 200);
      }

      refreshDynamic();
    });

    $(document).on("click", function (e) {
      if (!$(e.target).closest(".hero_moreWrap").length) {
        const wrap = document.querySelector(".hero_moreWrap");
        if (wrap && wrap.classList.contains("is-open")) closeHero();
      }
    });

    $(document).on("keydown", function (e) {
      if (e.key === "Escape") {
        const wrap = document.querySelector(".hero_moreWrap");
        if (wrap && wrap.classList.contains("is-open")) {
          closeHero();
          const btn = document.querySelector(".hero_moreBtn");
          if (btn) btn.focus();
        }
      }
    });
  } else {
    // Vanilla fallback
    document.querySelectorAll(".exp_toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".experience_item");
        const detail = item ? item.querySelector(".exp_detail") : null;
        if (!detail) return;

        const willOpen = !btn.classList.contains("active");

        // close others
        document.querySelectorAll(".exp_toggle.active").forEach((b) => {
          if (b === btn) return;
          b.classList.remove("active");
          b.setAttribute("aria-expanded", "false");
          const it = b.closest(".experience_item");
          const d = it ? it.querySelector(".exp_detail") : null;
          if (d) {
            d.setAttribute("hidden", "true");
            d.style.display = "none";
          }
        });

        btn.classList.toggle("active", willOpen);
        btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        detail.style.display = willOpen ? "block" : "none";
        detail.toggleAttribute("hidden", !willOpen);

        refreshDynamic();
      });
    });

    document.querySelectorAll(".hero_moreBtn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const wrap = btn.closest(".hero_moreWrap");
        const panel = wrap ? wrap.querySelector(".hero_more") : null;
        if (!wrap || !panel) return;

        const willOpen = !wrap.classList.contains("is-open");
        wrap.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        panel.style.display = willOpen ? "block" : "none";
        panel.toggleAttribute("hidden", !willOpen);

        refreshDynamic();
      });
    });

    document.addEventListener("click", () => closeHero());
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeHero();
    });
  }

    // Scrollspy nav active (stable with sticky header)
  const navLinks = document.querySelectorAll(".nav a[href^='#']");
  const targets = [...navLinks]
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const setActive = (id) => {
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
  };

  const onScrollSpy = () => {
    const y = window.pageYOffset + headerOffset() + 12;
    let current = targets[0];

    targets.forEach((sec) => {
      if (sec.offsetTop <= y) current = sec;
    });

    if (current) setActive(current.id);
  };

  onScrollSpy();
  let rafLock = null;
  window.addEventListener("scroll", () => {
    if (rafLock) return;
    rafLock = requestAnimationFrame(() => {
      onScrollSpy();
      rafLock = null;
    });
  });

  // Reveal animation
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    if (reducedMotion) {
      reveals.forEach((el) => el.classList.add("show"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("show");
              obs.unobserve(e.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    }
  }
});