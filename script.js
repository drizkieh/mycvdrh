(() => {
  'use strict';

  /* ── Theme Toggle (Default: Crisp Light Body + Dark Executive Masthead) ── */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('cv-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  }

  themeToggle?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('cv-theme', next);
  });

  /* ── Print / Save PDF Triggers ── */
  const triggerPrint = () => window.print();
  ['printBtn', 'heroPrintBtn', 'mobilePrintBtn'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', triggerPrint);
  });

  /* ── Mobile Menu Drawer ── */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const willOpen = mobileNav.hidden;
      mobileNav.hidden = !willOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(willOpen));
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── Active Topbar Navigation Link on Scroll ── */
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const targets = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  if ('IntersectionObserver' in window && targets.length) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === id));
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );
    targets.forEach(sec => observer.observe(sec));
  }

  /* ── Copy Email Helper ── */
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy');
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        const old = btn.textContent;
        btn.textContent = 'Tersalin';
        btn.classList.add('is-copied');
        setTimeout(() => {
          btn.textContent = old;
          btn.classList.remove('is-copied');
        }, 1800);
      } catch {
        window.location.href = `mailto:${val}`;
      }
    });
  });

  /* ── Portfolio Filter (Covers both Featured + 3-Col Grid) ── */
  const filterBtns = Array.from(document.querySelectorAll('.ftab'));
  const allProjectCards = Array.from(document.querySelectorAll('[data-project]'));
  const featuredGrid = document.getElementById('featuredGrid');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      let visibleFeatured = 0;
      allProjectCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match && card.classList.contains('featured-card')) visibleFeatured++;
      });

      if (featuredGrid) {
        featuredGrid.style.display = visibleFeatured > 0 ? '' : 'none';
      }
    });
  });

  /* ── Verified Case Study Data ── */
  const CASE_STUDIES = {
    'pr-tracker': {
      badge: 'Production · Internal',
      badgeClass: 'pill-prod',
      year: '2026',
      title: 'PR–PO Tracker & Auto-PR Pipeline',
      subtitle: 'Sistem pelacakan Purchase Request & Purchase Order proyek infrastruktur Telco',
      problem:
        'Pelacakan ratusan hingga ribuan item PR dan PO sebelumnya tersebar di beberapa file Excel dan portal eksternal sehingga rawan selisih data, sulit memantau pending approval secara langsung, dan memakan waktu lama saat menarik laporan status per site.',
      solution: [
        'Membangun web app terpusat berbasis <strong>FastAPI + SQLite + Pandas</strong> yang berjalan sebagai service produksi di VPS Linux.',
        'Merancang arsitektur <strong>Hybrid Scraping</strong> (pengambilan data cepat via API + session cache, dengan fallback Selenium otomatis jika sesi berakhir).',
        'Menyediakan modul <strong>Auto-PR Runner</strong> lengkap dengan riwayat batch, log eksekusi, dan ringkasan pending approval langsung di dashboard.',
        'Menyediakan ekspor Excel terstruktur dengan agregasi nilai per Site ID maupun per line item untuk kebutuhan finance dan tim delivery.'
      ],
      impact:
        'Memusatkan status PR–PO dalam satu dashboard real-time, mempercepat pengecekan status per site dari hitungan menit menjadi detik, serta mengurangi pengecekan manual berulang.',
      stack: ['Python', 'FastAPI', 'SQLite', 'Pandas', 'OpenPyXL', 'Hybrid API + Selenium', 'Linux VPS (Systemd)'],
      url: null,
      internalNote: 'Sistem internal operasional perusahaan — akses publik dibatasi demi kerahasiaan data proyek.'
    },
    'bast-approval': {
      badge: 'Production · Internal',
      badgeClass: 'pill-prod',
      year: '2026',
      title: 'Portal Approval BAST & Invoice Mitra',
      subtitle: 'Digitalisasi alur verifikasi BAST dan pengajuan tagihan mitra dari PR/PO selesai',
      problem:
        'Proses verifikasi BAST dan kelengkapan dokumen tagihan mitra sering tersendat karena perpindahan berkas manual melalui email/chat, sulit melacak status revisi, dan rawan dokumen tercecer sebelum penagihan.',
      solution: [
        'Membangun portal web berbasis <strong>FastAPI, Jinja2, dan SQLite</strong> dengan pemisahan akses untuk mitra dan tim verifikasi internal.',
        'Menyusun alur kerja terstruktur: <strong>PR/PO selesai → unggah dokumen BAST → review &amp; approval berjenjang → siap invoice</strong>.',
        'Menambahkan pembuatan <strong>QR Code verifikasi</strong> pada dokumen serta ekspor rekap Excel (OpenPyXL).',
        'Dilengkapi automated test suite (<code>pytest</code>) untuk menjaga kestabilan alur persetujuan dan status dokumen.'
      ],
      impact:
        'Membuat alur persetujuan BAST mitra transparan dan terdokumentasi rapi, memangkas waktu bolak-balik konfirmasi status berkas antar tim.',
      stack: ['Python', 'FastAPI', 'Jinja2', 'SQLite', 'QRCode', 'OpenPyXL', 'Pytest'],
      url: null,
      internalNote: 'Aplikasi internal untuk kolaborasi operasional dengan mitra — demo tersedia saat sesi wawancara.'
    },
    'assignment-rekon': {
      badge: 'Production · Internal',
      badgeClass: 'pill-prod',
      year: '2026',
      title: 'Monitoring Assignment Mitra & Rekonsiliasi PR–PO',
      subtitle: 'Konsolidasi dan pencocokan ribuan data site assignment lintas mitra',
      problem:
        'Data assignment site yang berasal dari berbagai mitra dan spreadsheet sumber memiliki format beragam, sehingga rekonsiliasi terhadap daftar PR/PO dan Project ID secara manual sangat rentan kesalahan.',
      solution: [
        'Menyusun skrip <strong>rekonsiliasi otomatis berbasis Python &amp; Pandas</strong> untuk mencocokkan ribuan baris dataset site terhadap master PR–PO dan Project ID.',
        'Membangun antarmuka web monitoring di VPS Linux dengan mekanisme deploy aman yang memisahkan kode aplikasi dari database produksi.',
        'Mendeteksi otomatis site yang belum memiliki Project ID, selisih status, maupun duplikasi penugasan.'
      ],
      impact:
        'Mempercepat proses rekonsiliasi rutin lintas mitra dan memberikan visibilitas instan terhadap data site yang membutuhkan tindak lanjut administrasi.',
      stack: ['Python', 'Pandas', 'OpenPyXL', 'Web Dashboard', 'Linux VPS', 'Deploy Automation'],
      url: null,
      internalNote: 'Berjalan di lingkungan produksi internal — alur arsitektur dapat dijelaskan rinci saat diskusi.'
    },
    'erp-automation': {
      badge: 'Automation · Internal',
      badgeClass: 'pill-auto',
      year: '2026',
      title: 'ERP iDempiere & Outlook Automation Suite',
      subtitle: 'Otomasi input transaksi ERP, harvesting AR Invoice, dan integrasi arsip email Outlook',
      problem:
        'Tim operasional menghabiskan banyak waktu untuk input berulang Sales Order (Header &amp; Line) ke WebUI iDempiere, menarik data AR Invoice, menyusun email permintaan invoice, serta menelusuri lampiran kontrak lama di Outlook.',
      solution: [
        '<strong>Auto-Input SO iDempiere:</strong> Skrip Python dengan sesi Chrome persisten untuk mengisi SO Header &amp; Line otomatis dari template Excel tervalidasi.',
        '<strong>AR Invoice Harvester:</strong> Ekstraksi data invoice terstruktur ke Excel untuk kebutuhan rekonsiliasi bulanan.',
        '<strong>Outlook Classic MCP &amp; COM Tools:</strong> Server MCP lokal (read-only via <code>win32com</code>) dan skrip pencarian cepat untuk menelusuri riwayat Business Case, nomor SO, dan lampiran kontrak.',
        '<strong>Invoice Draft Generator:</strong> Pembuatan draft email permintaan invoice otomatis beserta nomor SO dan lampiran.'
      ],
      impact:
        'Mengubah pekerjaan administratif berulang yang sebelumnya memakan waktu berjam-jam menjadi proses terotomatisasi yang konsisten dan minim human error.',
      stack: ['Python', 'Selenium / Chrome Profile', 'Win32COM (Outlook)', 'MCP Server', 'OpenPyXL'],
      url: null,
      internalNote: 'Dijalankan secara lokal demi keamanan akses ERP dan mailbox perusahaan.'
    },
    'telecom-deck': {
      badge: 'Automation · Internal',
      badgeClass: 'pill-auto',
      year: '2026',
      title: 'Executive Telecom Dashboard & Auto-PPTX',
      subtitle: 'Dashboard monitoring e-BAST & cashflow dengan generator slide presentasi otomatis',
      problem:
        'Menyiapkan slide presentasi evaluasi operasional bulanan dari data e-BAST dan cashflow membutuhkan proses copy-paste grafik dan tabel berulang setiap periode pelaporan.',
      solution: [
        'Membangun dashboard web berbasis <strong>Flask + Pandas + NumPy</strong> yang memisahkan modul kalkulasi <code>ebast_service</code> dan <code>cashflow_service</code>.',
        'Mengintegrasikan modul <code>ppt_generator.py</code> berbasis <strong>python-pptx</strong> untuk menghasilkan deck presentasi PowerPoint lengkap langsung dari olahan data terbaru.'
      ],
      impact:
        'Memastikan angka di dashboard dan slide presentasi manajemen selalu sinkron sekaligus memangkas waktu persiapan materi rapat.',
      stack: ['Python', 'Flask', 'Pandas', 'NumPy', 'python-pptx', 'Gunicorn'],
      url: null,
      internalNote: 'Sistem internal analitik manajemen — format output deck dapat didemokan dengan data sampel.'
    },
    'sitemaping': {
      badge: 'Live Demo',
      badgeClass: 'pill-live',
      year: '2026',
      title: 'Site Mapping Tool (Round Robin)',
      subtitle: 'Distribusi site proyek ke teknisi lapangan secara adil per regional',
      problem:
        'Pembagian daftar site ke teknisi lapangan secara manual di spreadsheet memakan waktu lama dan berisiko menimbulkan ketimpangan beban kerja antar teknisi dalam satu regional.',
      solution: [
        'Pengguna mengunggah dua file: <strong>Data Site</strong> (daftar site + regional) dan <strong>Data Tim</strong> (teknisi + jabatan + kontak).',
        'Sistem membagi site secara merata per regional menggunakan algoritma <strong>Round Robin</strong>.',
        'Hasil pemetaan langsung dapat diunduh ke <strong>Excel (.xlsx)</strong> via SheetJS serta tercatat ke dashboard histori Google Sheets.',
        'Dilengkapi proteksi <strong>PIN gate</strong> untuk membatasi akses operasional tim.'
      ],
      impact:
        'Menghilangkan pembagian manual di spreadsheet dan menjamin distribusi beban kerja teknisi yang merata di setiap wilayah.',
      stack: ['JavaScript (Vanilla)', 'SheetJS', 'Google Sheets API', 'HTML / CSS', 'GitHub Pages'],
      url: 'https://drizkieh.github.io/sitemaping/',
      internalNote: null
    },
    'stms': {
      badge: 'Live Demo',
      badgeClass: 'pill-live',
      year: '2026',
      title: 'Smart Timesheet Management System (STMS)',
      subtitle: 'Pencatatan dan rekapitulasi timesheet operasional tim lapangan',
      problem:
        'Rekap absensi dan jam kerja tim proyek dari berbagai file terpisah menyulitkan verifikasi bulanan dan penelusuran riwayat approval.',
      solution: [
        'Merancang antarmuka web pencatatan timesheet yang terhubung ke backend API untuk menyimpan dan merekap data secara terpusat.',
        'Mempermudah pemantauan kehadiran, aktivitas harian, serta proses persetujuan oleh koordinator proyek.'
      ],
      impact:
        'Mempercepat proses konsolidasi timesheet bulanan dan meminimalkan keterlambatan pengumpulan laporan kehadiran tim.',
      stack: ['HTML / CSS / JavaScript', 'REST API', 'VPS Linux', 'GitHub Pages'],
      url: 'https://drizkieh.github.io/Timesheet-Management-System-TIS-/',
      internalNote: null
    },
    'penomoran': {
      badge: 'Live Demo',
      badgeClass: 'pill-live',
      year: '2026',
      title: 'Generator Penomoran & Utilitas Internal',
      subtitle: 'Standardisasi penomoran dokumen dan micro-apps operasional harian',
      problem:
        'Penomoran dokumen internal secara manual rentan terjadi nomor ganda, salah format kode divisi/bulan, dan menyulitkan pengarsipan dokumen.',
      solution: [
        'Membangun web tool ringan untuk menghasilkan nomor dokumen internal sesuai format standar perusahaan secara konsisten.',
        'Dikembangkan bersama utilitas operasional lain seperti <strong>Smart Settlement</strong> dan <strong>Form Pemakaian Mobil</strong> untuk menertibkan alur administrasi harian.'
      ],
      impact:
        'Menghilangkan kesalahan format dan duplikasi nomor dokumen serta mempercepat pengarsipan administrasi.',
      stack: ['HTML / CSS / JavaScript', 'Standardisasi SOP', 'GitHub Pages'],
      url: 'https://drizkieh.github.io/generator-penomoran/',
      internalNote: null
    }
  };

  /* ── Case Study Drawer ── */
  const drawer = document.getElementById('drawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const drawerBody = document.getElementById('drawerBody');
  const drawerBadge = document.getElementById('drawerBadge');
  const drawerYear = document.getElementById('drawerYear');
  const drawerClose = document.getElementById('drawerClose');
  let lastFocused = null;

  function openDrawer(key) {
    const item = CASE_STUDIES[key];
    if (!item || !drawer || !backdrop) return;

    lastFocused = document.activeElement;
    drawerBadge.textContent = item.badge;
    drawerBadge.className = `pill ${item.badgeClass}`;
    drawerYear.textContent = item.year;

    const solutionHtml = item.solution.map(s => `<li>${s}</li>`).join('');
    const stackHtml = item.stack.map(t => `<span>${t}</span>`).join('');
    const noteHtml = item.internalNote ? `<p class="dr-note">${item.internalNote}</p>` : '';
    const ctaHtml = item.url
      ? `<div class="dr-cta-row"><a class="btn btn-accent" href="${item.url}" target="_blank" rel="noopener noreferrer">Buka Demo Live ↗</a></div>`
      : '';

    drawerBody.innerHTML = `
      <h2 class="dr-title" id="drawerTitle">${item.title}</h2>
      <p class="dr-subtitle">${item.subtitle}</p>

      <div class="dr-section">
        <div class="dr-label">Masalah Operasional</div>
        <p class="dr-text">${item.problem}</p>
      </div>

      <div class="dr-section">
        <div class="dr-label">Solusi &amp; Arsitektur</div>
        <ul class="dr-list">${solutionHtml}</ul>
      </div>

      <div class="dr-section">
        <div class="dr-label">Dampak Bisnis</div>
        <div class="dr-impact">${item.impact}</div>
      </div>

      <div class="dr-section">
        <div class="dr-label">Teknologi &amp; Tools</div>
        <div class="exp-stack">${stackHtml}</div>
      </div>

      ${noteHtml}
      ${ctaHtml}
    `;

    drawer.hidden = false;
    backdrop.hidden = false;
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
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }, 230);
  }

  allProjectCards.forEach(card => {
    const key = card.dataset.project;
    card.addEventListener('click', () => openDrawer(key));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDrawer(key);
      }
    });
  });

  drawerClose?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawer();
  });

  let startX = 0;
  drawer?.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  drawer?.addEventListener('touchend', e => {
    if (e.changedTouches[0].clientX - startX > 80) closeDrawer();
  }, { passive: true });
})();
