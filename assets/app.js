(function (global) {
  "use strict";

  // Update fiverrUrl and upworkUrl as soon as your profiles go live
  const CONTACT_CONFIG = {
    email: "ariasjuancamilo02@gmail.com",
    githubUrl: "https://github.com/Juanwar89",
    kofiUrl: "https://ko-fi.com/juanwar89",
    fiverrUrl: "https://www.fiverr.com/juanwar89",
    upworkUrl: ""
  };

  const I18N = {
    en: {
      navServices: "Services",
      navProjects: "Projects",
      navProcess: "Process",
      navContact: "Hire Me",
      heroAvailability: "Available for freelance projects · Fast 2–5 day delivery",
      heroTitle: "Custom Chrome Extensions (Manifest V3), Python Automations & Offline Web Apps",
      heroSub:
        "Published Chrome Web Store developer. I turn repetitive browser tasks, messy Excel/PDF pipelines, and manual business workflows into clean, automated tools tested in real Headless Chromium.",
      heroPrimaryCta: "Start a Project",
      heroSecondaryCta: "See Live Products",
      proofStore: "Chrome Web Store Extensions",
      proofMv3: "Side Panel & CSP Compliant",
      proofLocal: "Local-First & Automated Tests",
      proofLang: "Bilingual Communication",
      servicesEyebrow: "PRODUCTIZED SERVICES",
      servicesTitle: "Clear scope, fixed pricing, production-ready code",
      projectsEyebrow: "VERIFIED WORK",
      projectsTitle: "Live extensions & apps you can test right now",
      processEyebrow: "HOW WE WORK",
      processTitle: "From messy problem to shipped tool in days",
      step1Title: "Exact Scope & Fast Quote",
      step1Desc:
        "You describe the manual workflow or extension idea. Within hours you get a clear fixed price, milestone plan, and exact delivery date.",
      step2Title: "Clean Build + Automated Tests",
      step2Desc:
        "Strict Manifest V3 security hygiene (zero inline scripts or unsafe HTML), tested across real Chromium DOM edge cases before handoff.",
      step3Title: "Ready-to-Use Delivery",
      step3Desc:
        "You receive full source code, packaged Chrome Web Store .zip or standalone web app, plus clear setup documentation.",
      contactEyebrow: "LET'S BUILD",
      contactTitle: "Need a Chrome extension, script, or web tool?",
      contactDesc:
        "Pick what you need to generate a clean project brief you can send directly by email, Fiverr, or Upwork.",
      briefServiceLabel: "Service needed",
      optChromeExt: "Custom Chrome Extension (Manifest V3)",
      optPythonAuto: "Python / Excel / PDF Automation",
      optOfflineWeb: "Offline Web App / WhatsApp Ordering Catalog",
      optBugfix: "MV2 to MV3 Migration or Bug Fix",
      briefTimelineLabel: "Target timeline",
      optUrgent: "Fast track (1–3 days)",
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
      heroAvailability: "Disponible para proyectos freelance · Entregas en 2–5 días",
      heroTitle: "Extensiones de Chrome (Manifest V3), Automatización en Python y Apps Web Offline",
      heroSub:
        "Desarrollador con extensiones publicadas en Chrome Web Store. Convierto tareas repetitivas del navegador, procesos en Excel/PDF y flujos manuales de negocio en herramientas rápidas, seguras y probadas.",
      heroPrimaryCta: "Cotizar Proyecto",
      heroSecondaryCta: "Ver Productos en Vivo",
      proofStore: "Extensiones en Chrome Web Store",
      proofMv3: "Panel Lateral y Seguridad CSP",
      proofLocal: "Local-First y Tests E2E",
      proofLang: "Atención en Inglés y Español",
      servicesEyebrow: "SERVICIOS CON ALCANCE CLARO",
      servicesTitle: "Precio fijo, código limpio y entregas rápidas",
      projectsEyebrow: "TRABAJO VERIFICABLE",
      projectsTitle: "Extensiones y aplicaciones reales que puedes probar hoy",
      processEyebrow: "CÓMO TRABAJAMOS",
      processTitle: "De problema manual a herramienta lista en pocos días",
      step1Title: "Alcance Claro y Cotización",
      step1Desc:
        "Me cuentas el proceso o extensión que necesitas. En pocas horas recibes precio fijo, entregables exactos y fecha de entrega.",
      step2Title: "Desarrollo Limpio + Pruebas",
      step2Desc:
        "Código seguro Manifest V3 (cero scripts inseguros), probado automáticamente sobre Chrome Headless antes de entregar.",
      step3Title: "Entrega Lista para Usar",
      step3Desc:
        "Recibes el código fuente completo, paquete .zip listo para Chrome Web Store o app desplegada con guía clara de uso.",
      contactEyebrow: "TRABAJEMOS JUNTOS",
      contactTitle: "¿Necesitas una extensión de Chrome, script o app web?",
      contactDesc:
        "Selecciona tu necesidad para generar un resumen listo para enviar por correo, Fiverr o Upwork.",
      briefServiceLabel: "Servicio requerido",
      optChromeExt: "Extensión de Chrome a medida (Manifest V3)",
      optPythonAuto: "Automatización con Python / Excel / PDF",
      optOfflineWeb: "App Web Offline / Catálogo de Pedidos WhatsApp",
      optBugfix: "Migración MV2 a MV3 o Corrección de Bugs",
      briefTimelineLabel: "Plazo estimado",
      optUrgent: "Rápido (1–3 días)",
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
      tag: { en: "Manifest V3", es: "Manifest V3" },
      price: { en: "From $150 USD · 2–5 days", es: "Desde $150 USD · 2–5 días" },
      title: {
        en: "Custom Chrome Extensions",
        es: "Extensiones de Chrome a Medida"
      },
      desc: {
        en: "Side Panel workspaces, AI chat helpers, CRM/Shopify/WhatsApp Web UI tools, and MV2-to-MV3 upgrades.",
        es: "Paneles laterales, asistentes sobre herramientas web, mejoras para CRM/Shopify/WhatsApp Web y migraciones MV2 a MV3."
      },
      bullets: {
        en: [
          "Strict CSP & minimal permissions for smooth Chrome Web Store approval",
          "Handles modern SPA routing & React DOM re-renders cleanly",
          "Delivered as Chrome Web Store ready .zip + automated tests"
        ],
        es: [
          "Seguridad CSP estricta y permisos mínimos para aprobación rápida en Chrome Web Store",
          "Soporte sólido para SPAs modernas y re-renders de React",
          "Entrega en paquete .zip listo para publicar + pruebas automatizadas"
        ]
      }
    },
    {
      tag: { en: "Python & Data", es: "Python y Datos" },
      price: { en: "From $50 USD · 1–3 days", es: "Desde $50 USD · 1–3 días" },
      title: {
        en: "Excel, PDF & Workflow Automation",
        es: "Automatización de Excel, PDFs y Procesos"
      },
      desc: {
        en: "Eliminate manual copy-pasting with fast Python pipelines for PDF/invoice extraction, CSV cleanup, and API sync.",
        es: "Elimina tareas repetitivas con scripts en Python para extraer datos de facturas PDF, limpiar Excel y sincronizar APIs."
      },
      bullets: {
        en: [
          "Batch-process hundreds of Excel, CSV, or PDF files in seconds",
          "Zero-dependency or 1-click packaged scripts for non-technical teams",
          "Clean error logs and sample verification datasets included"
        ],
        es: [
          "Procesa cientos de archivos Excel, CSV o PDF en segundos",
          "Scripts empaquetados fáciles de ejecutar en 1 clic sin saber programar",
          "Incluye reportes claros de errores y pruebas con datos reales"
        ]
      }
    },
    {
      tag: { en: "Zero Hosting Cost", es: "Cero Mensualidad" },
      price: { en: "From $120 USD · 2–4 days", es: "Desde $120 USD · 2–4 días" },
      title: {
        en: "Offline Business PWAs & WhatsApp Catalogs",
        es: "Apps Offline para Negocios y Catálogos WhatsApp"
      },
      desc: {
        en: "Fast mobile web apps that work without internet — digital QR menus, WhatsApp ordering, inventory & cash registers.",
        es: "Aplicaciones móviles instalables que funcionan incluso sin internet: menús QR, pedidos a WhatsApp, mesas y caja diaria."
      },
      bullets: {
        en: [
          "Offline Service Worker + local backup & Excel CSV export",
          "Built-in offline QR code generator for tables & counters",
          "$0/month static hosting on GitHub Pages or Cloudflare Pages"
        ],
        es: [
          "Service Worker offline + respaldo local y exportación a Excel",
          "Generador de cartel QR imprimible 100% sin conexión",
          "Alojamiento gratuito ($0/mes) en GitHub Pages o Cloudflare Pages"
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
      stack: ["Client-Side PDF", "Zero Uploads", "Excel CSV"],
      title: "Invoice2Sheet — Local PDF Invoice to Excel CSV",
      desc: {
        en: "100% browser-local PDF (FlateDecode) and text invoice extractor supporting US (EIN/USD), Colombia (NIT/COP), Mexico (RFC/MXN), Chile (RUT/CLP), and EU (VAT/EUR) formats with zero server uploads.",
        es: "Extractor local en navegador de facturas PDF (FlateDecode) y texto a Excel CSV con soporte para Colombia (NIT/COP), México (RFC/MXN), Chile (RUT/CLP), EE. UU. y Europa sin subir archivos."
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
      liveUrl: "https://chromewebstore.google.com/detail/ijadecjdcmebdbnaibehngkkmonmhfag",
      repoUrl: "https://github.com/Juanwar89/threaddock"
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
          className: "btn btn-secondary btn-sm",
          textContent: "Ko-fi / Pro Keys"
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
