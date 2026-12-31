(() => {
  'use strict';

  /* ── Theme Toggle (Default: Crisp Paper Body + Matte Charcoal Hero) ── */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('cv-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  }

  document.getElementById('themeToggle')?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('cv-theme', next);
  });

  /* ── Print / Save PDF ── */
  const triggerPrint = () => window.print();
  ['printBtn', 'mobilePrintBtn'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', triggerPrint);
  });

  /* ── Mobile Navigation ── */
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

  /* ── Active Navigation Highlight ── */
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

  /* ── Copy Email Inline ── */
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy');
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        const orig = btn.textContent;
        btn.textContent = 'Tersalin';
        btn.classList.add('is-copied');
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove('is-copied');
        }, 1800);
      } catch {
        window.location.href = `mailto:${val}`;
      }
    });
  });

  /* ── Category Filter (Flagship + Complete Index) ── */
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

  /* ── Complete Verified Case Study Catalog (12 Systems) ── */
  const CATALOG = {
    'pr-tracker': {
      cat: 'Operasional · VPS Production',
      year: '2026',
      title: 'PR–PO Tracker Web & Auto-PR Pipeline',
      sub: 'Pusat kendali PR–PO proyek infrastruktur Telco yang berjalan 24/7 di Ubuntu VPS',
      problem:
        'Pelacakan ratusan hingga ribuan item PR dan PO sebelumnya tersebar di file Excel terpisah dan portal eksternal, menyulitkan pemantauan pending approval secara langsung serta menyita waktu saat menyusun laporan pagu per Site ID.',
      arch: [
        'Dibangun dengan <strong>FastAPI + SQLite + Pandas</strong> dan di-deploy di Ubuntu Linux VPS di belakang <strong>Nginx Reverse Proxy</strong> dan <strong>Systemd auto-restart</strong>.',
        'Memiliki tiga modul utama: <strong>Dashboard Tracker</strong>, <strong>Project Hub</strong> (agregasi pagu multi-vendor & mapping Site ID), dan <strong>Executive Summary</strong>.',
        'Arsitektur <strong>Hybrid Scraping</strong>: menarik data cepat lewat API dengan session cache, otomatis fallback ke Selenium jika sesi kedaluwarsa.',
        'Dilengkapi <strong>Auto-PR Runner V2 (Headless VPS)</strong>, manajemen batch log, <strong>Cron Job terjadwal jam 06:00 &amp; 18:00</strong>, notifikasi WhatsApp otomatis, serta ekspor Excel per Site ID dan per line item.'
      ],
      impact:
        'Menggantikan pengecekan manual yang lambat menjadi dashboard real-time 24 jam yang langsung dipakai tim delivery dan finance.',
      stack: ['Python', 'FastAPI', 'SQLite', 'Pandas', 'OpenPyXL', 'Nginx', 'Systemd', 'Cron', 'Hybrid API + Selenium'],
      links: [],
      note: 'Berjalan di server internal produksi perusahaan — akses publik dibatasi demi kerahasiaan data proyek.'
    },
    'rmh-facility': {
      cat: 'Full-Stack · Next.js 16 & Prisma',
      year: '2026',
      title: 'RMH Facility Hub',
      sub: 'Sistem manajemen kebersihan & operasional gedung bertingkat berbasis Next.js 16 + Supabase',
      problem:
        'Checklist kebersihan dan pemeliharaan gedung sebelumnya bergantung pada form kertas manual sehingga supervisor sulit memverifikasi bukti pengerjaan real-time maupun menindaklanjuti kerusakan fasilitas.',
      arch: [
        'Arsitektur modern menggunakan <strong>Next.js 16 (App Router), React 19, TypeScript 5, dan Tailwind CSS v4</strong> yang di-deploy ke Vercel region Singapore (<code>sin1</code>).',
        'Skema relasional <strong>PostgreSQL (Supabase) + Prisma ORM 6.4</strong> (7 model: User, Area, Task, TaskSchedule, TaskInstance, TaskPhoto, TaskFinding) dengan 3 peran RBAC (Admin, Supervisor, OB).',
        'Alur petugas lapangan: auto-generate tugas harian (10 area riil &amp; 30+ jenis tugas), live camera <em>Before &amp; After</em> dengan kompresi sisi client ke <strong>Supabase Storage</strong>, serta pelaporan temuan insiden (Low/Medium/High).',
        'Autentikasi aman menggunakan HTTP-Only JWT Cookie (<code>jose</code> &amp; <code>bcryptjs</code>) plus fitur rekap harian dan cetak PDF untuk supervisor.'
      ],
      impact:
        'Mendigitalkan 100% operasional kebersihan gedung dengan bukti foto terverifikasi dan mempercepat pelaporan temuan kerusakan fasilitas.',
      stack: ['Next.js 16', 'React 19', 'TypeScript 5', 'Tailwind v4', 'Prisma ORM', 'Supabase PostgreSQL & Storage', 'JWT/Jose', 'Vercel'],
      links: [],
      note: 'Aplikasi operasional internal — arsitektur database dan demo fitur dapat ditunjukkan saat wawancara.'
    },
    'stms': {
      cat: 'Live Production · Vercel & Supabase',
      year: '2026',
      title: 'STMS — Smart Timesheet Management System (v2.2.0)',
      sub: 'Aplikasi manajemen jam kerja bulanan & approval 3 tingkat konsultan proyek Telco',
      problem:
        'Rekap timesheet bulanan konsultan dengan periode cut-off khusus (tanggal 16–15) dan tanda tangan berjenjang sebelumnya berjalan lambat di spreadsheet manual dan rawan selisih kalkulasi jam kerja.',
      arch: [
        'Migrasi backend dari Google Sheets ke <strong>Supabase PostgreSQL</strong> dengan hosting <strong>Vercel Edge CDN</strong> — menurunkan waktu muat dari beberapa detik menjadi <strong>&lt; 0,5 detik</strong>.',
        'Kalkulasi jam kerja presisi otomatis (<code>parseWorkHours</code>), filter periode cut-off fleksibel, serta alur persetujuan 3 tingkat: <strong>PM → Dept Head → Div Head</strong>.',
        'Ekspor laporan resmi berformat Excel melalui <strong>ExcelJS</strong> serta <strong>Dual PDF Engine</strong> (opsi stempel digital approval vs format cetak bersih).'
      ],
      impact:
        'Mempercepat proses verifikasi dan persetujuan timesheet bulanan seluruh tim konsultan proyek dengan standar dokumen resmi.',
      stack: ['SPA JavaScript ES6+', 'Tailwind CSS', 'Supabase PostgreSQL', 'ExcelJS', 'jsPDF', 'Vercel'],
      links: [{ label: 'Buka Aplikasi Live ↗', url: 'https://timesheet-flax-nu.vercel.app/' }],
      note: null
    },
    'erp-rpa': {
      cat: 'Enterprise RPA · ERP & Outlook',
      year: '2026',
      title: 'ERP iDempiere, PRISCA & Outlook RPA Suite',
      sub: 'Kumpulan otomasi transaksi ERP, scraping portal enterprise, dan integrasi email Outlook',
      problem:
        'Tim operasional menghadapi volume pekerjaan repetitif harian: input Sales Order ke ERP iDempiere, penarikan data AR Invoice, download ribuan dokumen eBAST PRIMA & PRISCA, hingga penyusunan puluhan email tagihan di Outlook.',
      arch: [
        '<strong>Auto-Input Sales Order iDempiere:</strong> Skrip Python dengan sesi Chrome persisten untuk mengisi SO Header &amp; Line otomatis dari template Excel tervalidasi.',
        '<strong>AR Invoice Harvester:</strong> Ekstraksi otomatis data AR Invoice ERP ke file Excel siap rekonsiliasi.',
        '<strong>eBAST PRIMA &amp; PRISCA Scrapers:</strong> Menggunakan <strong>Chrome Remote Debugging (port 9222)</strong> dengan <strong>Checkpoint Recovery</strong> agar proses bisa dilanjutkan tanpa ulang dari awal, termasuk auto-rename folder/dokumen BAST.',
        '<strong>Outlook Win32COM Invoice Drafter &amp; MCP Server:</strong> Membuat puluhan draft email resmi lengkap dengan tabel HTML, link SharePoint, 16 CC, log anti-duplikasi, plus <strong>Outlook Classic MCP Server</strong> lokal (read-only) untuk penelusuran kontrak &amp; Business Case.'
      ],
      impact:
        'Memangkas berjam-jam pekerjaan administratif manual harian menjadi eksekusi otomatis yang konsisten dan minim human error.',
      stack: ['Python', 'Selenium WebDriver', 'Chrome CDP 9222', 'Win32COM (Outlook)', 'MCP Server', 'Pandas', 'OpenPyXL'],
      links: [],
      note: 'Dijalankan lokal dan di server internal demi keamanan akses ERP serta mailbox perusahaan.'
    },
    'bast-approval': {
      cat: 'Operasional · Internal VPS',
      year: '2026',
      title: 'Portal Approval BAST & Invoice Mitra',
      sub: 'Digitalisasi alur verifikasi BAST dan pengajuan tagihan mitra dari PR/PO selesai',
      problem:
        'Verifikasi berkas BAST mitra melalui email dan chat membuat status revisi sulit dilacak dan berkas rawan tercecer sebelum masuk tahap pengajuan invoice.',
      arch: [
        'Dibangun dengan <strong>FastAPI, Jinja2, dan SQLite</strong> dengan pemisahan akses antara mitra dan tim verifikasi internal.',
        'Mengatur alur resmi: <strong>PR/PO Done → Site RFS → Submit BAST → Review &amp; Approval → Siap Invoice</strong>.',
        'Menghasilkan <strong>QR Code verifikasi</strong>, rekap Excel (<code>openpyxl</code>), dan dilengkapi test suite <code>pytest</code>.'
      ],
      impact:
        'Memberikan visibilitas penuh status persetujuan BAST tiap mitra dan mempercepat siklus verifikasi sebelum penagihan.',
      stack: ['Python', 'FastAPI', 'Jinja2', 'SQLite', 'QRCode', 'OpenPyXL', 'Pytest'],
      links: [],
      note: 'Aplikasi internal untuk koordinasi verifikasi berkas mitra.'
    },
    'ebast-rerouting': {
      cat: 'Workflow & Rule Engine',
      year: '2026',
      title: 'eBAST Approval Rerouting & Follow-Up Engine v4.0',
      sub: 'Mesin audit otomatis rute approval ribuan dokumen eBAST Telkominfra',
      problem:
        'Ribuan dokumen eBAST sering tertahan karena salah penunjukan PIC reviewer di portal, sementara pengecekan rute satu per satu secara manual tidak efisien.',
      arch: [
        'Dibangun dengan <strong>Python Flask, Pandas, OpenPyXL, dan Google Sheets API</strong> dengan mesin aturan kustom (<code>rules.json</code> &amp; <code>master_data.json</code>).',
        'Mendeteksi otomatis status <em>SALAH_RUTE</em> vs <em>SESUAI_RUTE</em>, mengelompokkan dokumen pending per PIC reviewer, dan menyusun draf follow-up WhatsApp yang menyesuaikan jam kerja.'
      ],
      impact:
        'Mempercepat deteksi hambatan approval di ribuan dokumen eBAST sehingga tindak lanjut ke PIC jauh lebih tepat sasaran.',
      stack: ['Python Flask', 'Pandas', 'OpenPyXL', 'Google Sheets API', 'Custom Rules Engine'],
      links: [],
      note: 'Sistem internal operasional audit approval eBAST.'
    },
    'form-mobil': {
      cat: 'Live Production · Supabase & Canvas',
      year: '2026',
      title: 'Form Pemakaian & Pengembalian Mobil Lapangan',
      sub: 'Aplikasi inspeksi kendaraan operasional 4 sisi dengan tanda tangan digital dan approval',
      problem:
        'Peminjaman mobil operasional lapangan membutuhkan bukti kondisi bodi kendaraan, level BBM, kelengkapan darurat, dan foto SIM yang sah namun sebelumnya dicatat manual di kertas.',
      arch: [
        'Interaksi <strong>HTML5 Canvas API</strong> untuk penandaan kondisi bodi mobil 4 sisi (Depan, Samping, Belakang, Atas) dan tanda tangan digital langsung di layar HP.',
        'Backend <strong>Supabase PostgreSQL</strong> &amp; <strong>Supabase Storage Bucket</strong> untuk upload foto SIM, lengkap dengan Fuel Gauge, notifikasi email, dashboard approval dua tingkat, serta cetak PDF via <code>html2canvas</code> + <code>jsPDF</code>.'
      ],
      impact:
        'Menertibkan kontrol aset kendaraan operasional dengan bukti inspeksi digital cepat (&lt;100ms response) dan rekam jejak approval yang jelas.',
      stack: ['HTML5 Canvas', 'JavaScript ES6+', 'Supabase PostgreSQL', 'Supabase Storage', 'html2canvas', 'jsPDF'],
      links: [{ label: 'Buka Aplikasi Live ↗', url: 'https://tisdelivery.github.io/Form_Pemakaian_Mobil/' }],
      note: null
    },
    'casys': {
      cat: 'Live Production · Zero-Dependency SPA',
      year: '2026',
      title: 'CASYS — Cash Advance & Expense Settlement System',
      sub: 'Sistem kendali dana talangan (Cash Advance) dan settlement struk proyek lapangan',
      problem:
        'Pengelolaan dana talangan proyek lapangan rentan melampaui plafon anggaran dan struk fisik sering hilang sebelum masuk tahap pertanggungjawaban keuangan.',
      arch: [
        'Single-Page Application tanpa ketergantungan framework berat (HTML5, CSS3 Dark/Light, Vanilla JS) agar cepat diakses di jaringan lapangan.',
        'Terhubung ke <strong>Google Apps Script REST API</strong>, database <strong>Google Sheets</strong>, dan arsip bukti struk otomatis ke <strong>Google Drive</strong>.',
        'Dilengkapi RBAC Admin vs Project Manager, validasi plafon budget otomatis (mencegah over-budget), serta visualisasi grafik pengeluaran per kategori.'
      ],
      impact:
        'Mempermudah pelacakan realisasi dana talangan per site dan mengamankan arsip digital seluruh struk operasional proyek.',
      stack: ['HTML5 / CSS3', 'Vanilla JS ES6+', 'Google Apps Script API', 'Google Sheets DB', 'Google Drive Storage'],
      links: [{ label: 'Buka Aplikasi Live ↗', url: 'https://drizkieh.github.io/settlement/' }],
      note: null
    },
    'pharmaflow': {
      cat: 'Live Demo · Pharmacy ERP & Smart POS',
      year: '2026',
      title: 'PharmaFlow — Pharmacy ERP & Smart POS',
      sub: 'Platform sistem informasi manajemen apotek dan rantai pasok berarsitektur Local-First Multi-Tenant',
      problem:
        'Apotek membutuhkan kasir cepat yang tetap berjalan meski koneksi internet tidak stabil, sekaligus kendali ketat pemisahan stok gudang, obat kedaluwarsa, dan hutang distributor (PBF).',
      arch: [
        'Dirancang dengan arsitektur <strong>Local-First Multi-Tenant</strong> (<code>tenant_demo_</code> &amp; multi-client) berbasis <strong>Modular JS ES6+ &amp; LocalStorage</strong> sehingga bisa langsung dicoba via browser tanpa backend.',
        'Memisahkan stok <strong>Gudang Utama vs Etalase POS</strong> dengan modul transfer stok antar depo.',
        'Mendukung kasir penjualan bebas (OTC) dan resep racikan dokter (tuslah &amp; embalase), metode bayar Tunai/QRIS/Debit, serta proteksi <strong>Hard-Stop Expired Guard</strong>.',
        'Alur pengadaan lengkap <em>PR → PO → Goods Receiving (GR)</em> dengan persetujuan APJ, peringatan FEFO/ED &lt; 30 hari, ekspor SheetJS, dan pelacakan faktur hutang PBF.'
      ],
      impact:
        'Menyatukan kasir penjualan cepat dengan kendali stok &amp; pengadaan apotek dalam satu dashboard 360° yang dapat langsung dicoba melalui akun demo di GitHub Pages.',
      stack: ['HTML5', 'Tailwind CSS', 'Modular JS ES6+', 'Multi-Tenant LocalStorage', 'SheetJS', 'GitHub Pages'],
      screenshots: [
        {
          src: 'assets/pharmaflow-dashboard.webp',
          caption: 'Dashboard Eksekutif 360° — Penjualan Kasir, Aset Inventori Multi-Depo, PR/PO Aktif & Peringatan FEFO/ED'
        },
        {
          src: 'assets/pharmaflow-pos.webp',
          caption: 'Kasir Penjualan Pasien (POS) — Mode OTC & Resep Racikan dengan Hard-Stop Expired Guard'
        },
        {
          src: 'assets/pharmaflow-procurement.webp',
          caption: 'Manajemen Pengadaan (Purchase Orders) — Filter Supplier PBF, Status & Ekspor Data'
        }
      ],
      links: [{ label: 'Buka Demo Live (Akun Demo) ↗', url: 'https://drizkieh.github.io/pharmaflow/' }],
      note: 'Pilih tenant "Apotek Utama (Demo)" lalu pilih salah satu akun demo (mis. Apt. Budi Santoso atau Siti Kasir) untuk langsung mencoba seluruh fitur.'
    },
    'assignment-telecom': {
      cat: 'Operasional · Data & Auto-Reporting',
      year: '2026',
      title: 'Monitoring Assignment Mitra & Telecom Auto-PPTX Dashboard',
      sub: 'Rekonsiliasi ribuan site assignment lintas mitra dan generator deck presentasi manajemen',
      problem:
        'Data assignment dari berbagai spreadsheet mitra memiliki struktur beragam sehingga sulit dicocokkan terhadap PR/PO, sementara materi rapat bulanan e-BAST & cashflow selalu dibuat manual.',
      arch: [
        '<strong>Monitoring Assignment Mitra:</strong> Skrip rekonsiliasi <strong>Python + Pandas</strong> dan dashboard web di VPS untuk mencocokkan ribuan site terhadap master PR–PO dan menandai otomatis site tanpa Project ID.',
        '<strong>Telecom Rollout Dashboard:</strong> Aplikasi <strong>Flask + Pandas + NumPy</strong> yang memisahkan layanan <code>ebast_service</code> &amp; <code>cashflow_service</code> serta menghasilkan slide PowerPoint (<code>.pptx</code>) otomatis via <strong>python-pptx</strong>.'
      ],
      impact:
        'Menjaga sinkronisasi angka dashboard dan slide presentasi manajemen serta mempercepat deteksi anomali data assignment lintas mitra.',
      stack: ['Python', 'Flask', 'Pandas', 'NumPy', 'python-pptx', 'OpenPyXL', 'Linux VPS'],
      links: [],
      note: 'Sistem internal operasional & pelaporan manajemen.'
    },
    'ops-utilities': {
      cat: 'Live Tools & Operational Utilities',
      year: '2026',
      title: 'Site Mapping, Generator Nomor Bulk, Draft PR & Dashboard Invoice',
      sub: 'Kumpulan utilitas web penunjang operasional harian tim proyek & penagihan',
      problem:
        'Tugas harian seperti pembagian site ke teknisi, penomoran dokumen BAUT/BAPP/BAST massal, pemecahan item PO/draft PR dari teks acak, serta pemantauan invoice sebelumnya memakan waktu dan rentan duplikasi.',
      arch: [
        '<strong>Site Mapping Tool:</strong> Distribusi site otomatis ke teknisi per regional dengan algoritma <strong>Round Robin</strong>, ekspor Excel (<code>SheetJS</code>), histori Google Sheets, dan PIN gate.',
        '<strong>Generator Nomor Dokumen Bulk:</strong> Menghasilkan hingga 50 nomor Activity ID resmi sekaligus bebas tabrakan nomor urut menggunakan <strong>Google Apps Script LockService</strong> dan format bulan romawi.',
        '<strong>PO Item Splitter v4 &amp; Generator Draft PR v4:</strong> Standalone HTML/JS tools &amp; parser Regex untuk mengekstrak pola Site ID, memetakan vendor, dan memecah draft PR per PDID/site secara instan.',
        '<strong>Dashboard Invoice TIS (v1–v9) &amp; eBAST Dashboard:</strong> Iterasi dashboard pemantauan status invoice dan kelengkapan dokumen BAST.'
      ],
      impact:
        'Menghilangkan pembagian manual, duplikasi nomor dokumen, serta mempercepat persiapan draft PR dan pemantauan invoice lapangan.',
      stack: ['JavaScript', 'SheetJS', 'Google Apps Script LockService', 'Regex', 'Flask', 'GitHub Pages'],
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
      problem:
        'Kebutuhan pengiriman notifikasi rekap langsung ke WhatsApp PIC, penarikan data audit mesin absensi biometrik jaringan lokal, rendering video animasi 3D terprogram, serta proyek web interaktif 3D.',
      arch: [
        '<strong>OpenWA Bot:</strong> Integrasi <code>@open-wa/wa-automate</code> (Node.js) dengan QR session persistence dan perintah rekap/auto-dispatch pesan status PIC.',
        '<strong>ZKTeco Fingerprint CLI Tool:</strong> Skrip Python berbasis <code>pyzk</code> untuk membaca metadata perangkat, daftar user, dan menarik 23.000+ log absensi ke CSV/JSON secara read-only untuk audit.',
        '<strong>Remotion 3D Video Pipeline:</strong> Menggunakan <strong>Remotion 4, React Three Fiber, Three.js, dan Tailwind v4</strong> untuk memproduksi video animasi 3D secara terprogram.',
        '<strong>Kage 3D Experience:</strong> Website interaktif berbasis <strong>Three.js &amp; WebGL Shaders</strong>, scroll-scene 3D, personalisasi tamu, dan sinkronisasi dua arah RSVP ke Google Sheets.'
      ],
      impact:
        'Menunjukkan fleksibilitas teknis lintas domain — mulai dari integrasi perangkat LAN, messaging bot, video 3D berbasis kode, hingga rendering WebGL.',
      stack: ['Node.js (@open-wa)', 'Python (pyzk)', 'Remotion 4 + R3F', 'Three.js WebGL', 'Google Apps Script'],
      links: [{ label: 'Buka Kage 3D Live ↗', url: 'https://devrytitin-story.github.io/wedding/' }],
      note: null
    },
    'central-hub': {
      cat: 'Data Hub · FastAPI & SQLite',
      year: '2026',
      title: 'ISM Central Knowledge & Relational Hub',
      sub: 'Pipeline konsolidasi Excel PO, 40.900+ BOQ, eBAST & Invoice menjadi SQLite & AI Search Index',
      problem:
        'Data proyek tersebar di puluhan file Excel berukuran besar (BOQ Gabungan, PO List, eBAST Out Going, No BAST) sehingga pencarian relasi antar PO, ACT ID, dan nilai invoice membutuhkan waktu lama.',
      arch: [
        'Skrip sinkronisasi <code>sync.py</code> &amp; <code>build_central_db.py</code> mengolah sumber Excel menjadi database relasional SQLite (<code>central_ism.db</code> &amp; <code>master_tis.db</code> dengan 40.900+ baris BOQ).',
        'Otomatis menghasilkan 390+ catatan terstruktur ke <strong>Obsidian Markdown Vault</strong> (<code>00_PO</code>, <code>00_ACT</code>, <code>00_Invoices</code>) sekaligus <code>ai_search_index.json</code> agar AI CLI dapat melakukan pencarian instan.',
        'Dilengkapi antarmuka web REST API berbasis <strong>FastAPI</strong> (<code>central_hub_web</code>) untuk menelusuri KPI dan relasi silang dokumen.'
      ],
      impact:
        'Mengubah tumpukan spreadsheet terpisah menjadi satu knowledge graph terindeks yang bisa dicari dalam milidetik oleh tim maupun AI CLI.',
      stack: ['Python', 'FastAPI', 'SQLite', 'Pandas', 'JSON Search Index', 'Obsidian Markdown Generator'],
      links: [],
      note: 'Berjalan secara lokal sebagai pusat pengetahuan operasional proyek.'
    },
    'material-supplier': {
      cat: 'Operasional · Node.js & Apps Script',
      year: '2026',
      title: 'Request Material Approval & Dashboard Barang Masuk Supplier',
      sub: 'Sistem pengajuan material berjenjang (VPS) & agregasi logistik barang masuk supplier',
      problem:
        'Pengajuan material lapangan butuh validasi 16 field dan approval dua tingkat, sementara data barang masuk supplier di spreadsheet penuh dengan sel tergabung (merged cells) yang sulit direkap.',
      arch: [
        '<strong>Request Material Approval:</strong> Aplikasi <strong>Node.js 22 zero-dependency + SQLite</strong> di VPS Linux dengan 16 field tervalidasi, autentikasi approver berjenjang, QR Code, notifikasi Apps Script Mailer, dan ekspor Excel.',
        '<strong>Dashboard Barang Masuk Supplier:</strong> Web App <strong>Google Apps Script</strong> read-only yang meratakan struktur <em>merged cells</em> spreadsheet secara otomatis dan menampilkan agregasi tab bulanan maupun akumulatif.'
      ],
      impact:
        'Menertibkan alur persetujuan permintaan material di VPS dan membuat laporan barang masuk supplier langsung terbaca rapi tanpa merapikan Excel manual.',
      stack: ['Node.js 22', 'SQLite', 'QRCode', 'Google Apps Script', 'HTML/CSS/JS'],
      links: [],
      note: 'Digunakan untuk kontrol permintaan material dan monitoring logistik supplier.'
    },
    'mobile-digital-store': {
      cat: 'Mobile Android APK & SaaS Web',
      year: '2026',
      title: 'OCR Notes Android APK (Flutter) & Digital Creator Store',
      sub: 'Aplikasi Android pemindai teks AI/OCR (APK v1.2.0) & prototipe platform toko produk digital',
      problem:
        'Kebutuhan memindai catatan/dokumen fisik langsung dari kamera HP menjadi teks terstruktur offline, serta eksplorasi arsitektur platform toko produk digital + bio-link kreator.',
      arch: [
        '<strong>OCR Notes (Android APK v1.1.0 &amp; v1.2.0):</strong> Dibangun dengan <strong>Flutter &amp; Dart</strong>, menggunakan <strong>Google ML Kit Text Recognition</strong>, pra-pemrosesan gambar, pembersih teks, database lokal <strong>Hive</strong>, dan integrasi <strong>Gemini API</strong>.',
        '<strong>Digital Store &amp; Affiliate Store (digital-store12):</strong> Prototipe platform bio-link &amp; digital storefront berbasis <strong>Next.js 16, React 19, TypeScript 5, Tailwind v4, shadcn/base-ui, dan Supabase SSR</strong> lengkap dengan PRD produk.'
      ],
      impact:
        'Memperluas kapabilitas pengembangan dari web &amp; otomasi data hingga build aplikasi mobile Android (.apk) dan arsitektur SaaS modern.',
      stack: ['Flutter', 'Dart', 'Google ML Kit OCR', 'Hive', 'Gemini API', 'Next.js 16', 'Supabase SSR'],
      links: [],
      note: 'Aplikasi Android sudah ter-build menjadi APK siap pasang dan Digital Store dilengkapi PRD lengkap.'
    },
    'dev-quant-tools': {
      cat: 'Developer Tools, LAN & Quant',
      year: '2026',
      title: 'PyLauncher Web GUI, Fast File Server, Serah Terima & BTC Backtester',
      sub: 'Kumpulan tools utilitas lokal, file transfer LAN, ledger kamera, dan riset backtesting kuantitatif',
      problem:
        'Menjalankan banyak skrip Python lewat terminal berulang kali menyulitkan pemantauan log, transfer file besar antar PC/HP lewat cloud sering lambat, dan strategi trading perlu diuji historis tanpa risiko modal.',
      arch: [
        '<strong>PyLauncher:</strong> Antarmuka web <strong>Flask + HTML/JS</strong> untuk menjalankan, menghentikan, mengedit config JSON, dan memantau live log skrip Python langsung dari browser.',
        '<strong>Fast File Server:</strong> Server transfer file LAN/Wi-Fi pure <strong>Node.js HTTP stream</strong> dengan auto-deteksi IPv4 lokal &amp; sanitasi nama file.',
        '<strong>Tracking Serah Terima Dokumen:</strong> SPA HTML5 + Tailwind dengan input barcode/ID dokumen dan tangkapan foto bukti lewat <strong>Web Camera API</strong>.',
        '<strong>BTC Quantitative Backtester:</strong> Skrip Python (<code>ccxt</code>, <code>pandas</code>, <code>numpy</code>, <code>matplotlib</code>) untuk menguji strategi SMA Crossover + RSI Filter pada data OHLCV 365 hari dengan output kurva ekuitas &amp; CSV transaksi.'
      ],
      impact:
        'Mempercepat workflow eksekusi skrip harian, berbagi file besar lintas perangkat kantor/rumah tanpa kuota cloud, dan validasi strategi berbasis data historis.',
      stack: ['Python Flask', 'Node.js Stream', 'Web Camera API', 'ccxt', 'Pandas', 'Matplotlib'],
      links: [],
      note: 'Koleksi utilitas internal dan eksplorasi teknik di workspace lokal.'
    }
  };

  /* ── Slide-Over Drawer Logic ── */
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

    const archHtml = item.arch.map(a => `<li>${a}</li>`).join('');
    const stackHtml = item.stack.map(s => `<span>${s}</span>`).join('');
    const shots = Array.isArray(item.screenshots) ? item.screenshots : [];
    const galleryHtml = shots.length
      ? `
      <div class="dr-block">
        <div class="dr-k">Galeri Tampilan Aplikasi (${shots.length} Layar)</div>
        <div class="dr-gallery">
          <div class="dr-gallery-stage">
            <img id="drStageImg" src="${shots[0].src}" alt="${shots[0].caption}">
            <div class="dr-gallery-cap" id="drStageCap">${shots[0].caption}</div>
          </div>
          <div class="dr-gallery-strip">
            ${shots
              .map(
                (sh, idx) =>
                  `<button type="button" class="dr-thumb-btn${idx === 0 ? ' is-active' : ''}" data-shot-idx="${idx}" aria-label="Lihat gambar ${idx + 1}: ${sh.caption}"><img src="${sh.src}" alt="${sh.caption}"></button>`
              )
              .join('')}
          </div>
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
      <p class="dr-sub">${item.sub}</p>

      ${galleryHtml}

      <div class="dr-block">
        <div class="dr-k">Latar Belakang Masalah</div>
        <p class="dr-p">${item.problem}</p>
      </div>

      <div class="dr-block">
        <div class="dr-k">Arsitektur &amp; Implementasi</div>
        <ul class="clean-list">${archHtml}</ul>
      </div>

      <div class="dr-block">
        <div class="dr-k">Dampak Operasional</div>
        <div class="dr-impact">${item.impact}</div>
      </div>

      <div class="dr-block">
        <div class="dr-k">Teknologi yang Dipakai</div>
        <div class="inline-specs">${stackHtml}</div>
      </div>

      ${noteHtml}
      ${linksHtml}
    `;

    drawer.hidden = false;
    backdrop.hidden = false;
    if (shots.length) {
      const stageImg = document.getElementById('drStageImg');
      const stageCap = document.getElementById('drStageCap');
      const thumbBtns = Array.from(drawerBody.querySelectorAll('.dr-thumb-btn'));
      thumbBtns.forEach(tb => {
        tb.addEventListener('click', () => {
          const i = Number(tb.dataset.shotIdx);
          const s = shots[i];
          if (!s || !stageImg || !stageCap) return;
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
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

  let sx = 0;
  drawer?.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  drawer?.addEventListener('touchend', e => {
    if (e.changedTouches[0].clientX - sx > 80) closeDrawer();
  }, { passive: true });
})();
