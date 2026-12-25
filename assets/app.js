(function (global) {
  "use strict";

  const CONTACT_CONFIG = {
    email: "ariasjuancamilo02@gmail.com",
    githubUrl: "https://github.com/Juanwar89",
    kofiUrl: "https://ko-fi.com/juanwar89/shop",
    fiverrUrl: "",
    upworkUrl: ""
  };

  const I18N = {
    en: {
      navServices: "Services",
      navProjects: "Projects",
      navProcess: "Process",
      navContact: "Hire Me",
      heroAvailability: "Available for 72h fixed-scope builds · Private MCP & Chrome MV3",
      heroTitle: "Private MCP Servers, Custom Chrome MV3 Extensions & Local-First AI Tools",
      heroSub:
        "Published Chrome Web Store developer (Glama Grade A MCP author, listed in 9 curated open-source directories). I build private MCP browser bridges, Chrome Side Panel extensions, and offline Python/PDF automations tested in Headless Chromium.",
      heroPrimaryCta: "Request 72h Custom Build ($250)",
      heroSecondaryCta: "See Live Products",
      heroShopCta: "Pro Packs ($9–$19)",
      proofStore: "Chrome Web Store Extensions",
      proofMv3: "Glama MCP Tool Quality",
      proofLocal: "Curated OSS Directories",
      proofLang: "Fixed-Scope Delivery (EN/ES)",
      servicesEyebrow: "PRODUCTIZED ENGINEERING",
      servicesTitle: "Fixed scope, zero cloud lock-in, production-tested code",
      projectsEyebrow: "VERIFIED WORK",
      projectsTitle: "Live extensions, MCP servers & tools you can test right now",
      processEyebrow: "HOW WE WORK",
      processTitle: "From messy workflow to shipped tool in 72 hours",
      step1Title: "Exact Scope & Fixed Quote",
      step1Desc:
        "Share the internal portal, extension idea, or manual pipeline. Within hours you get a fixed price, security architecture, and exact delivery date.",
      step2Title: "Clean Build + Headless E2E Tests",
      step2Desc:
        "Strict Manifest V3 security hygiene (zero inline scripts or unsafe HTML), local secret redaction, and automated Headless Chromium verification.",
      step3Title: "Full Ownership Handoff",
      step3Desc:
        "You receive full source code, packaged Chrome Web Store .zip or zero-dependency CLI/MCP server, plus clear team setup docs.",
      contactEyebrow: "LET'S BUILD",
      contactTitle: "Need a private MCP bridge, Chrome MV3 extension, or offline pipeline?",
      contactDesc:
        "Pick a fixed-scope option below to generate a clean brief and email it in 1 click — or grab a ready-made Pro Pack on Ko-fi Shop.",
      briefServiceLabel: "Service needed",
      optMcpBridge: "Private MCP Server / Browser AI Bridge ($250 · 72h)",
      optChromeExt: "Custom Chrome MV3 Side Panel Extension (From $180)",
      optPythonAuto: "Local PDF / Invoice / Agent Skill Pipeline (From $120)",
      optBugfix: "MV2 to MV3 Migration or Security Redaction Audit",
      briefTimelineLabel: "Target timeline",
      optUrgent: "Fast track (72 hours)",
      optStandard: "Standard (4–7 days)",
      optFlexible: "Flexible (1–2 weeks)",
      briefDetailsLabel: "Short description of your task",
      copyBriefBtn: "Copy Project Brief",
      emailBriefBtn: "Open in Email",
      footerStack: "Built with pure HTML, CSS & JS · Hosted on GitHub Pages",
      liveDemoBtn: "Live Product",
      chromeStoreBtn: "Chrome Web Store",
      sourceCodeBtn: "Source Code",
      copiedBriefToast: "Project brief copied to clipboard",
      emailBtnLabel: "Email Me",
      fiverrBtnLabel: "Fiverr Profile",
      upworkBtnLabel: "Upwork Profile"
    },
    es: {
      navServices: "Servicios",
      navProjects: "Proyectos",
      navProcess: "Proceso",
      navContact: "Cotizar",
      heroAvailability: "Disponible para entregas en 72h · MCP Privados y Chrome MV3",
      heroTitle: "Servidores MCP Privados, Extensiones Chrome MV3 y Herramientas IA Locales",
      heroSub:
        "Desarrollador con extensiones publicadas en Chrome Web Store (autor MCP calificado Nota A en Glama, listado en 9 directorios open-source). Construyo puentes MCP privados, paneles laterales de Chrome y automatizaciones Python/PDF probadas en Headless Chromium.",
      heroPrimaryCta: "Pedir Desarrollo en 72h ($250)",
      heroSecondaryCta: "Ver Productos en Vivo",
      heroShopCta: "Packs Pro ($9–$19)",
      proofStore: "Extensiones en Chrome Web Store",
      proofMv3: "Calidad MCP en Glama",
      proofLocal: "Directorios OSS Activos",
      proofLang: "Entrega Precio Fijo (EN/ES)",
      servicesEyebrow: "INGENIERÍA PRODUCTIZADA",
      servicesTitle: "Alcance fijo, cero dependencia cloud y código con tests E2E",
      projectsEyebrow: "TRABAJO VERIFICABLE",
      projectsTitle: "Extensiones, servidores MCP y apps reales que puedes probar hoy",
      processEyebrow: "CÓMO TRABAJAMOS",
      processTitle: "De flujo manual a herramienta en producción en 72 horas",
      step1Title: "Alcance Exacto y Precio Fijo",
      step1Desc:
        "Me cuentas el portal interno, extensión o proceso manual. En pocas horas recibes precio fijo, arquitectura de seguridad y fecha exacta de entrega.",
      step2Title: "Código Limpio + Tests en Chromium",
      step2Desc:
        "Seguridad Manifest V3 estricta (cero scripts inline ni HTML inseguro), redacción local de secretos y pruebas automatizadas en Headless Chromium.",
      step3Title: "Propiedad Total del Código",
      step3Desc:
        "Recibes el código fuente completo, paquete .zip listo para Chrome Web Store o servidor MCP/CLI sin dependencias externas y guía de instalación.",
      contactEyebrow: "TRABAJEMOS JUNTOS",
      contactTitle: "¿Necesitas un puente MCP privado, extensión MV3 o flujo offline?",
      contactDesc:
        "Elige el servicio abajo para generar el resumen técnico y enviarlo por correo en 1 clic — o adquiere un Pack Pro inmediato en Ko-fi Shop.",
      briefServiceLabel: "Servicio requerido",
      optMcpBridge: "Servidor MCP Privado / Puente IA de Navegador ($250 · 72h)",
      optChromeExt: "Extensión Chrome MV3 / Panel Lateral a Medida (Desde $180)",
      optPythonAuto: "Pipeline Local PDF / Facturas / Agent Skill (Desde $120)",
      optBugfix: "Migración MV2 a MV3 o Auditoría de Redacción de Secretos",
      briefTimelineLabel: "Plazo estimado",
      optUrgent: "Rápido (72 horas)",
      optStandard: "Estándar (4–7 días)",
      optFlexible: "Flexible (1–2 semanas)",
      briefDetailsLabel: "Descripción breve de lo que necesitas",
      copyBriefBtn: "Copiar Resumen",
      emailBriefBtn: "Enviar por Correo",
      footerStack: "Hecho en HTML, CSS y JS puro · Alojado en GitHub Pages",
      liveDemoBtn: "Ver en Vivo",
      chromeStoreBtn: "Chrome Web Store",
      sourceCodeBtn: "Código Fuente",
      copiedBriefToast: "Resumen del proyecto copiado",
      emailBtnLabel: "Escribir Correo",
      fiverrBtnLabel: "Perfil en Fiverr",
      upworkBtnLabel: "Perfil en Upwork"
    }
  };

  const SERVICES = [
    {
      tag: { en: "Flagship · 72h", es: "Principal · 72h" },
      price: { en: "$250 USD fixed · 72h", es: "$250 USD fijo · 72h" },
      title: {
        en: "Private MCP Server & Chrome MV3 Bridge",
        es: "Servidor MCP Privado y Puente Chrome MV3"
      },
      desc: {
        en: "Done-for-you local MCP server + opt-in Chrome extension tailored to your internal CRM, ERP, analytics, or SOC2/HIPAA portal.",
        es: "Servidor MCP local + extensión Chrome opt-in a medida para tu CRM, ERP, panel interno o portal con requisitos SOC2/HIPAA."
      },
      bullets: {
        en: [
          "100% local loopback bridge with custom C++20/Python secret & PII redaction rules",
          "Human-in-the-loop Approve/Reject action gates and JSONL compliance audit logs",
          "Zero third-party Python dependencies + automated Headless Chromium & MCP E2E suite"
        ],
        es: [
          "Puente 100% local con reglas propias en C++20/Python para redactar secretos y PII",
          "Aprobación humana explícita antes de cada clic/envío y bitácora JSONL de auditoría",
          "Cero dependencias externas en Python + suite automatizada de pruebas MCP y Chromium"
        ]
      }
    },
    {
      tag: { en: "Manifest V3", es: "Manifest V3" },
      price: { en: "From $180 USD · 3–5 days", es: "Desde $180 USD · 3–5 días" },
      title: {
        en: "Custom Chrome MV3 Side Panel Extensions",
        es: "Extensiones Chrome MV3 y Paneles Laterales"
      },
      desc: {
        en: "Native Side Panel workspaces, AI chat helpers, internal CRM/Shopify tools, and clean MV2-to-MV3 security upgrades.",
        es: "Paneles laterales nativos, herramientas sobre chats de IA, asistentes para CRM/Shopify y migraciones seguras MV2 a MV3."
      },
      bullets: {
        en: [
          "Strict CSP & minimal permissions built to pass Chrome Web Store review smoothly",
          "Handles modern SPA routing, Shadow DOM & React re-renders without breaking UI",
          "Delivered as Chrome Web Store ready .zip + full source ownership & E2E tests"
        ],
        es: [
          "Seguridad CSP estricta y permisos mínimos pensados para aprobación rápida en Web Store",
          "Soporte sólido para SPAs modernas, Shadow DOM y re-renders de React sin romper el sitio",
          "Entrega en paquete .zip listo para tienda + código fuente completo y tests E2E"
        ]
      }
    },
    {
      tag: { en: "Offline Python & Skills", es: "Python y Agent Skills" },
      price: { en: "From $120 USD · 2–4 days", es: "Desde $120 USD · 2–4 días" },
      title: {
        en: "Local PDF, Invoice & Agent Skill Pipelines",
        es: "Pipelines Locales de PDF, Facturas y Agent Skills"
      },
      desc: {
        en: "Private zero-upload Python tools and executable SKILL.md agent packages for PDF/invoice extraction, ERP CSVs, and PII scrubbing.",
        es: "Herramientas privadas sin subida a la nube y paquetes ejecutables SKILL.md para extracción de facturas PDF, CSV contables y anonimización."
      },
      bullets: {
        en: [
          "Batch-process PDFs, invoices (US/LATAM/EU), and spreadsheets 100% offline",
          "Packaged as zero-dependency CLI, browser web app, or Claude/Cursor SKILL.md",
          "Delivered with reproducible fixtures, CSV/ERP presets, and zero monthly cloud bills"
        ],
        es: [
          "Procesamiento por lotes de PDFs, facturas (EE. UU./LATAM/UE) y hojas de cálculo offline",
          "Empaquetado como CLI sin dependencias, app web local o SKILL.md para Claude/Cursor",
          "Entregado con casos de prueba reproducibles, formatos ERP y $0/mes en servidores"
        ]
      }
    }
  ];

  const PROJECTS = [
    {
      liveBadge: { en: "Chrome Web Store + MCP", es: "Chrome Web Store + MCP" },
      stack: ["MCP Protocol", "Chrome MV3", "C++20 Redactor"],
      title: "TabLens MCP — Opt-In Browser Context Bridge for AI Agents",
      desc: {
        en: "Privacy-first Chrome MV3 + Python MCP server with a C++20 linear-time secret redactor, full-page DOM/tables, stitched screenshots, Live Auto-Sync, and human Approve/Reject gates for Antigravity, Claude & Cursor.",
        es: "Puente opt-in Chrome MV3 + servidor MCP en Python con redactor de secretos en C++20, DOM/tablas completas, captura cosida, Modo En Vivo y aprobación humana para Antigravity, Claude y Cursor."
      },
      liveUrl: "https://juanwar89.github.io/tablens-mcp/",
      storeUrl: "https://chromewebstore.google.com/detail/lkonogpbkgjkbegiddmboffofhihhbgc",
      repoUrl: "https://github.com/Juanwar89/tablens-mcp"
    },
    {
      liveBadge: { en: "Live AI Privacy Tool", es: "Herramienta IA en Vivo" },
      stack: ["Reversible PII", "Zero Uploads", "API Secrets"],
      title: "PromptMask — Reversible PII Scrubber for AI Prompts",
      desc: {
        en: "Mask client names, emails, Tax IDs (NIT/RFC/RUT/SSN), and API keys locally before pasting into ChatGPT, Claude, or Gemini — then restore original values from the AI reply in 1 click.",
        es: "Anonimiza nombres de clientes, correos, NIT/RFC/RUT/SSN y llaves API en tu navegador antes de pegarlos en ChatGPT, Claude o Gemini, y restaura los datos reales en 1 clic."
      },
      liveUrl: "https://juanwar89.github.io/promptmask/",
      repoUrl: "https://github.com/Juanwar89/promptmask"
    },
    {
      liveBadge: { en: "Live Web Utility", es: "Herramienta Web en Vivo" },
      stack: ["Mozilla PDF.js", "QuickBooks .QBO (OFX)", "Xero / Siigo CSV"],
      title: "Invoice2Sheet — Local PDF Statement & Invoice to .QBO / CSV",
      desc: {
        en: "100% browser-local PDF.js extractor for bank statements and invoices with Opening + Credits - Debits = Closing tie-out, local auto-categorization, QuickBooks .QBO (OFX), QuickBooks 3-Col CSV, Xero CSV, and Siigo export.",
        es: "Extractor local en navegador con Mozilla PDF.js para extractos bancarios y facturas con cuadre matemático, autocategorización local, QuickBooks .QBO (OFX), QuickBooks 3 columnas, Xero CSV y Siigo."
      },
      liveUrl: "https://juanwar89.github.io/invoice2sheet-local/",
      repoUrl: "https://github.com/Juanwar89/invoice2sheet-local"
    },
    {
      liveBadge: { en: "Live on Chrome Web Store", es: "Publicado en Chrome Web Store" },
      stack: ["Manifest V3", "Side Panel API", "Headless E2E"],
      title: "ThreadDock — AI Chat Folders, TOC & Export",
      desc: {
        en: "Native Chrome Side Panel extension for ChatGPT, Google Gemini & Claude with live Table of Contents, SPA route isolation, color-coded local folders, and 1-click Obsidian Markdown/PDF export.",
        es: "Extensión de Panel Lateral para ChatGPT, Gemini y Claude con índice en vivo, carpetas locales por color y exportación en 1 clic a Markdown (Obsidian) y PDF."
      },
      liveUrl: "https://juanwar89.github.io/threaddock/",
      storeUrl: "https://chromewebstore.google.com/detail/ijadecjdcmebdbnaibehngkkmonmhfag",
      repoUrl: "https://github.com/Juanwar89/threaddock"
    },
    {
      liveBadge: { en: "Live on Chrome Web Store", es: "Publicado en Chrome Web Store" },
      stack: ["Manifest V3", "Side Panel API", "Secret Shield"],
      title: "ContextRelay — Local AI Context Vault & Cross-AI Handoff",
      desc: {
        en: "100% local Chrome Side Panel extension with nested prompt folders, inline / slash insertion, 1-click Cross-AI chat handoff (ChatGPT, Claude, Gemini, Perplexity, DeepSeek, Grok), Secret Shield, and Obsidian .md export.",
        es: "Extensión Chrome Side Panel 100% local con carpetas anidadas de contexto, inserción rápida con /, traspaso de chats entre 6 IAs con Secret Shield local y exportación directa a Markdown (.md) para Obsidian."
      },
      liveUrl: "https://juanwar89.github.io/contextrelay/",
      storeUrl: "https://chromewebstore.google.com/detail/mpchooddoocpkjlkbaelbnlphbkjjlle",
      repoUrl: "https://github.com/Juanwar89/contextrelay"
    },
    {
      liveBadge: { en: "Live Offline PWA", es: "App Web Offline en Vivo" },
      stack: ["PWA", "Offline QR (ISO 18004)", "WhatsApp POS"],
      title: "MesaLista — Offline Restaurant Menu & POS",
      desc: {
        en: "Installable offline-first app for restaurants combining a mobile WhatsApp ordering menu, printable offline QR poster, live table/kitchen order tracker, change calculator, and daily CSV cash register.",
        es: "App PWA sin internet para restaurantes: menú digital con pedidos directos a WhatsApp, cartel QR offline imprimible, control de mesas, fiados y cierre de caja a Excel."
      },
      liveUrl: "https://juanwar89.github.io/mesalista/",
      repoUrl: "https://github.com/Juanwar89/mesalista"
    },
    {
      liveBadge: { en: "Live Web Studio", es: "Estudio Web en Vivo" },
      stack: ["Web Audio API", "Local Whisper", "C++20 CLI"],
      title: "ClipCut Local — Browser Silence Remover",
      desc: {
        en: "100% client-side video & podcast editor that detects silences, exports clean cuts, and generates synced local captions with zero cloud uploads, paired with a high-speed C++20 FFmpeg CLI.",
        es: "Editor local de video y audio 100% en el navegador que elimina silencios y genera subtítulos sincronizados sin subir archivos a servidores, junto a una CLI en C++20."
      },
      liveUrl: "https://juanwar89.github.io/clipcut/",
      repoUrl: "https://github.com/Juanwar89/clipcut"
    },
    {
      liveBadge: { en: "Chrome MV3 Extension", es: "Extensión Chrome MV3" },
      stack: ["Manifest V3", "Zero-Flash DOM", "Privacy"],
      title: "ZeroFlash Blur — Instant Visual Privacy",
      desc: {
        en: "Lightweight Manifest V3 Chrome extension engineered to blur sensitive on-screen media before first paint with zero visual flash and minimal permissions.",
        es: "Extensión ligera Manifest V3 diseñada para proteger contenido sensible en pantalla antes del primer renderizado, sin parpadeos y con permisos mínimos."
      },
      liveUrl: "",
      repoUrl: "https://github.com/Juanwar89/zeroflash-blur"
    }
  ];

  const state = {
    lang: "en",
    toastTimer: null
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function clearEl(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        const v = attrs[k];
        if (v === undefined || v === null) return;
        if (k === "className") node.className = v;
        else if (k === "textContent") node.textContent = String(v);
        else if (k.startsWith("on") && typeof v === "function") {
          node.addEventListener(k.slice(2).toLowerCase(), v);
        } else {
          node.setAttribute(k, String(v));
        }
      });
    }
    (children || []).forEach((child) => {
      if (child === null || child === undefined) return;
      if (typeof child === "string") {
        node.appendChild(document.createTextNode(child));
      } else {
        node.appendChild(child);
      }
    });
    return node;
  }

  function tr(key) {
    const dict = I18N[state.lang] || I18N.en;
    return dict[key] || I18N.en[key] || key;
  }

  function showToast(msg) {
    const box = byId("toastEl");
    if (!box) return;
    box.textContent = msg;
    box.classList.remove("is-hidden");
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      box.classList.add("is-hidden");
    }, 2400);
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    byId("langToggleBtn").textContent = state.lang === "en" ? "ES" : "EN";
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const k = node.getAttribute("data-i18n");
      if (k) node.textContent = tr(k);
    });
  }

  function renderServices() {
    const grid = byId("servicesGrid");
    clearEl(grid);
    SERVICES.forEach((srv) => {
      const ul = el(
        "ul",
        { className: "service-bullets" },
        srv.bullets[state.lang].map((line) => el("li", { textContent: line }))
      );
      grid.appendChild(
        el("article", { className: "service-card" }, [
          el("div", {}, [
            el("div", { className: "service-top" }, [
              el("span", { className: "service-tag", textContent: srv.tag[state.lang] }),
              el("span", { className: "service-price", textContent: srv.price[state.lang] })
            ]),
            el("h3", { textContent: srv.title[state.lang] }),
            el("p", { textContent: srv.desc[state.lang] })
          ]),
          ul
        ])
      );
    });
  }

  function renderProjects() {
    const grid = byId("projectsGrid");
    clearEl(grid);
    PROJECTS.forEach((proj) => {
      const badges = [
        el("span", {
          className: "badge is-live",
          textContent: proj.liveBadge[state.lang]
        })
      ];
      proj.stack.forEach((tech) => {
        badges.push(el("span", { className: "badge", textContent: tech }));
      });

      const links = [];
      if (proj.liveUrl) {
        links.push(
          el("a", {
            href: proj.liveUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "btn btn-primary btn-sm",
            textContent: tr("liveDemoBtn")
          })
        );
      }
      if (proj.storeUrl) {
        links.push(
          el("a", {
            href: proj.storeUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "btn btn-secondary btn-sm",
            textContent: tr("chromeStoreBtn")
          })
        );
      }
      if (proj.repoUrl) {
        links.push(
          el("a", {
            href: proj.repoUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "btn btn-secondary btn-sm",
            textContent: tr("sourceCodeBtn")
          })
        );
      }

      grid.appendChild(
        el("article", { className: "project-card" }, [
          el("div", {}, [
            el("div", { className: "project-badges" }, badges),
            el("h3", { textContent: proj.title }),
            el("p", { textContent: proj.desc[state.lang] })
          ]),
          el("div", { className: "project-links" }, links)
        ])
      );
    });
  }

  function renderDirectLinks() {
    const row = byId("directLinksRow");
    clearEl(row);
    row.appendChild(
      el("a", {
        href: CONTACT_CONFIG.githubUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "btn btn-secondary btn-sm",
        textContent: "GitHub @Juanwar89"
      })
    );
    if (CONTACT_CONFIG.email) {
      row.appendChild(
        el("a", {
          href: "mailto:" + CONTACT_CONFIG.email,
          className: "btn btn-secondary btn-sm",
          textContent: tr("emailBtnLabel")
        })
      );
    }
    if (CONTACT_CONFIG.kofiUrl) {
      row.appendChild(
        el("a", {
          href: CONTACT_CONFIG.kofiUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "btn btn-primary btn-sm",
          textContent: "Ko-fi Shop ($9–$19)"
        })
      );
    }
    if (CONTACT_CONFIG.fiverrUrl) {
      row.appendChild(
        el("a", {
          href: CONTACT_CONFIG.fiverrUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "btn btn-primary btn-sm",
          textContent: tr("fiverrBtnLabel")
        })
      );
    }
    if (CONTACT_CONFIG.upworkUrl) {
      row.appendChild(
        el("a", {
          href: CONTACT_CONFIG.upworkUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "btn btn-primary btn-sm",
          textContent: tr("upworkBtnLabel")
        })
      );
    }
  }

  function buildBriefText() {
    const srvSel = byId("briefService");
    const tlSel = byId("briefTimeline");
    const srvLabel = srvSel.options[srvSel.selectedIndex].textContent;
    const tlLabel = tlSel.options[tlSel.selectedIndex].textContent;
    const details = (byId("briefDetails").value || "").trim();

    if (state.lang === "es") {
      return [
        "Hola Juan Camilo,",
        "",
        "Servicio: " + srvLabel,
        "Plazo estimado: " + tlLabel,
        "Detalles: " + (details || "(Describir flujo o idea aquí)"),
        "",
        "Enviado desde tu portafolio."
      ].join("\n");
    }
    return [
      "Hi Juan Camilo,",
      "",
      "Service: " + srvLabel,
      "Target timeline: " + tlLabel,
      "Project details: " + (details || "(Describe workflow or extension idea here)"),
      "",
      "Sent from your portfolio."
    ].join("\n");
  }

  async function copyText(text) {
    try {
      if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
        await global.navigator.clipboard.writeText(text);
        showToast(tr("copiedBriefToast"));
        return;
      }
    } catch (_err) {
      // Fallback below
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    showToast(tr("copiedBriefToast"));
  }

  function renderAll() {
    applyStaticI18n();
    renderServices();
    renderProjects();
    renderDirectLinks();
  }

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(global.location.search || "");
      const forced = (params.get("lang") || "").toLowerCase();
      if (forced === "es" || forced === "en") return forced;
    } catch (_err) {
      // Default EN for global freelance audience
    }
    return "en";
  }

  document.addEventListener("DOMContentLoaded", () => {
    state.lang = detectInitialLang();
    renderAll();

    byId("langToggleBtn").addEventListener("click", () => {
      state.lang = state.lang === "en" ? "es" : "en";
      renderAll();
    });

    byId("copyBriefBtn").addEventListener("click", () => {
      copyText(buildBriefText());
    });

    byId("emailBriefBtn").addEventListener("click", () => {
      const subject =
        state.lang === "es"
          ? "Cotización de proyecto — Portafolio Juan Camilo Arias"
          : "Project Inquiry — Juan Camilo Arias Portfolio";
      const href =
        "mailto:" +
        CONTACT_CONFIG.email +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(buildBriefText());
      global.location.href = href;
    });
  });

  global.PortfolioApp = { buildBriefText };
})(globalThis);
