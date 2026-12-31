(() => {
  'use strict';

  const root = document.documentElement;
  const withTransition = fn => {
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(fn);
    } else {
      fn();
    }
  };

  /* ── 1. Theme Toggle ── */
  const savedTheme = localStorage.getItem('cv-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  }
  document.getElementById('themeToggle')?.addEventListener('click', () => {
    withTransition(() => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('cv-theme', next);
    });
  });

  /* ── 2. Bilingual Engine (ID / EN) + ?lang=en URL Support ── */
  const EN_STRINGS = {
    skip: 'Skip to content',
    'nav.exp': 'Experience',
    'nav.works': 'Systems & Work',
    'nav.tech': 'Tech Stack',
    'nav.approach': 'Approach',
    'nav.edu': 'Education & Languages',
    'nav.contact': 'Contact',
    'nav.pdf': 'ATS Resume PDF',
    'hero.mobileSub': '10+ Years Experience · Bogor, ID',
    'hero.edition': '2026 EDITION',
    'hero.bio':
      'Over a decade working at the core of operational data — from managing millions of national sales rows and <strong>SAP Sales &amp; Distribution</strong> at PT Dos Ni Roha to designing and operating <strong>20+ production web apps, Flutter Android APKs, a 40,900+ BOQ relational hub, RPA bots, and iDempiere ERP automations</strong> for telecom infrastructure projects at PT Integra Solusi Mandiri.',
    'hero.ctaEmail': 'Contact via Email',
    'hero.ctaPdf': 'Download ATS PDF ↓',
    'hero.copy': 'Copy',
    'hero.phoneLabel': 'Phone / WhatsApp',
    'hero.currentLabel': 'Current Role',
    'hero.captionLoc': 'Bogor, Indonesia — Open to new opportunities',
    'm1.num': '10+ Years',
    'm1.txt': 'Corporate data analysis, executive reporting & operational project control',
    'm2.num': '20+ Systems',
    'm2.txt': 'Full-stack web apps, Android APK, 40,900+ row SQLite hub, RPA bots & ERP tools',
    'm3.txt': 'Master Call Plan (MCP) data accuracy achieved via standardized branch validation',
    'm4.num': '−30% Time',
    'm4.txt': 'Reduction in manual national sales reporting time through dashboard automation',
    'sec1.title': 'Professional Experience',
    'sec1.summary': 'Career track record from 2015 — Present across telecom infrastructure, nationwide distribution, and consumer electronics.',
    'exp1.date': 'May 2025 — Present',
    'exp1.sector': 'Telecom Infrastructure · CBS & TIS Division',
    'exp1.proofK': 'System Scale',
    'exp1.proofV': '24/7 Linux VPS (Nginx + Systemd), Next.js/Vercel, Supabase & RPA Suite',
    'exp1.intro':
      'Accountable for telecom project operational data integrity while designing and maintaining internal software ecosystems that eliminate repetitive administrative bottlenecks across internal teams and vendor partners.',
    'exp1.col1': 'Data Governance & Billing Readiness',
    'exp1.list1':
      '<li>Oversee end-to-end project documentation from <strong>BAUT, BAST, BAPP, GR Posting, and Surety Bonds</strong> through <strong>Invoice Request &amp; Tax Invoice</strong> readiness.</li>' +
      '<li>Reconcile thousands of partner sites across <strong>ACT IDs, Purchase Requests, POs, Project IDs</strong>, and monthly billing totals.</li>' +
      '<li>Authored monthly billing audit SOPs and maintain a structured Obsidian knowledge base (390+ linked PO, ACT, Surety, and Invoice indexes).</li>',
    'exp1.col2': 'Web Systems, RPA & ERP Automation',
    'exp1.list2':
      '<li>Operate a production <strong>Ubuntu Linux VPS (Nginx Reverse Proxy, Systemd, Cron Jobs)</strong> hosting <strong>PR–PO Tracker Web</strong>, <strong>Headless Auto-PR Bot</strong>, <strong>Partner Assignment Monitoring</strong>, <strong>Material Request Approval</strong>, and <strong>Telecom Rollout Dashboard</strong> with WA alerts.</li>' +
      '<li>Built the <strong>ISM Central Knowledge &amp; Relational Hub</strong> (FastAPI + SQLite 40,900+ BOQ rows) syncing Excel sources into a relational DB, Obsidian Markdown vault, and AI Search JSON index.</li>' +
      '<li>Delivered full-stack apps: <strong>RMH Facility Hub</strong> (Next.js 16 + Prisma + Supabase), <strong>STMS Smart Timesheet</strong> (Vercel + Supabase), <strong>CASYS Cash Advance</strong>, <strong>Field Vehicle Inspection</strong>, and <strong>Partner BAST Approval Portal</strong>.</li>' +
      '<li>Engineered enterprise automations: <strong>iDempiere ERP Sales Order Auto-Input</strong>, <strong>eBAST PRIMA &amp; PRISCA Scrapers</strong>, <strong>eBAST Rerouting Engine v4.0</strong>, <strong>Outlook Win32COM Batch Invoice Drafter</strong>, <strong>Outlook Classic MCP Server</strong>, and field utilities (PyLauncher, PR Draft Generator, PO Splitter).</li>',
    'exp2.date': 'June 2015 — May 2025 · 10 Yrs',
    'exp2.sector': 'Nationwide Distribution · Multi-Branch',
    'exp2.proofK': 'Key Outcomes',
    'exp2.proofV': '98% MCP Data Accuracy · 30% Faster Nationwide Sales Reporting',
    'exp2.intro':
      'Ten years managing million-row national sales datasets, safeguarding SAP master data integrity, and standardizing multi-branch reporting pipelines across Indonesia.',
    'exp2.col1': 'Analytics & Reporting Automation',
    'exp2.list1':
      '<li>Managed and analyzed millions of national sales records to power daily, weekly, and monthly executive performance reports.</li>' +
      '<li>Designed integrated reporting dashboards in <strong>Looker Studio (Google Data Studio)</strong>, cutting manual reporting time by <strong>30%</strong>.</li>' +
      '<li>Automated multi-branch consolidations using Excel Advanced, Power Query, Tableau, and Microsoft Access.</li>',
    'exp2.col2': 'SAP SD & Master Data Integrity',
    'exp2.list2':
      '<li>Administered <strong>Master Call Plan (MCP)</strong>, <strong>PDA</strong>, and branch <strong>BCP</strong> visit workflows, driving tracking accuracy up to <strong>98%</strong>.</li>' +
      '<li>Created, maintained, and validated master data in <strong>SAP Sales &amp; Distribution (SD)</strong> while supporting cross-functional data migrations.</li>' +
      '<li>Served as the primary data liaison between regional branches and headquarters for national outlet target reviews.</li>',
    'exp3.date': 'January 2015 — June 2015',
    'exp3.proofK': 'Territory Focus',
    'exp3.proofV': 'New Account Mapping & Structured Outlet CRM Tracking',
    'exp3.list':
      '<li>Mapped new retail accounts across Bogor–Depok and introduced structured CRM follow-up tracking to lift customer retention.</li>' +
      '<li>Monitored outlet sales performance, target attainment, and executed regular client visits.</li>' +
      '<li>Prepared and delivered periodic sales reports for management reviews.</li>',
    'sec2.title': 'Selected Systems & Work',
    'f.all': 'All',
    'f.fs': 'Full-Stack & Mobile',
    'f.ops': 'Data, VPS & Hub',
    'f.rpa': 'RPA, ERP & Tools',
    'p.pr.desc':
      'Centralized PR–PO command center for telecom infrastructure running 24/7 on Ubuntu VPS (Nginx + Systemd). Includes <strong>Project Hub</strong>, <strong>Executive Summary</strong>, <strong>Hybrid Scraping</strong> (API + Session Cache + Selenium fallback), headless <strong>Auto-PR Runner V2</strong>, 06:00 &amp; 18:00 Cron sync, WhatsApp notifications, and Site ID exports.',
    'p.pr.out': '<span>Impact</span> Centralizes hundreds to thousands of PR/PO items and pending approvals in one live dashboard without manual portal checks.',
    'p.rmh.desc':
      'Multi-role building operations &amp; cleaning checklist platform (Admin, Supervisor, OB). Replaces paper sheets with automated daily task generation, live <em>Before &amp; After</em> camera uploads to Supabase Storage, urgency-tiered incident reporting, and supervisor PDF exports.',
    'p.rmh.out': '<span>Impact</span> Manages 10 real building zones and 30+ recurring schedules in real time with verified photo proof and JWT authentication.',
    'p.stms.desc':
      'Monthly consultant timesheet platform (v2.2.0) with flexible 16–15 cut-off cycles, automated work-hour calculation, 3-tier approvals (<em>PM → Dept Head → Div Head</em>), official <code>ExcelJS</code> export, and dual PDF engines (digital approval stamp vs clean print).',
    'p.stms.out': '<span>Impact</span> Migrating from Google Sheets to Supabase PostgreSQL dropped load times under 0.5s and standardized monthly approvals.',
    'p.rpa.desc':
      'High-volume daily automation suite: <strong>iDempiere ERP Sales Order Auto-Input</strong> (Header &amp; Line from Excel via persistent Chrome), <strong>AR Invoice Harvester</strong>, <strong>eBAST PRIMA Full Scraper</strong> (Chrome CDP 9222 + Checkpoint Recovery), <strong>Outlook Win32COM Batch Invoice Drafter</strong> (HTML table + SharePoint links + 16 CCs), and a local <strong>Outlook Classic MCP Server</strong>.',
    'p.rpa.out': '<span>Impact</span> Turns hours of manual ERP entry, portal downloads, and batch invoice emailing into repeatable, duplicate-safe automated runs.',
    'p.pharma.desc':
      'Integrated pharmacy suite (POS Cashier + <em>PR → PO → GR</em> supply chain) built on a <strong>Local-First Multi-Tenant</strong> architecture. Separates Main Warehouse vs POS Counter stock, adds a <strong>Hard-Stop Expired Guard</strong>, prescription compounding (tuslah/embalase), FEFO alerts, and PBF payables tracking.',
    'p.pharma.out': '<span>Impact</span> Unifies fast cashier checkout (Cash/QRIS/Debit) with multi-depot inventory and PBF debt control in an instant demo-ready web app.',
    'p.hub.desc':
      'Automated <code>sync.py</code> and <code>build_central_db.py</code> pipelines consolidating separate Excel sources (PO Lists, <strong>40,900+ BOQ rows</strong>, eBAST, Invoices) into a relational SQLite DB (<code>central_ism.db</code>), <strong>FastAPI</strong> REST hub, 390+ Obsidian Markdown vault notes, and an AI Search JSON index.',
    'p.hub.out': '<span>Impact</span> Turns scattered project spreadsheets into a single indexed knowledge graph queryable across PO ↔ ACT ↔ BOQ ↔ Invoice in milliseconds.',
    'p.more': 'View architecture →',
    'p.moreShot': 'View screenshot & details →',
    'p.more3': 'View 3 screenshots & details →',
    'idx.title': 'Complete Index of Additional Systems & Utilities',
    'idx.hint': 'Click any row to inspect architecture details & previews',
    'row.detail': 'Details →',
    'row.open': 'Open ↗',
    'row.bast': 'End-to-end digital verification flow: PR/PO Done → Site RFS → Submit BAST → QR Approval → Ready to Invoice with Excel exports and pytest coverage.',
    'row.reroute': 'Audits thousands of eBAST documents to flag misrouted reviewers (<em>Wrong Route</em> vs <em>Correct Route</em>) and generates PIC WhatsApp follow-up drafts.',
    'row.mobil': 'Interactive 4-side vehicle body inspection on HTML5 Canvas, Fuel Gauge, digital signature, driver license upload to Supabase Storage, and 2-tier approval.',
    'row.casys': 'Zero-dependency field cash advance SPA: Admin/PM RBAC, real-time budget cap validation, expense charts, and automatic receipt archiving to Google Drive.',
    'row.assign': 'Reconciles thousands of partner site assignments against PR/PO & Project IDs, paired with a Flask Telecom Dashboard generating automated <code>.pptx</code> decks.',
    'row.util': 'Regional Round-Robin site mapping, 50-record bulk document numbering (<code>LockService</code>), PO Item Splitter v4, PR Draft Generator v4, and Invoice Dashboard (v1–v9).',
    'row.bot3d': 'Node.js WhatsApp bot (<code>wa-automate</code>), Python <code>pyzk</code> ZKTeco biometric puller (23,000+ logs), Remotion 3D video pipeline, and Three.js WebGL + RSVP.',
    'row.mat': 'Zero-dependency Node.js 22 + SQLite + QR Code material approval app on VPS, plus a Google Apps Script supplier dashboard auto-flattening merged spreadsheet cells.',
    'row.mob': 'Flutter Android APK v1.2.0 (Google ML Kit OCR + Hive + Gemini API) for scanning physical notes, plus a Next.js 16 + Supabase digital creator storefront prototype.',
    'row.devq': 'Flask web runner with live logs for Python scripts, high-speed Node.js LAN file server, Web Camera document handover tracker, and a BTC/USDT quant backtester (<code>ccxt</code>).',
    'sec3.title': 'Technology & Domain Map',
    'sec3.summary': 'Languages, tools, and operational systems used daily in real workflows and production environments.',
    'cap1.title': 'Data Analytics & BI',
    'cap1.desc': 'Million-row dataset processing, multi-branch consolidation, and billing accuracy audits.',
    'cap2.title': 'ERP & Project Controls',
    'cap2.desc': 'Deep fluency in national distribution operations and telecom infrastructure project lifecycles.',
    'cap3.title': 'Web, Mobile & Databases',
    'cap3.desc': 'Designing responsive interfaces, Android builds, and clean relational database schemas.',
    'cap4.title': 'Automation, Bots & Ops',
    'cap4.desc': 'Operating stable production services and bridging systems across enterprise platforms.',
    'sec4.kicker': '04 · WORKING APPROACH',
    'sec4.quote':
      '"With <em>10+ years of operational data intuition</em> supported by CLI and AI workflows, I translate complex business rules into clean, accurate, and audit-ready automated systems."',
    'sec4.copy':
      'Just as an analyst relies on Excel and Power Query instead of manual arithmetic, I use CLI and AI workflows as an execution accelerator. Every system shown here has its data schema designed by me, tested against real operational volume, and maintained through production iterations.',
    'ap1.t': 'Start from Field Bottlenecks',
    'ap1.d': 'Map end-users, data sources, and failure points thoroughly before picking any framework or tool.',
    'ap2.t': 'Audit-Ready Data Design',
    'ap2.d': 'Input rules, validation checks, Project ID/PO/ACT relations, and export formats are defined upfront.',
    'ap3.t': 'Built for Real Conditions',
    'ap3.d': 'Resilient fallbacks by default — from scraper checkpoint recovery and persistent sessions to VPS database backups.',
    'ap4.t': 'Clean Documentation',
    'ap4.d': 'Every system and SOP is documented (architecture, DB schema, deploy playbooks) for long-term maintainability.',
    'r90.kicker': 'FIRST 30 — 90 DAY IMPACT',
    'r90.sub': 'Concrete value delivered from day one when joining your operations or data team',
    'r90.p1': 'DAYS 01 — 30',
    'r90.t1': 'Data Flow & Validation Audit',
    'r90.d1': 'Map time-consuming Excel/ERP reporting pipelines, clean master data inconsistencies, and establish reliable reconciliation rules.',
    'r90.p2': 'DAYS 31 — 60',
    'r90.t2': 'Central Dashboards & Automation',
    'r90.d2': 'Build unified management dashboards (Looker/Tableau/Web) and Python scripts that eliminate repetitive ERP entry, emailing, and recaps.',
    'r90.p3': 'DAYS 61 — 90',
    'r90.t3': 'Self-Service Internal Tools',
    'r90.d3': 'Ship tailored internal portals (tracking, approvals, document numbering, timesheets) complete with SOP documentation for lasting team speed.',
    'sec5.title': 'Education, Certifications & Languages',
    'edu.formal': 'Formal Education',
    'edu.ut': 'Continued Higher Education (transferred from Universitas Pamulang)',
    'edu.unpam': 'Higher Education',
    'edu.smk': 'Information Technology · Tasikmalaya · Graduated 2014',
    'edu.certK': 'Certifications & Competency',
    'edu.certT': 'IT Competency Certificate & CLCP',
    'edu.certM': 'Backed by 10+ years of hands-on ERP, BI & automation delivery',
    'edu.langK': 'Languages',
    'edu.idN': 'Indonesian',
    'edu.idD': 'Native — executive reporting & cross-team coordination',
    'edu.enN': 'English',
    'edu.enD': 'Basic — technical docs, ERP systems & written correspondence',
    'sec6.kicker': '06 · CONTACT',
    'sec6.title': 'Let’s discuss Data Analyst, Reporting, or Operational Systems opportunities.',
    'sec6.desc': 'Open to full-time roles and high-impact operational systems or data automation collaborations.',
    'sec6.meta': 'Static, fast, bilingual ID/EN & ATS-ready PDF resumes',
    'mbar.works': 'Work'
  };

  // Snapshot original Indonesian strings directly from the DOM on load
  const ID_STRINGS = {};
  document.querySelectorAll('[data-i18n]').forEach(el => {
    ID_STRINGS[el.dataset.i18n] = el.textContent;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    ID_STRINGS[el.dataset.i18nHtml] = el.innerHTML;
  });

  let currentLang = 'id';
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  const savedLang = localStorage.getItem('cv-lang');
  if (urlLang === 'en' || urlLang === 'id') currentLang = urlLang;
  else if (savedLang === 'en' || savedLang === 'id') currentLang = savedLang;

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    root.lang = currentLang;
    localStorage.setItem('cv-lang', currentLang);

    const dict = currentLang === 'en' ? EN_STRINGS : ID_STRINGS;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const k = el.dataset.i18nHtml;
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });

    // Update ATS PDF links to match language
    const pdfHref =
      currentLang === 'en'
        ? 'assets/CV_Devry_Rizkie_Handayani_EN.pdf'
        : 'assets/CV_Devry_Rizkie_Handayani_ID.pdf';
    ['atsPdfLink', 'heroPdfLink', 'mobilePdfLink'].forEach(id => {
      const a = document.getElementById(id);
      if (a) a.setAttribute('href', pdfHref);
    });

    // Update toggle pill highlight
    document.querySelectorAll('[data-lang-opt]').forEach(span => {
      span.classList.toggle('is-active', span.dataset.langOpt === currentLang);
    });

    const cmdInput = document.getElementById('cmdInput');
    if (cmdInput) {
      cmdInput.placeholder =
        currentLang === 'en'
          ? 'Search projects, skills (SAP, Next.js, Flutter, iDempiere), or actions...'
          : 'Cari proyek, skill (SAP, Next.js, Flutter, iDempiere), atau aksi...';
    }
  }

  document.getElementById('langToggle')?.addEventListener('click', () => {
    withTransition(() => {
      applyLanguage(currentLang === 'id' ? 'en' : 'id');
    });
  });

  /* ── 3. Mobile Navigation ── */
  const burger = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      burger.setAttribute('aria-expanded', String(open));
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.hidden = true;
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── 4. Active Nav Highlight ── */
  const navLinks = Array.from(document.querySelectorAll('.nav-menu a'));
  const observed = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && observed.length) {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === id));
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );
    observed.forEach(el => io.observe(el));
  }

  /* ── 5. Copy Email Inline ── */
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy');
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        btn.textContent = currentLang === 'en' ? 'Copied' : 'Tersalin';
        btn.classList.add('is-copied');
        setTimeout(() => {
          btn.textContent = currentLang === 'en' ? 'Copy' : 'Salin';
          btn.classList.remove('is-copied');
        }, 1800);
      } catch {
        window.location.href = `mailto:${val}`;
      }
    });
  });

  /* ── 6. Category Filter ── */
  const filterBtns = Array.from(document.querySelectorAll('.fbtn'));
  const allItems = Array.from(document.querySelectorAll('[data-project]'));
  const flagshipGrid = document.getElementById('flagshipGrid');
  const indexWrapper = document.querySelector('.index-wrapper');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      let flagshipVisible = 0;
      let indexVisible = 0;
      allItems.forEach(el => {
        const match = cat === 'all' || el.dataset.category === cat;
        el.classList.toggle('is-hidden', !match);
        if (match && el.classList.contains('flagship-item')) flagshipVisible++;
        if (match && el.classList.contains('sys-row')) indexVisible++;
      });

      if (flagshipGrid) flagshipGrid.style.display = flagshipVisible > 0 ? '' : 'none';
      if (indexWrapper) indexWrapper.style.display = indexVisible > 0 ? '' : 'none';
    });
  });

  /* ── 7. Complete Verified Case Study Catalog (16 Systems, Bilingual Ready + Live Previews) ── */
  const CATALOG = {
    'pr-tracker': {
      cat: 'Operasional · VPS Production',
      year: '2026',
      title: 'PR–PO Tracker Web & Auto-PR Pipeline',
      sub: 'Pusat kendali PR–PO proyek infrastruktur Telco yang berjalan 24/7 di Ubuntu VPS',
      subEn: '24/7 centralized PR–PO command center for telecom infrastructure on Ubuntu VPS',
      problem:
        'Pelacakan ratusan hingga ribuan item PR dan PO sebelumnya tersebar di file Excel terpisah dan portal eksternal, menyulitkan pemantauan pending approval secara langsung serta menyita waktu saat menyusun laporan pagu per Site ID.',
      problemEn:
        'Tracking hundreds to thousands of PR and PO line items across separate spreadsheets and external portals made pending approvals hard to monitor and Site ID reporting slow.',
      arch: [
        'Dibangun dengan <strong>FastAPI + SQLite + Pandas</strong> di Ubuntu Linux VPS di belakang <strong>Nginx Reverse Proxy</strong> dan <strong>Systemd auto-restart</strong>.',
        'Memiliki tiga modul utama: <strong>Dashboard Tracker</strong>, <strong>Project Hub</strong> (agregasi pagu multi-vendor &amp; mapping Site ID), dan <strong>Executive Summary</strong>.',
        'Arsitektur <strong>Hybrid Scraping</strong>: menarik data cepat lewat API + session cache dengan fallback Selenium otomatis.',
        'Dilengkapi <strong>Auto-PR Runner V2 (Headless VPS)</strong>, manajemen batch log, <strong>Cron Job jam 06:00 &amp; 18:00</strong>, notifikasi WhatsApp otomatis, serta ekspor Excel per Site ID &amp; line item.'
      ],
      impact: 'Menggantikan pengecekan manual yang lambat menjadi dashboard real-time 24 jam yang langsung dipakai tim delivery dan finance.',
      impactEn: 'Replaced slow manual portal checks with a 24/7 real-time dashboard used daily by delivery and finance teams.',
      stack: ['Python', 'FastAPI', 'SQLite', 'Pandas', 'OpenPyXL', 'Nginx', 'Systemd', 'Cron', 'Hybrid API + Selenium'],
      links: [],
      note: 'Berjalan di server internal produksi perusahaan — akses publik dibatasi demi kerahasiaan data proyek.'
    },
    'rmh-facility': {
      cat: 'Full-Stack · Next.js 16 & Prisma',
      year: '2026',
      title: 'RMH Facility Hub',
      sub: 'Sistem manajemen kebersihan & operasional gedung bertingkat berbasis Next.js 16 + Supabase',
      subEn: 'Multi-role building operations & cleaning platform built on Next.js 16 + Prisma + Supabase',
      problem:
        'Checklist kebersihan dan pemeliharaan gedung sebelumnya bergantung pada form kertas manual sehingga supervisor sulit memverifikasi bukti pengerjaan real-time maupun menindaklanjuti kerusakan fasilitas.',
      problemEn:
        'Paper-based building checklists prevented supervisors from verifying daily task completion in real time or escalating maintenance findings quickly.',
      arch: [
        'Arsitektur modern menggunakan <strong>Next.js 16 (App Router), React 19, TypeScript 5, dan Tailwind CSS v4</strong> di Vercel region Singapore (<code>sin1</code>).',
        'Skema relasional <strong>PostgreSQL (Supabase) + Prisma ORM 6.4</strong> (7 model) dengan 3 peran RBAC (Admin, Supervisor, OB).',
        'Alur lapangan: auto-generate tugas harian (10 area riil &amp; 30+ tugas), live camera <em>Before &amp; After</em> ke <strong>Supabase Storage</strong>, dan laporan insiden berlevel urgensi.',
        'Autentikasi aman menggunakan HTTP-Only JWT Cookie (<code>jose</code> &amp; <code>bcryptjs</code>) plus rekap PDF harian.'
      ],
      impact: 'Mendigitalkan 100% operasional kebersihan gedung dengan bukti foto terverifikasi dan mempercepat pelaporan temuan kerusakan.',
      impactEn: 'Digitized 100% of daily building operations with verified photo evidence and structured supervisor PDF summaries.',
      stack: ['Next.js 16', 'React 19', 'TypeScript 5', 'Tailwind v4', 'Prisma ORM', 'Supabase PostgreSQL & Storage', 'JWT/Jose', 'Vercel'],
      links: [],
      note: 'Aplikasi operasional internal — arsitektur database dan demo fitur dapat ditunjukkan saat wawancara.'
    },
    'stms': {
      cat: 'Live Production · Vercel & Supabase',
      year: '2026',
      title: 'STMS — Smart Timesheet Management System (v2.2.0)',
      sub: 'Aplikasi manajemen jam kerja bulanan & approval 3 tingkat konsultan proyek Telco',
      subEn: 'Monthly consultant timesheet & 3-tier approval web app on Vercel + Supabase',
      problem:
        'Rekap timesheet bulanan konsultan dengan periode cut-off khusus (tanggal 16–15) dan tanda tangan berjenjang sebelumnya berjalan lambat di spreadsheet manual dan rawan selisih kalkulasi jam kerja.',
      problemEn:
        'Monthly consultant timesheets with custom 16–15 cut-off cycles and 3-level sign-offs were slow and error-prone in manual spreadsheets.',
      arch: [
        'Migrasi backend dari Google Sheets ke <strong>Supabase PostgreSQL</strong> dengan hosting <strong>Vercel Edge CDN</strong> — waktu muat <strong>&lt; 0,5 detik</strong>.',
        'Kalkulasi jam kerja presisi otomatis (<code>parseWorkHours</code>), filter periode cut-off fleksibel, serta alur persetujuan 3 tingkat: <strong>PM → Dept Head → Div Head</strong>.',
        'Ekspor resmi berformat Excel melalui <strong>ExcelJS</strong> serta <strong>Dual PDF Engine</strong> (stempel digital approval vs cetak bersih).'
      ],
      impact: 'Mempercepat proses verifikasi dan persetujuan timesheet bulanan seluruh tim konsultan proyek dengan standar dokumen resmi.',
      impactEn: 'Accelerated monthly timesheet verification across project consultants with sub-second performance and official Excel/PDF exports.',
      stack: ['SPA JavaScript ES6+', 'Tailwind CSS', 'Supabase PostgreSQL', 'ExcelJS', 'jsPDF', 'Vercel'],
      screenshots: [
        { src: 'assets/stms-preview.webp', caption: 'STMS v2.2.0 Live di Vercel — Portal Timesheet & Approval 3 Tingkat (Supabase PostgreSQL)' }
      ],
      links: [{ label: 'Buka Aplikasi Live ↗', url: 'https://timesheet-flax-nu.vercel.app/' }],
      note: null
    },
    'erp-rpa': {
      cat: 'Enterprise RPA · ERP & Outlook',
      year: '2026',
      title: 'ERP iDempiere, PRISCA & Outlook RPA Suite',
      sub: 'Kumpulan otomasi transaksi ERP, scraping portal enterprise, dan integrasi email Outlook',
      subEn: 'High-volume ERP automation, resilient enterprise portal scrapers & Outlook integration suite',
      problem:
        'Tim operasional menghadapi volume pekerjaan repetitif harian: input Sales Order ke ERP iDempiere, penarikan data AR Invoice, download ribuan dokumen eBAST PRIMA & PRISCA, hingga penyusunan puluhan email tagihan di Outlook.',
      problemEn:
        'Operations staff spent hours daily on repetitive iDempiere Sales Order entry, AR Invoice extraction, eBAST/PRISCA document downloads, and Outlook billing emails.',
      arch: [
        '<strong>Auto-Input Sales Order iDempiere:</strong> Skrip Python dengan sesi Chrome persisten untuk mengisi SO Header &amp; Line otomatis dari Excel.',
        '<strong>AR Invoice Harvester:</strong> Ekstraksi otomatis data AR Invoice ERP ke Excel siap rekonsiliasi.',
        '<strong>eBAST PRIMA &amp; PRISCA Scrapers:</strong> Menggunakan <strong>Chrome Remote Debugging (port 9222)</strong> + <strong>Checkpoint Recovery</strong> serta auto-rename folder/dokumen BAST.',
        '<strong>Outlook Win32COM Invoice Drafter &amp; MCP Server:</strong> Membuat puluhan draft email resmi (tabel HTML, SharePoint, 16 CC, log anti-duplikasi) plus <strong>Outlook Classic MCP Server</strong> lokal.'
      ],
      impact: 'Memangkas berjam-jam pekerjaan administratif manual harian menjadi eksekusi otomatis yang konsisten dan minim human error.',
      impactEn: 'Reduced hours of repetitive ERP entry and billing correspondence to repeatable, duplicate-safe automated runs.',
      stack: ['Python', 'Selenium WebDriver', 'Chrome CDP 9222', 'Win32COM (Outlook)', 'MCP Server', 'Pandas', 'OpenPyXL'],
      links: [],
      note: 'Dijalankan lokal dan di server internal demi keamanan akses ERP serta mailbox perusahaan.'
    },
    'pharmaflow': {
      cat: 'Live Demo · Pharmacy ERP & Smart POS',
      year: '2026',
      title: 'PharmaFlow — Pharmacy ERP & Smart POS',
      sub: 'Platform sistem informasi manajemen apotek dan rantai pasok berarsitektur Local-First Multi-Tenant',
      subEn: 'Local-First Multi-Tenant pharmacy ERP, POS cashier & supply chain web application',
      problem:
        'Apotek membutuhkan kasir cepat yang tetap berjalan meski koneksi internet tidak stabil, sekaligus kendali ketat pemisahan stok gudang, obat kedaluwarsa, dan hutang distributor (PBF).',
      problemEn:
        'Pharmacies need fast, offline-resilient cashier checkout coupled with strict warehouse vs counter stock control, expiry guards, and supplier payable tracking.',
      arch: [
        'Arsitektur <strong>Local-First Multi-Tenant</strong> (<code>tenant_demo_</code>) berbasis <strong>Modular JS ES6+ &amp; LocalStorage</strong> sehingga langsung siap dicoba via browser.',
        'Memisahkan stok <strong>Gudang Utama vs Etalase POS</strong> lengkap dengan modul transfer stok.',
        'Kasir penjualan bebas (OTC) &amp; resep racikan dokter (tuslah/embalase), Tunai/QRIS/Debit, dan proteksi <strong>Hard-Stop Expired Guard</strong>.',
        'Alur pengadaan <em>PR → PO → Goods Receiving (GR)</em> dengan approval APJ, peringatan FEFO/ED &lt; 30 hari, ekspor SheetJS, dan pelacakan faktur hutang PBF.'
      ],
      impact: 'Menyatukan kasir penjualan cepat dengan kendali stok &amp; pengadaan apotek dalam satu dashboard 360° yang dapat langsung dicoba melalui akun demo.',
      impactEn: 'Unifies fast POS checkout with multi-depot inventory, FEFO guards, and PBF payables in an interactive demo-ready web app.',
      stack: ['HTML5', 'Tailwind CSS', 'Modular JS ES6+', 'Multi-Tenant LocalStorage', 'SheetJS', 'GitHub Pages'],
      screenshots: [
        { src: 'assets/pharmaflow-dashboard.webp', caption: 'Dashboard Eksekutif 360° — Penjualan Kasir, Aset Inventori Multi-Depo, PR/PO Aktif & Peringatan FEFO/ED' },
        { src: 'assets/pharmaflow-pos.webp', caption: 'Kasir Penjualan Pasien (POS) — Mode OTC & Resep Racikan dengan Hard-Stop Expired Guard' },
        { src: 'assets/pharmaflow-procurement.webp', caption: 'Manajemen Pengadaan (Purchase Orders) — Filter Supplier PBF, Status & Ekspor Data' }
      ],
      links: [{ label: 'Buka Demo Live (Akun Demo) ↗', url: 'https://drizkieh.github.io/pharmaflow/' }],
      note: 'Pilih tenant "Apotek Utama (Demo)" lalu pilih salah satu akun demo (mis. Apt. Budi Santoso atau Siti Kasir) untuk langsung mencoba seluruh fitur.'
    },
    'central-hub': {
      cat: 'Data Hub · FastAPI & SQLite',
      year: '2026',
      title: 'ISM Central Knowledge & Relational Hub',
      sub: 'Pipeline konsolidasi Excel PO, 40.900+ BOQ, eBAST & Invoice menjadi SQLite & AI Search Index',
      subEn: 'Relational SQLite & FastAPI knowledge hub consolidating 40,900+ BOQ rows, POs, eBAST & Invoices',
      problem:
        'Data proyek tersebar di puluhan file Excel berukuran besar (BOQ Gabungan, PO List, eBAST Out Going, No BAST) sehingga pencarian relasi antar PO, ACT ID, dan nilai invoice membutuhkan waktu lama.',
      problemEn:
        'Project records lived across dozens of heavy Excel workbooks, making cross-document lookups between POs, BOQs, ACT IDs, and Invoices slow.',
      arch: [
        'Skrip <code>sync.py</code> &amp; <code>build_central_db.py</code> mengolah sumber Excel menjadi database SQLite relasional (<code>central_ism.db</code> &amp; <code>master_tis.db</code> — 40.900+ baris BOQ).',
        'Otomatis menghasilkan 390+ catatan terstruktur ke <strong>Obsidian Markdown Vault</strong> serta <code>ai_search_index.json</code> untuk pencarian instan AI CLI.',
        'Dilengkapi REST API berbasis <strong>FastAPI</strong> (<code>central_hub_web</code>) untuk menelusuri KPI dan relasi silang dokumen.'
      ],
      impact: 'Mengubah tumpukan spreadsheet terpisah menjadi satu knowledge graph terindeks yang bisa dicari dalam milidetik.',
      impactEn: 'Consolidated scattered spreadsheets into a single indexed relational hub searchable in milliseconds.',
      stack: ['Python', 'FastAPI', 'SQLite', 'Pandas', 'JSON Search Index', 'Obsidian Markdown Generator'],
      links: [],
      note: 'Berjalan secara lokal sebagai pusat pengetahuan operasional proyek.'
    },
    'bast-approval': {
      cat: 'Operasional · Internal VPS',
      year: '2026',
      title: 'Portal Approval BAST & Invoice Mitra',
      sub: 'Digitalisasi alur verifikasi BAST dan pengajuan tagihan mitra dari PR/PO selesai',
      subEn: 'Digital partner BAST verification & invoicing workflow portal with QR codes',
      problem: 'Verifikasi berkas BAST mitra melalui email dan chat membuat status revisi sulit dilacak sebelum masuk tahap penagihan.',
      problemEn: 'Email/chat BAST verification left revision statuses untracked and slowed partner billing cycles.',
      arch: [
        'Dibangun dengan <strong>FastAPI, Jinja2, dan SQLite</strong> dengan pemisahan peran mitra dan verifikator internal.',
        'Mengatur alur resmi: <strong>PR/PO Done → Site RFS → Submit BAST → Review &amp; Approval → Siap Invoice</strong>.',
        'Menghasilkan <strong>QR Code verifikasi</strong>, rekap Excel (<code>openpyxl</code>), dan dilengkapi test suite <code>pytest</code>.'
      ],
      impact: 'Memberikan visibilitas penuh status persetujuan BAST tiap mitra dan mempercepat siklus verifikasi sebelum penagihan.',
      impactEn: 'Delivered transparent approval tracking for partners and accelerated pre-billing verification.',
      stack: ['Python', 'FastAPI', 'Jinja2', 'SQLite', 'QRCode', 'OpenPyXL', 'Pytest'],
      links: [],
      note: 'Aplikasi internal untuk koordinasi verifikasi berkas mitra.'
    },
    'ebast-rerouting': {
      cat: 'Workflow & Rule Engine',
      year: '2026',
      title: 'eBAST Approval Rerouting & Follow-Up Engine v4.0',
      sub: 'Mesin audit otomatis rute approval ribuan dokumen eBAST Telkominfra',
      subEn: 'Automated rule engine auditing approval routing across thousands of eBAST documents',
      problem: 'Ribuan dokumen eBAST sering tertahan karena salah penunjukan PIC reviewer di portal.',
      problemEn: 'Thousands of eBAST documents stalled due to misassigned portal reviewers.',
      arch: [
        'Dibangun dengan <strong>Python Flask, Pandas, OpenPyXL, dan Google Sheets API</strong> + mesin aturan kustom (<code>rules.json</code>).',
        'Mendeteksi otomatis status <em>SALAH_RUTE</em> vs <em>SESUAI_RUTE</em>, mengelompokkan dokumen pending per PIC, dan menyusun draf follow-up WA sesuai jam kerja.'
      ],
      impact: 'Mempercepat deteksi hambatan approval di ribuan dokumen eBAST sehingga tindak lanjut ke PIC jauh lebih tepat sasaran.',
      impactEn: 'Pinpointed misrouted approvals across thousands of documents for fast, targeted PIC follow-up.',
      stack: ['Python Flask', 'Pandas', 'OpenPyXL', 'Google Sheets API', 'Custom Rules Engine'],
      links: [],
      note: 'Sistem internal operasional audit approval eBAST.'
    },
    'form-mobil': {
      cat: 'Live Production · Supabase & Canvas',
      year: '2026',
      title: 'Form Pemakaian & Pengembalian Mobil Lapangan',
      sub: 'Aplikasi inspeksi kendaraan operasional 4 sisi dengan tanda tangan digital dan approval',
      subEn: 'Interactive 4-side vehicle inspection & fleet borrowing web app on Supabase',
      problem: 'Peminjaman mobil operasional membutuhkan bukti kondisi bodi, BBM, peralatan darurat, dan foto SIM yang sah secara digital.',
      problemEn: 'Field fleet borrowing required verifiable 4-side damage logs, fuel levels, driver license photos, and approvals.',
      arch: [
        '<strong>HTML5 Canvas API</strong> untuk penandaan kondisi bodi mobil 4 sisi dan tanda tangan digital langsung di HP.',
        '<strong>Supabase PostgreSQL &amp; Storage Bucket</strong> untuk foto SIM, Fuel Gauge, notifikasi email, dashboard approval 2 tingkat, serta cetak PDF via <code>html2canvas</code> + <code>jsPDF</code>.'
      ],
      impact: 'Menertibkan kontrol aset kendaraan operasional dengan bukti inspeksi digital cepat (&lt;100ms) dan rekam jejak approval.',
      impactEn: 'Standardized fleet inspection and 2-tier approval with sub-100ms response times and PDF records.',
      stack: ['HTML5 Canvas', 'JavaScript ES6+', 'Supabase PostgreSQL', 'Supabase Storage', 'html2canvas', 'jsPDF'],
      screenshots: [
        { src: 'assets/mobil-preview.webp', caption: 'Form Pemakaian & Inspeksi Mobil Lapangan — Canvas 4 Sisi, Fuel Gauge & Supabase' }
      ],
      links: [{ label: 'Buka Aplikasi Live ↗', url: 'https://tisdelivery.github.io/Form_Pemakaian_Mobil/' }],
      note: null
    },
    'casys': {
      cat: 'Live Production · Zero-Dependency SPA',
      year: '2026',
      title: 'CASYS — Cash Advance & Expense Settlement System',
      sub: 'Sistem kendali dana talangan (Cash Advance) dan settlement struk proyek lapangan',
      subEn: 'Field cash advance, budget cap validation & receipt settlement SPA',
      problem: 'Dana talangan proyek lapangan rentan over-budget dan struk fisik sering tercecer sebelum settlement.',
      problemEn: 'Field project cash advances risked budget overruns and lost physical receipts before settlement.',
      arch: [
        'Zero-dependency SPA (HTML5, CSS3 Dark/Light, Vanilla JS) yang sangat cepat di jaringan lapangan.',
        'Terhubung ke <strong>Google Apps Script REST API</strong>, database <strong>Google Sheets</strong>, dan arsip struk ke <strong>Google Drive</strong> dengan RBAC Admin/PM dan validasi plafon budget.'
      ],
      impact: 'Mempermudah pelacakan realisasi dana talangan per site dan mengamankan arsip digital struk operasional.',
      impactEn: 'Prevented budget overruns via automated cap checks and centralized receipt archiving.',
      stack: ['HTML5 / CSS3', 'Vanilla JS ES6+', 'Google Apps Script API', 'Google Sheets DB', 'Google Drive Storage'],
      screenshots: [
        { src: 'assets/casys-preview.webp', caption: 'CASYS — Cash Advance & Settlement SPA dengan Google Apps Script API' }
      ],
      links: [{ label: 'Buka Aplikasi Live ↗', url: 'https://drizkieh.github.io/settlement/' }],
      note: null
    },
    'assignment-telecom': {
      cat: 'Operasional · Data & Auto-Reporting',
      year: '2026',
      title: 'Monitoring Assignment Mitra & Telecom Auto-PPTX Dashboard',
      sub: 'Rekonsiliasi ribuan site assignment lintas mitra dan generator deck presentasi manajemen',
      subEn: 'Multi-partner site reconciliation hub & automated PowerPoint deck generator',
      problem: 'Spreadsheet assignment mitra beragam formatnya, sementara deck evaluasi bulanan e-BAST & cashflow sebelumnya disusun manual.',
      problemEn: 'Heterogeneous partner assignment sheets required manual reconciliation and manual monthly PowerPoint updates.',
      arch: [
        '<strong>Monitoring Assignment Mitra:</strong> Skrip <strong>Python + Pandas</strong> dan web dashboard VPS untuk mencocokkan ribuan site terhadap master PR–PO &amp; Project ID.',
        '<strong>Telecom Rollout Dashboard:</strong> <strong>Flask + Pandas + NumPy</strong> yang menghasilkan slide PowerPoint (<code>.pptx</code>) otomatis via <strong>python-pptx</strong>.'
      ],
      impact: 'Menjaga sinkronisasi angka dashboard dan slide presentasi manajemen serta mempercepat deteksi anomali data mitra.',
      impactEn: 'Kept management decks synchronized with live operational data while flagging missing Project IDs automatically.',
      stack: ['Python', 'Flask', 'Pandas', 'NumPy', 'python-pptx', 'OpenPyXL', 'Linux VPS'],
      links: [],
      note: 'Sistem internal operasional & pelaporan manajemen.'
    },
    'ops-utilities': {
      cat: 'Live Tools & Operational Utilities',
      year: '2026',
      title: 'Site Mapping, Generator Nomor Bulk, Draft PR & Dashboard Invoice',
      sub: 'Kumpulan utilitas web penunjang operasional harian tim proyek & penagihan',
      subEn: 'Field ops web utilities: Round-Robin site mapping, bulk numbering & PR draft splitters',
      problem: 'Pembagian site teknisi, penomoran dokumen BAUT/BAPP/BAST massal, dan pemecahan draft PR manual rawan duplikasi.',
      problemEn: 'Manual technician site allocation, document numbering, and PR draft splitting caused duplicates and delays.',
      arch: [
        '<strong>Site Mapping Tool:</strong> Distribusi site otomatis per regional dengan algoritma <strong>Round Robin</strong>, ekspor Excel (<code>SheetJS</code>), histori Google Sheets, dan PIN gate.',
        '<strong>Generator Nomor Dokumen Bulk:</strong> Hingga 50 nomor resmi sekaligus bebas tabrakan nomor urut via <strong>Apps Script LockService</strong>.',
        '<strong>PO Item Splitter v4, Generator Draft PR v4 &amp; Dashboard Invoice TIS (v1–v9):</strong> Standalone HTML/JS tools &amp; Regex parser.'
      ],
      impact: 'Menghilangkan pembagian manual, duplikasi nomor dokumen, serta mempercepat persiapan draft PR lapangan.',
      impactEn: 'Eliminated numbering collisions and cut manual technician allocation and PR drafting time.',
      stack: ['JavaScript', 'SheetJS', 'Google Apps Script LockService', 'Regex', 'Flask', 'GitHub Pages'],
      screenshots: [
        { src: 'assets/sitemaping-preview.webp', caption: 'Site Mapping Tool — Aplikasi Distribusi Site Round Robin dengan Proteksi PIN Gate' }
      ],
      links: [
        { label: 'Buka Site Mapping ↗', url: 'https://drizkieh.github.io/sitemaping/' },
        { label: 'Buka Generator Nomor ↗', url: 'https://drizkieh.github.io/generator-penomoran/' }
      ],
      note: null
    },
    'bots-hardware-3d': {
      cat: 'Bots, Biometric Hardware & 3D',
      year: '2026',
      title: 'OpenWA Bot, ZKTeco Biometric, Remotion 3D & Kage WebGL',
      sub: 'Integrasi WhatsApp automation, perangkat absensi jaringan, video 3D terprogram, dan WebGL',
      subEn: 'WhatsApp bot automation, ZKTeco LAN biometric tool, programmatic 3D video & WebGL',
      problem: 'Kebutuhan auto-dispatch WA PIC, audit 23.000+ log mesin absensi jaringan lokal, video 3D berbasis kode, serta web 3D interaktif.',
      problemEn: 'Automated WhatsApp PIC alerts, local biometric log extraction, programmatic 3D video, and interactive WebGL experiences.',
      arch: [
        '<strong>OpenWA Bot:</strong> Node.js <code>@open-wa/wa-automate</code> dengan QR session persistence &amp; perintah rekap otomatis.',
        '<strong>ZKTeco Fingerprint CLI:</strong> Skrip Python <code>pyzk</code> read-only untuk menarik metadata perangkat &amp; 23.000+ log absensi ke CSV/JSON.',
        '<strong>Remotion 3D Pipeline:</strong> <strong>Remotion 4 + React Three Fiber + Three.js</strong> untuk merender video animasi 3D secara terprogram.',
        '<strong>Kage 3D Experience:</strong> Website 3D interaktif berbasis <strong>Three.js &amp; WebGL Shaders</strong> + sinkronisasi RSVP Google Sheets.'
      ],
      impact: 'Menunjukkan fleksibilitas teknis lintas domain — dari perangkat LAN dan messaging bot hingga 3D WebGL.',
      impactEn: 'Demonstrates cross-domain versatility from LAN hardware protocols and messaging bots to 3D WebGL.',
      stack: ['Node.js (@open-wa)', 'Python (pyzk)', 'Remotion 4 + R3F', 'Three.js WebGL', 'Google Apps Script'],
      screenshots: [
        { src: 'assets/kage3d-preview.webp', caption: 'Kage 3D WebGL Experience — Three.js Shaders, Scroll Scene & RSVP Sync' }
      ],
      links: [{ label: 'Buka Kage 3D Live ↗', url: 'https://devrytitin-story.github.io/wedding/' }],
      note: null
    },
    'material-supplier': {
      cat: 'Operasional · Node.js & Apps Script',
      year: '2026',
      title: 'Request Material Approval & Dashboard Barang Masuk Supplier',
      sub: 'Sistem pengajuan material berjenjang (VPS) & agregasi logistik barang masuk supplier',
      subEn: 'Zero-dependency Node.js material approval app (VPS) & Apps Script supplier logistics dashboard',
      problem: 'Pengajuan material butuh validasi 16 field + approval 2 tahap, sementara laporan supplier penuh sel tergabung (merged cells).',
      problemEn: 'Material requests needed 16-field validation + 2-tier approval, while supplier logs had complex merged cells.',
      arch: [
        '<strong>Request Material Approval:</strong> Aplikasi <strong>Node.js 22 zero-dependency + SQLite</strong> di VPS dengan 16 field tervalidasi, QR Code, Apps Script Mailer, &amp; ekspor Excel.',
        '<strong>Dashboard Barang Masuk Supplier:</strong> Web App <strong>Google Apps Script</strong> yang meratakan <em>merged cells</em> secara otomatis menjadi agregasi bulanan &amp; akumulatif.'
      ],
      impact: 'Menertibkan alur persetujuan material di VPS dan menyajikan laporan barang masuk supplier tanpa merapikan Excel manual.',
      impactEn: 'Structured material approvals on VPS and eliminated manual spreadsheet unmerging for supplier logistics.',
      stack: ['Node.js 22', 'SQLite', 'QRCode', 'Google Apps Script', 'HTML/CSS/JS'],
      links: [],
      note: 'Digunakan untuk kontrol permintaan material dan monitoring logistik supplier.'
    },
    'mobile-digital-store': {
      cat: 'Mobile Android APK & SaaS Web',
      year: '2026',
      title: 'OCR Notes Android APK (Flutter) & Digital Creator Store',
      sub: 'Aplikasi Android pemindai teks AI/OCR (APK v1.2.0) & prototipe platform toko produk digital',
      subEn: 'Flutter Android OCR APK (v1.2.0) with ML Kit & Gemini API, plus Next.js 16 digital storefront',
      problem: 'Kebutuhan memindai dokumen fisik di HP menjadi catatan offline serta eksplorasi arsitektur SaaS toko produk digital kreator.',
      problemEn: 'Offline mobile document scanning into structured notes and exploring modern multi-creator digital storefront architecture.',
      arch: [
        '<strong>OCR Notes (Android APK v1.1.0 &amp; v1.2.0):</strong> <strong>Flutter &amp; Dart</strong>, <strong>Google ML Kit Text Recognition</strong>, preprocessing gambar, database lokal <strong>Hive</strong>, dan integrasi <strong>Gemini API</strong>.',
        '<strong>Digital Store (digital-store12):</strong> Prototipe bio-link &amp; digital storefront berbasis <strong>Next.js 16, React 19, TypeScript 5, Tailwind v4, shadcn/base-ui, dan Supabase SSR</strong>.'
      ],
      impact: 'Memperluas kapabilitas pengembangan dari web &amp; otomasi data hingga build aplikasi mobile Android (.apk) dan arsitektur SaaS modern.',
      impactEn: 'Extends delivery capability across Android APK builds and modern Next.js + Supabase SaaS architectures.',
      stack: ['Flutter', 'Dart', 'Google ML Kit OCR', 'Hive', 'Gemini API', 'Next.js 16', 'Supabase SSR'],
      links: [],
      note: 'Aplikasi Android sudah ter-build menjadi APK siap pasang dan Digital Store dilengkapi PRD lengkap.'
    },
    'dev-quant-tools': {
      cat: 'Developer Tools, LAN & Quant',
      year: '2026',
      title: 'PyLauncher Web GUI, Fast File Server, Serah Terima & BTC Backtester',
      sub: 'Kumpulan tools utilitas lokal, file transfer LAN, ledger kamera, dan riset backtesting kuantitatif',
      subEn: 'Python web runner, high-speed Node.js LAN file server, camera handover tracker & quant backtester',
      problem: 'Menjalankan banyak skrip Python di terminal menyulitkan pemantauan log, transfer file besar lewat cloud lambat, dan strategi trading perlu validasi historis.',
      problemEn: 'Managing multiple local Python scripts, transferring large files over LAN without cloud limits, and validating trading rules historically.',
      arch: [
        '<strong>PyLauncher:</strong> Antarmuka web <strong>Flask + HTML/JS</strong> untuk menjalankan, menghentikan, mengedit config JSON, dan memantau live log skrip Python.',
        '<strong>Fast File Server:</strong> Server transfer file LAN/Wi-Fi pure <strong>Node.js HTTP stream</strong> dengan auto-deteksi IPv4 lokal.',
        '<strong>Tracking Serah Terima Dokumen:</strong> SPA HTML5 + Tailwind + <strong>Web Camera API</strong> untuk bukti fisik dokumen.',
        '<strong>BTC Quantitative Backtester:</strong> Python (<code>ccxt</code>, <code>pandas</code>, <code>numpy</code>, <code>matplotlib</code>) uji strategi SMA Crossover + RSI pada data 365 hari.'
      ],
      impact: 'Mempercepat eksekusi skrip harian, berbagi file besar lintas perangkat LAN, dan validasi strategi berbasis data historis.',
      impactEn: 'Streamlined local script execution, high-speed LAN transfers, and data-driven historical backtesting.',
      stack: ['Python Flask', 'Node.js Stream', 'Web Camera API', 'ccxt', 'Pandas', 'Matplotlib'],
      links: [],
      note: 'Koleksi utilitas internal dan eksplorasi teknik di workspace lokal.'
    }
  };

  /* ── 8. Fullscreen Screenshot Lightbox ── */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCap = document.getElementById('lightboxCap');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg || !lightboxCap) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || '';
    lightboxCap.textContent = caption || '';
    lightbox.hidden = false;
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImg.src = '';
  }

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  /* ── 9. Slide-Over Drawer Logic ── */
  const drawer = document.getElementById('drawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const drawerBody = document.getElementById('drawerBody');
  const drawerCat = document.getElementById('drawerCat');
  const drawerYear = document.getElementById('drawerYear');
  const drawerClose = document.getElementById('drawerClose');
  let lastFocus = null;

  function openDrawer(key) {
    const item = CATALOG[key];
    if (!item || !drawer || !backdrop) return;

    lastFocus = document.activeElement;
    drawerCat.textContent = item.cat;
    drawerYear.textContent = item.year;

    const isEn = currentLang === 'en';
    const sub = (isEn && item.subEn) ? item.subEn : item.sub;
    const problem = (isEn && item.problemEn) ? item.problemEn : item.problem;
    const impact = (isEn && item.impactEn) ? item.impactEn : item.impact;
    const archHtml = item.arch.map(a => `<li>${a}</li>`).join('');
    const stackHtml = item.stack.map(s => `<span>${s}</span>`).join('');
    const shots = Array.isArray(item.screenshots) ? item.screenshots : [];

    const galleryHtml = shots.length
      ? `
      <div class="dr-block">
        <div class="dr-k">${isEn ? 'Interface Preview' : 'Galeri Tampilan Aplikasi'} (${shots.length})</div>
        <div class="dr-gallery">
          <div class="dr-gallery-stage">
            <img id="drStageImg" src="${shots[0].src}" alt="${shots[0].caption}">
            <span class="dr-zoom-hint">${isEn ? 'Click to zoom ⤢' : 'Klik untuk perbesar ⤢'}</span>
            <div class="dr-gallery-cap" id="drStageCap">${shots[0].caption}</div>
          </div>
          ${
            shots.length > 1
              ? `<div class="dr-gallery-strip">
                  ${shots
                    .map(
                      (sh, idx) =>
                        `<button type="button" class="dr-thumb-btn${idx === 0 ? ' is-active' : ''}" data-shot-idx="${idx}" aria-label="${sh.caption}"><img src="${sh.src}" alt="${sh.caption}"></button>`
                    )
                    .join('')}
                </div>`
              : ''
          }
        </div>
      </div>`
      : '';

    const noteHtml = item.note ? `<div class="dr-note">${item.note}</div>` : '';
    const linksHtml = item.links.length
      ? `<div class="dr-cta-bar">${item.links
          .map(l => `<a class="dr-cta-btn" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`)
          .join('')}</div>`
      : '';

    drawerBody.innerHTML = `
      <h2 class="dr-title" id="drawerTitle">${item.title}</h2>
      <p class="dr-sub">${sub}</p>

      ${galleryHtml}

      <div class="dr-block">
        <div class="dr-k">${isEn ? 'Operational Problem' : 'Latar Belakang Masalah'}</div>
        <p class="dr-p">${problem}</p>
      </div>

      <div class="dr-block">
        <div class="dr-k">${isEn ? 'Architecture & Implementation' : 'Arsitektur & Implementasi'}</div>
        <ul class="clean-list">${archHtml}</ul>
      </div>

      <div class="dr-block">
        <div class="dr-k">${isEn ? 'Business Impact' : 'Dampak Operasional'}</div>
        <div class="dr-impact">${impact}</div>
      </div>

      <div class="dr-block">
        <div class="dr-k">${isEn ? 'Technology Stack' : 'Teknologi yang Dipakai'}</div>
        <div class="inline-specs">${stackHtml}</div>
      </div>

      ${noteHtml}
      ${linksHtml}
    `;

    drawer.hidden = false;
    backdrop.hidden = false;

    if (shots.length) {
      let activeShot = shots[0];
      const stageImg = document.getElementById('drStageImg');
      const stageCap = document.getElementById('drStageCap');
      stageImg?.addEventListener('click', () => openLightbox(activeShot.src, activeShot.caption));

      const thumbBtns = Array.from(drawerBody.querySelectorAll('.dr-thumb-btn'));
      thumbBtns.forEach(tb => {
        tb.addEventListener('click', () => {
          const i = Number(tb.dataset.shotIdx);
          const s = shots[i];
          if (!s || !stageImg || !stageCap) return;
          activeShot = s;
          stageImg.src = s.src;
          stageImg.alt = s.caption;
          stageCap.textContent = s.caption;
          thumbBtns.forEach(b => b.classList.toggle('is-active', b === tb));
        });
      });
    }

    requestAnimationFrame(() => {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
    });
    document.body.style.overflow = 'hidden';
    drawerClose?.focus();
  }

  function closeDrawer() {
    if (!drawer || !backdrop || drawer.hidden) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => {
      drawer.hidden = true;
      backdrop.hidden = true;
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }, 230);
  }

  allItems.forEach(el => {
    const key = el.dataset.project;
    el.addEventListener('click', () => openDrawer(key));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDrawer(key);
      }
    });
  });

  drawerClose?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);

  let sx = 0;
  drawer?.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  drawer?.addEventListener('touchend', e => {
    if (e.changedTouches[0].clientX - sx > 80) closeDrawer();
  }, { passive: true });

  /* ── 10. Command Palette (Ctrl+K / Quick Search) ── */
  const cmdBackdrop = document.getElementById('cmdBackdrop');
  const cmdInput = document.getElementById('cmdInput');
  const cmdResults = document.getElementById('cmdResults');
  const cmdOpenBtn = document.getElementById('cmdOpenBtn');
  const cmdCloseBtn = document.getElementById('cmdCloseBtn');
  let cmdActiveIdx = 0;
  let cmdFiltered = [];

  function buildCmdEntries() {
    const isEn = currentLang === 'en';
    const actions = [
      {
        title: isEn ? 'Download ATS Resume PDF (English)' : 'Unduh CV Standar ATS (Bahasa Indonesia)',
        sub: isEn ? '2-page machine-readable PDF' : 'Format PDF 2 halaman ramah ATS',
        type: 'PDF',
        keywords: 'pdf cv resume ats download unduh',
        run: () => {
          const a = document.getElementById('atsPdfLink');
          if (a) a.click();
        }
      },
      {
        title: isEn ? 'Switch Language to Indonesian (ID)' : 'Ubah Bahasa ke English (EN)',
        sub: 'ID / EN bilingual toggle',
        type: 'LANG',
        keywords: 'bahasa language english indonesia en id',
        run: () => withTransition(() => applyLanguage(isEn ? 'id' : 'en'))
      },
      {
        title: isEn ? 'Toggle Dark / Light Theme' : 'Ubah Tema Gelap / Terang',
        sub: 'Monograph light & dark mode',
        type: 'THEME',
        keywords: 'dark light tema theme mode',
        run: () => document.getElementById('themeToggle')?.click()
      },
      {
        title: isEn ? 'Print Web CV Layout' : 'Cetak Halaman CV (Ctrl+P)',
        sub: 'Browser print dialog',
        type: 'PRINT',
        keywords: 'print cetak pdf',
        run: () => window.print()
      },
      {
        title: isEn ? 'Jump to Experience (SAP SD, Dos Ni Roha, ISM)' : 'Lompat ke Pengalaman Kerja (SAP SD, Dos Ni Roha, ISM)',
        sub: '10+ years corporate track record',
        type: 'SECTION',
        keywords: 'sap sd looker tableau excel dos ni roha integra blaupunkt mcp experience pengalaman',
        run: () => document.getElementById('pengalaman')?.scrollIntoView({ behavior: 'smooth' })
      },
      {
        title: isEn ? 'Jump to 30–60–90 Day Impact & Approach' : 'Lompat ke Cara Kerja & Dampak 30–60–90 Hari',
        sub: 'How I work & onboarding value',
        type: 'SECTION',
        keywords: 'cara kerja approach 30 60 90 roadmap onboarding ai cli',
        run: () => document.getElementById('pendekatan')?.scrollIntoView({ behavior: 'smooth' })
      }
    ];

    const projects = Object.entries(CATALOG).map(([key, item]) => ({
      title: item.title,
      sub: (isEn && item.subEn) ? item.subEn : item.sub,
      type: item.links.length ? 'LIVE' : 'SYSTEM',
      keywords: `${item.title} ${item.cat} ${item.sub} ${item.stack.join(' ')}`.toLowerCase(),
      run: () => openDrawer(key)
    }));

    return [...projects, ...actions];
  }

  function renderCmdResults(query) {
    if (!cmdResults) return;
    const q = query.trim().toLowerCase();
    const all = buildCmdEntries();
    cmdFiltered = q
      ? all.filter(e => e.title.toLowerCase().includes(q) || e.sub.toLowerCase().includes(q) || e.keywords.includes(q))
      : all.slice(0, 9);

    cmdActiveIdx = 0;
    if (!cmdFiltered.length) {
      cmdResults.innerHTML = `<div class="cmd-empty">${currentLang === 'en' ? 'No matching project or skill found.' : 'Tidak ditemukan proyek atau keahlian yang cocok.'}</div>`;
      return;
    }

    cmdResults.innerHTML = cmdFiltered
      .map(
        (item, idx) => `
        <button type="button" class="cmd-item${idx === 0 ? ' is-selected' : ''}" data-cmd-idx="${idx}">
          <div class="cmd-item-main">
            <strong>${item.title}</strong>
            <span>${item.sub}</span>
          </div>
          <span class="cmd-item-type">${item.type}</span>
        </button>`
      )
      .join('');

    cmdResults.querySelectorAll('.cmd-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.cmdIdx);
        const chosen = cmdFiltered[idx];
        closeCmd();
        if (chosen) chosen.run();
      });
    });
  }

  function openCmd() {
    if (!cmdBackdrop || !cmdInput) return;
    cmdBackdrop.hidden = false;
    cmdInput.value = '';
    renderCmdResults('');
    document.body.style.overflow = 'hidden';
    cmdInput.focus();
  }

  function closeCmd() {
    if (!cmdBackdrop || cmdBackdrop.hidden) return;
    cmdBackdrop.hidden = true;
    if (drawer?.hidden) document.body.style.overflow = '';
  }

  cmdOpenBtn?.addEventListener('click', openCmd);
  cmdCloseBtn?.addEventListener('click', closeCmd);
  cmdBackdrop?.addEventListener('click', e => {
    if (e.target === cmdBackdrop) closeCmd();
  });

  cmdInput?.addEventListener('input', () => renderCmdResults(cmdInput.value));
  cmdInput?.addEventListener('keydown', e => {
    if (!cmdFiltered.length) return;
    const buttons = Array.from(cmdResults.querySelectorAll('.cmd-item'));
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      cmdActiveIdx = (cmdActiveIdx + 1) % cmdFiltered.length;
      buttons.forEach((b, i) => b.classList.toggle('is-selected', i === cmdActiveIdx));
      buttons[cmdActiveIdx]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cmdActiveIdx = (cmdActiveIdx - 1 + cmdFiltered.length) % cmdFiltered.length;
      buttons.forEach((b, i) => b.classList.toggle('is-selected', i === cmdActiveIdx));
      buttons[cmdActiveIdx]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = cmdFiltered[cmdActiveIdx];
      closeCmd();
      if (chosen) chosen.run();
    }
  });

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop?.hidden) openCmd();
      else closeCmd();
      return;
    }
    if (e.key === 'Escape') {
      if (lightbox && !lightbox.hidden) closeLightbox();
      else if (cmdBackdrop && !cmdBackdrop.hidden) closeCmd();
      else closeDrawer();
    }
  });

  // Apply initial language (handles ?lang=en or saved preference)
  applyLanguage(currentLang);
})();
