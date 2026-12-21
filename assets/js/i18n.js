(() => {
  "use strict";

  // English stays in the HTML so the pages remain readable without JavaScript.
  const id = {
    "View the Moladin Agen inspection feature": "Lihat fitur inspeksi di Moladin Agen",
    "Moladin Agen vehicle inspection showing the estimated sale price and inspection status":
      "Layar inspeksi kendaraan Moladin Agen dengan estimasi harga jual dan status inspeksi",
    "Watch the Sushi Tei demo · 12 seconds": "Lihat demo Sushi Tei · 12 detik",
    "I added support for file selection so other Android TV apps can open documents with Amaze.":
      "Saya menambahkan dukungan pemilihan berkas agar aplikasi lain di Android TV bisa membuka dokumen melalui Amaze.",
    "Pull request #4707": "Pull request #4707",
    "Read the test notes": "Baca catatan pengujian",
    "Copy email": "Salin email",
    "Copied": "Tersalin",
    "Select and copy the address": "Pilih dan salin alamat email",
    "From my blog, Pilkupil": "Dari blog saya, Pilkupil",
    "Why other apps couldn't find Amaze on Android TV, and how I tested the fix on two devices.":
      "Mengapa aplikasi lain gagal menemukan Amaze di Android TV dan bagaimana saya menguji perbaikannya pada dua perangkat.",
    "Watch demo": "Lihat demo",
    "Sushi Tei screen walkthrough": "Demo tampilan aplikasi Sushi Tei",
    "12 seconds showing the reservation, order menu, and bill payment screens.":
      "Dalam 12 detik, lihat tampilan reservasi, menu pemesanan, dan pembayaran tagihan.",
    "Android & Desktop": "Android & Desktop",
    FINANCE: "KEUANGAN",
    AUTOMOTIVE: "OTOMOTIF",
    FOOD: "KULINER",
    BUSINESS: "BISNIS",
    "FOOD & RETAIL": "KULINER & RITEL",
    "NETWORK MONITORING": "PEMANTAUAN JARINGAN",
    "DOWNLOAD LIBRARY": "LIBRARY UNDUHAN",
    "PLAYBACK TRACKING": "PELACAKAN PEMUTARAN",
    "Back to top": "Kembali ke atas",
    "Skip to content": "Lewati ke konten",
    About: "Tentang",
    Experience: "Pengalaman",
    Expertise: "Keahlian",
    Projects: "Proyek",
    Contact: "Kontak",
    Home: "Beranda",
    "Android Developer for mobile and TV.":
      "Pengembang Android untuk ponsel dan TV.",
    "I also build shared libraries for Android and desktop, APIs for connected devices, and web dashboards.":
      "Saya juga membuat library untuk Android dan desktop, API untuk perangkat terhubung, serta dashboard web.",
    "View my CV": "Lihat CV saya",
    "Download PDF": "Unduh PDF",
    "Android products, developer tools, and the work behind them.":
      "Produk Android, alat pengembang, dan pekerjaan di baliknya.",
    "Developer tools": "Alat pengembang",
    "NETWORK MONITORING · ANDROID": "PEMANTAUAN JARINGAN · ANDROID",
    "DOWNLOAD LIBRARY · MULTIPLATFORM": "LIBRARY UNDUHAN · LINTAS PLATFORM",
    "PLAYBACK TRACKING · MULTIPLATFORM": "PELACAKAN PEMUTARAN · LINTAS PLATFORM",
    "A dashboard to check internet availability, connection speed, and recent results on Android.":
      "Dashboard Android untuk memantau akses internet, kecepatan koneksi, dan hasil pemeriksaan terbaru.",
    "Checks Wi-Fi, Ethernet, and cellular routes independently":
      "Memeriksa Wi-Fi, Ethernet, dan seluler secara terpisah",
    "A Kotlin Multiplatform download manager for Android and desktop applications.":
      "Pengelola unduhan berbasis Kotlin Multiplatform untuk aplikasi Android dan desktop.",
    "Resumes interrupted downloads and stores download state locally":
      "Melanjutkan unduhan yang terputus dan menyimpan statusnya secara lokal",
    "A library for recording when content starts and stops playing on Android and desktop JVM.":
      "Library yang mencatat kapan konten mulai dan berhenti diputar di Android dan desktop JVM.",
    "Queues events locally and delivers batches to cloud or local services":
      "Mengantrekan data pemutaran secara lokal dan mengirimnya ke layanan cloud atau lokal",
    "View on GitHub": "Lihat di GitHub",
    "NetCheck Android app icon": "Ikon aplikasi NetCheck Android",
    "ApexFetch Android demo showing the download queue":
      "Demo ApexFetch Android yang menampilkan antrean unduhan",
    "Proof of Play Android sample showing recorded playback events":
      "Demo Proof of Play di Android yang menampilkan catatan pemutaran",
    "Built the policy PDF viewer and contributed to the withdrawal flow":
      "Membuat fitur baca polis PDF dan ikut mengembangkan alur penarikan dana",
    "Built listing, inspection, and test-drive features with unit tests":
      "Membuat fitur daftar kendaraan, inspeksi, dan uji kendara beserta unit test",
    "Built barcode bill scanning, ordering, and loyalty features":
      "Membuat pemindaian barcode tagihan, pemesanan, dan fitur loyalitas",
    "Read case study": "Baca studi kasus",
    "My work spans consumer apps, business tools, and connected displays.":
      "Saya mengembangkan aplikasi konsumen, perangkat lunak bisnis, dan sistem layar terhubung.",
    "I work with product and backend teams to define features and API contracts, and I test on the devices people actually use. I also build open source tools for Android and desktop.":
      "Saya bekerja sama dengan tim produk dan backend untuk merancang fitur dan kontrak API, serta menguji aplikasi pada perangkat yang digunakan pengguna. Saya juga mengembangkan alat sumber terbuka untuk Android dan desktop.",
    "View work history": "Lihat riwayat kerja",
    "Back to portfolio": "Kembali ke portofolio",
    "Print CV": "Cetak CV",
    "Android developer with over six years of experience building Kotlin and Java apps. I work across architecture, interface development, testing, and production releases.":
      "Android Developer dengan lebih dari enam tahun pengalaman mengembangkan aplikasi Kotlin dan Java. Saya menangani arsitektur, pengembangan antarmuka, pengujian, dan rilis produksi.",
    "Technical skills": "Keahlian teknis",
    "Technical writing": "Publikasi teknis",
    "Owner and technical writer covering Android, Kotlin, and Kotlin Multiplatform.":
      "Pemilik situs dan penulis artikel teknis tentang Android, Kotlin, dan Kotlin Multiplatform.",
    "Architecture & data": "Arsitektur & data",
    "Multiplatform & web": "Lintas platform & web",
    "Policy documents and withdrawals": "Dokumen polis dan penarikan dana",
    "Marketplace and vehicle inspections": "Marketplace dan inspeksi kendaraan",
    "Barcode billing and loyalty": "Pembayaran dengan barcode dan loyalitas",
    "Read Muhamad Syafii's CV with Android experience, education, technical skills, and selected projects.":
      "Baca CV Muhamad Syafii yang memuat pengalaman Android, pendidikan, keahlian teknis, dan proyek pilihan.",
    "ANDROID DEVELOPER · JAKARTA, INDONESIA":
      "ANDROID DEVELOPER · JAKARTA, INDONESIA",
    "Android Developer for mobile, TV, and connected products.":
      "Android Developer untuk aplikasi mobile, TV, dan perangkat terhubung.",
    "Over six years building Android apps with Kotlin and Java, from architecture and UI through testing and production release.":
      "Lebih dari enam tahun mengembangkan aplikasi Android dengan Kotlin dan Java, dari arsitektur dan antarmuka hingga pengujian dan rilis produksi.",
    "Download CV": "Unduh CV",
    "Download my CV": "Unduh CV saya",
    "View projects": "Lihat proyek",
    "SELECTED WORK": "PROYEK PILIHAN",
    "03 PROJECTS": "03 PROYEK",
    "Android products across different industries.":
      "Produk Android di berbagai industri.",
    "In-app PDF & withdrawal flows": "PDF dalam aplikasi & alur penarikan",
    "Marketplace, inspections & unit tests":
      "Marketplace, inspeksi & unit test",
    "Barcode billing & loyalty flows": "Pembayaran barcode & loyalitas",
    "Explore all projects": "Jelajahi semua proyek",
    "Scroll to explore": "Gulir untuk menjelajah",
    "01 / ABOUT": "01 / TENTANG",
    "me.": "saya.",
    "I'm an Android developer with over six years of experience working with Java, Kotlin, and application architecture.":
      "Saya Android Developer dengan pengalaman lebih dari enam tahun menggunakan Java, Kotlin, dan merancang arsitektur aplikasi.",
    "My work spans consumer apps, business tools, and Android TV devices. I care about maintainable code, thoughtful interfaces, and testing on the hardware people actually use.":
      "Saya mengerjakan aplikasi konsumen, perangkat bisnis, dan Android TV. Saya memperhatikan kode yang mudah dirawat, antarmuka yang nyaman, dan pengujian pada perangkat yang benar-benar digunakan.",
    "Based in": "Domisili",
    Education: "Pendidikan",
    "Master of Computer Science": "Magister Ilmu Komputer",
    "Bachelor of Informatics Engineering": "Sarjana Teknik Informatika",
    "02 / JOURNEY": "02 / PERJALANAN",
    "Experience & education": "Pengalaman & pendidikan",
    "A brief look at the work and learning behind the projects.":
      "Pengalaman kerja dan pendidikan di balik proyek-proyek ini.",
    "AUG 2023 — PRESENT": "AGU 2023 — SEKARANG",
    "MAR — JUL 2023": "MAR — JUL 2023",
    "APR 2022 — FEB 2023": "APR 2022 — FEB 2023",
    "SEP 2021 — APR 2022": "SEP 2021 — APR 2022",
    "SEP 2019 — SEP 2021": "SEP 2019 — SEP 2021",
    "Led Android apps from architecture through production release using Kotlin, Java, MVVM, and Clean Architecture.":
      "Memimpin pengembangan aplikasi Android dari arsitektur hingga rilis produksi dengan Kotlin, Java, MVVM, dan Clean Architecture.",
    "Introduced Jetpack Compose and built a private app distribution and update flow.":
      "Menerapkan Jetpack Compose serta membangun alur distribusi dan pembaruan aplikasi privat.",
    "Owned reviews, release workflows, crash analysis, API contracts, and Android documentation.":
      "Menangani code review, proses rilis, analisis crash, kontrak API, dan dokumentasi Android.",
    "Built AHP and PDF report features, and addressed penetration test findings.":
      "Mengembangkan fitur AHP dan laporan PDF serta menindaklanjuti temuan uji penetrasi.",
    "Developed marketplace, test drive, inspection, rating, and maintenance budget features.":
      "Mengembangkan fitur marketplace, test drive, inspeksi, penilaian, dan anggaran perawatan.",
    "Built MVP and MVVM starter projects, OpenStreetMap mapping, and ML Kit scanning foundations.":
      "Membangun fondasi proyek MVP dan MVVM, peta OpenStreetMap, serta pemindaian ML Kit.",
    "Developed Android features and improved application quality across client projects.":
      "Mengembangkan fitur Android dan meningkatkan kualitas aplikasi pada berbagai proyek klien.",
    "Full work history on LinkedIn": "Riwayat kerja lengkap di LinkedIn",
    "03 / TOOLKIT": "03 / KEAHLIAN",
    "What I work with": "Keahlian teknis saya",
    "Core Android skills": "Keahlian utama Android",
    "Schedule and display screens built with Jetpack Compose.":
      "Tampilan jadwal konten dan daftar layar dibuat dengan Jetpack Compose.",
    "Shared scheduling logic on Android and desktop with Kotlin Multiplatform.":
      "Logika penjadwalan dipakai bersama di Android dan desktop dengan Kotlin Multiplatform.",
    "Languages & tech toolbox": "Bahasa dan alat kerja",
    "Languages & web": "Bahasa dan web",
    "Additional languages": "Bahasa pemrograman lainnya",
    "Development and design tools": "Alat pengembangan dan desain",
    "SDK publishing": "Publikasi SDK",
    "Web markup and styling": "Struktur dan tampilan web",
    "Learning projects": "Proyek belajar",
    "Android apps & TV": "Aplikasi Android & TV",
    "I build mobile and Android TV experiences, from interface and device features to release.":
      "Saya mengembangkan aplikasi mobile dan Android TV, dari antarmuka dan fitur perangkat hingga rilis.",
    "Multiplatform libraries": "Library lintas platform",
    "I create reusable Android and desktop JVM libraries with local persistence and reliable background delivery.":
      "Saya membuat library untuk Android dan desktop JVM dengan penyimpanan lokal dan pengiriman data latar belakang yang andal.",
    "Backends & connected devices": "Backend & perangkat terhubung",
    "I connect devices and dashboards through Rust APIs, MQTT messaging, and SQL data storage.":
      "Saya menghubungkan perangkat dan dashboard melalui API Rust, pesan MQTT, dan penyimpanan data SQL.",
    "Web dashboards": "Dashboard web",
    "I build React interfaces for configuration, device status, and operational workflows.":
      "Saya membangun antarmuka React untuk konfigurasi, status perangkat, dan alur operasional.",
    "Open source projects": "Proyek sumber terbuka",
    "View all on GitHub": "Lihat semua di GitHub",
    "An Android file manager with a Material Design interface.":
      "Aplikasi pengelola berkas Android dengan antarmuka Material Design.",
    "Kotlin · Contribution": "Kotlin · Kontribusi",
    "A download manager for Android and desktop with automatic resume and local storage.":
      "Pengelola unduhan untuk Android dan desktop dengan fitur lanjut otomatis dan penyimpanan status lokal.",
    "A Kotlin library for downloading media in Android apps.":
      "Library Kotlin untuk mengunduh media di aplikasi Android.",
    "A sample app that connects Kotlin on Android to Rust code through JNI.":
      "Aplikasi contoh yang menghubungkan Kotlin di Android dengan kode Rust melalui JNI.",
    "A personal menu in the GNOME top bar with system status, app shortcuts, and session controls.":
      "Menu pribadi di panel atas GNOME yang menampilkan status sistem, pintasan aplikasi, dan kontrol sesi.",
    "Records playback events on Android and desktop JVM and delivers them to cloud or local services.":
      "Mencatat aktivitas pemutaran di Android dan desktop JVM, lalu mengirim datanya ke layanan cloud atau lokal.",
    "04 / SELECTED WORK": "04 / PROYEK PILIHAN",
    "Selected projects": "Proyek pilihan",
    "A closer look at the Android products and features I've worked on.":
      "Lihat lebih dekat produk dan fitur Android yang saya kerjakan.",
    "All work": "Semua proyek",
    Finance: "Keuangan",
    Automotive: "Otomotif",
    "Food & retail": "Kuliner & ritel",
    Signage: "Signage",
    "FINANCE · ANDROID": "KEUANGAN · ANDROID",
    "AUTOMOTIVE · ANDROID": "OTOMOTIF · ANDROID",
    "FOOD · ANDROID": "KULINER · ANDROID",
    "BUSINESS · ANDROID": "BISNIS · ANDROID",
    "FOOD & RETAIL · ANDROID": "KULINER & RITEL · ANDROID",
    "SIGNAGE · ANDROID": "SIGNAGE · ANDROID",
    "SIGNAGE · MULTIPLATFORM": "SIGNAGE · LINTAS PLATFORM",
    "An Android app for viewing connected displays and their content schedules.":
      "Aplikasi Android untuk melihat perangkat layar yang terhubung dan jadwal kontennya.",
    "Built Jetpack Compose screens that show display lists and schedules from an API":
      "Membuat tampilan Jetpack Compose untuk daftar layar dan jadwal konten dari API",
    "A digital signage media player targeting Android, Windows, and Linux.":
      "Pemutar konten digital signage yang menargetkan Android, Windows, dan Linux.",
    "Shares the Compose interface and scheduling logic across Android and desktop":
      "Berbagi antarmuka Compose dan logika penjadwalan di Android dan desktop",
    "View DisplayHub Android project": "Lihat proyek DisplayHub Android",
    "View DSS Player project": "Lihat proyek DSS Player",
    "DisplayHub logo": "Logo DisplayHub",
    "DSS Player logo": "Logo DSS Player",
    "What I worked on": "Kontribusi saya",
    "Technologies": "Teknologi",
    "Focus": "Fokus",
    "Display lists and content schedules": "Daftar layar dan jadwal konten",
    "Scheduled playback and playback reporting": "Pemutaran terjadwal dan pelaporan pemutaran",
    "Operators can select a registered display and inspect its layout, scheduled events, and media from one screen.":
      "Operator dapat memilih layar yang terdaftar dan melihat tata letak, acara terjadwal, serta media dari satu tampilan.",
    "Display list": "Daftar layar",
    "Integrated a paginated device list and removed duplicate entries before showing them in the app.":
      "Mengintegrasikan daftar perangkat yang dimuat per halaman dan menghapus entri ganda sebelum menampilkannya.",
    "Content schedules": "Jadwal konten",
    "Mapped schedule responses into layouts, events, and media for the selected display.":
      "Mengolah respons jadwal menjadi tata letak, acara, dan media untuk layar yang dipilih.",
    "Compose interface": "Antarmuka Compose",
    "Built the display selector and schedule views with Jetpack Compose and ViewModel state.":
      "Membuat pemilih layar dan tampilan jadwal dengan Jetpack Compose serta pengelolaan status melalui ViewModel.",
    "Loading and recovery": "Pemuatan dan pemulihan",
    "Added loading, empty, and error states for the display list and schedule so operators know when to retry.":
      "Menambahkan tampilan saat data sedang dimuat, kosong, atau gagal agar operator tahu kapan perlu mencoba lagi.",
    "The player selects content based on its schedule, renders it on the target device, and records when playback starts and ends.":
      "Pemutar memilih konten sesuai jadwal, menampilkannya pada perangkat tujuan, serta mencatat waktu mulai dan selesai pemutaran.",
    "Shared application code": "Kode bersama lintas platform",
    "Used Compose Multiplatform for the interface and Kotlin Multiplatform for shared scheduling and player state.":
      "Menggunakan Compose Multiplatform untuk antarmuka dan Kotlin Multiplatform untuk penjadwalan serta status pemutar bersama.",
    "Schedule selection": "Pemilihan jadwal",
    "Evaluates available schedules against the current time to choose what the player should show.":
      "Mencocokkan jadwal yang tersedia dengan waktu saat ini untuk menentukan konten yang akan ditampilkan.",
    "Playback engines": "Mesin pemutaran",
    "Uses Media3 on Android and VLCJ on desktop through a common video engine interface.":
      "Menggunakan Media3 di Android dan VLCJ di desktop melalui antarmuka mesin video yang sama.",
    "Integrated playback start and end events with the Proof of Play library for local queuing and delivery.":
      "Mengintegrasikan catatan mulai dan selesai pemutaran dengan library Proof of Play untuk antrean lokal dan pengiriman data.",
    "Policy information and self-service features for customers.":
      "Informasi polis dan layanan mandiri bagi pelanggan.",
    "Built in-app PDF and withdrawal flows":
      "Membangun alur PDF dalam aplikasi dan penarikan dana",
    "View project": "Lihat proyek",
    "Agent tools for car listings, test drives, and inspections.":
      "Alat kerja agen untuk daftar mobil, test drive, dan inspeksi.",
    "Built marketplace flows and unit tests":
      "Membangun alur marketplace dan unit test",
    "A mobile dining, ordering, and loyalty experience.":
      "Aplikasi untuk pengalaman makan, pemesanan, dan loyalitas.",
    "Built barcode billing and loyalty flows":
      "Membangun pembayaran barcode dan alur loyalitas",
    "Laundry outlet monitoring, daily reports, and transaction receipts.":
      "Pemantauan gerai laundry, laporan harian, dan bukti transaksi.",
    "Electronic insurance proposals and reporting.":
      "Proposal asuransi elektronik dan pelaporan.",
    "Built AHP and iTextPDF report generation":
      "Membangun AHP dan pembuatan laporan dengan iTextPDF",
    "Maintenance and security for an insurance app.":
      "Pemeliharaan dan keamanan aplikasi asuransi.",
    "Maintained MVP/MVVM and added SSL pinning":
      "Merawat arsitektur MVP/MVVM dan menambahkan SSL pinning",
    "Android app for monitoring business operations.":
      "Aplikasi Android untuk memantau operasional bisnis.",
    "Operational monitoring · Android": "Pemantauan operasional · Android",
    "A digital signage product for connected displays.":
      "Produk digital signage untuk layar yang terhubung.",
    "Visit product": "Kunjungi produk",
    "Explore more projects": "Lihat proyek lainnya",
    "Explore {count} more projects": "Lihat {count} proyek lainnya",
    "Show fewer projects": "Tampilkan lebih sedikit",
    "05 / CONTACT": "05 / KONTAK",
    "Let's": "Mari",
    "connect.": "terhubung.",
    "Interested in working together or discussing an Android role? I'd be glad to hear from you.":
      "Ingin bekerja sama atau berdiskusi tentang posisi Android Developer? Silakan hubungi saya.",
    "Send an email": "Kirim email",
    "Android development with care and curiosity.":
      "Pengembangan Android dengan perhatian dan rasa ingin tahu.",
    Company: "Perusahaan",
    Role: "Peran",
    Period: "Periode",
    "PROJECT CASE STUDY": "STUDI KASUS PROYEK",
    "PRODUCT OVERVIEW": "GAMBARAN PRODUK",
    "Product overview": "Gambaran produk",
    "From need to delivery": "Dari kebutuhan ke implementasi",
    "Product context and scope": "Konteks dan cakupan produk",
    Context: "Konteks",
    "Technical challenge": "Tantangan teknis",
    "Technical work": "Pekerjaan teknis",
    "Documented product scope": "Cakupan produk yang terdokumentasi",
    "Project information": "Informasi proyek",
    Platform: "Platform",
    Category: "Kategori",
    "A CLOSER LOOK": "LIHAT LEBIH DEKAT",
    "Project visuals": "Visual proyek",
    "Swipe to browse project visuals": "Geser untuk melihat visual proyek",
    "Keep exploring": "Jelajahi lagi",
    "More selected projects": "Proyek pilihan lainnya",
    "All projects": "Semua proyek",
    "View on Play Store": "Lihat di Play Store",
    "Switch to light mode": "Beralih ke mode terang",
    "Switch to dark mode": "Beralih ke mode gelap",
    "Light mode": "Mode terang",
    "Dark mode": "Mode gelap",
    "Open navigation": "Buka navigasi",
    "Close navigation": "Tutup navigasi",
    "Policy information and self-service features for Sequis customers.":
      "Informasi polis dan layanan mandiri untuk pelanggan Sequis.",
    "Policy documents and self-service transactions in an Android insurance app.":
      "Dokumen polis dan transaksi mandiri dalam aplikasi asuransi Android.",
    "Customers needed access to policy PDFs and withdrawal actions from their phones.":
      "Pelanggan memerlukan akses ke PDF polis dan layanan penarikan melalui ponsel.",
    "Bring document viewing and a transaction flow into the existing Android experience.":
      "Mengintegrasikan penampil dokumen dan alur transaksi ke dalam aplikasi Android yang sudah ada.",
    "Developed in-app PDF viewing and worked on the withdrawal feature.":
      "Mengembangkan penampil PDF dalam aplikasi dan mengerjakan fitur penarikan.",
    "Marketplace and field tools for automotive agents.":
      "Marketplace dan alat kerja lapangan untuk agen otomotif.",
    "Field tools for automotive agents working across listings, inspections, and test drives.":
      "Alat kerja agen otomotif untuk daftar kendaraan, inspeksi, dan test drive.",
    "Agents needed Android flows for marketplace work, inspections, test drives, ratings, and budgets.":
      "Agen memerlukan alur Android untuk marketplace, inspeksi, test drive, penilaian, dan anggaran.",
    "Keep several related agent workflows working together in the same application.":
      "Menyatukan beberapa alur kerja agen yang saling terkait dalam satu aplikasi.",
    "Built listing, inspection, test drive, rating, and budget features; added unit tests for delivered features.":
      "Mengembangkan fitur daftar kendaraan, inspeksi, test drive, penilaian, dan anggaran; menambahkan unit test untuk fitur yang dikerjakan.",
    "A mobile experience for dining, ordering, and customer loyalty.":
      "Pengalaman mobile untuk makan, pemesanan, dan loyalitas pelanggan.",
    "Customer journeys for dining, ordering, payment, and loyalty in one Android app.":
      "Alur makan, pemesanan, pembayaran, dan loyalitas dalam satu aplikasi Android.",
    "Customers moved between dine-in, takeaway, reservations, bill payment, and loyalty features.":
      "Pelanggan menggunakan fitur makan di tempat, bawa pulang, reservasi, pembayaran, dan loyalitas.",
    "Support barcode bill payment alongside ordering and membership flows.":
      "Mengintegrasikan pembayaran tagihan lewat barcode dengan alur pemesanan dan keanggotaan.",
    "Built barcode bill scanning, catering and reservation features, ordering, points, cart, and transactions.":
      "Mengembangkan pemindaian barcode tagihan, katering, reservasi, pemesanan, poin, keranjang, dan transaksi.",
    "Architecture maintenance and security work for an insurance app.":
      "Pemeliharaan arsitektur dan keamanan aplikasi asuransi.",
    "Security and architecture maintenance for an Android insurance application.":
      "Pemeliharaan keamanan dan arsitektur aplikasi asuransi Android.",
    "The existing app needed ongoing support while responding to penetration test feedback.":
      "Aplikasi yang sudah berjalan memerlukan pemeliharaan serta tindak lanjut atas temuan uji penetrasi.",
    "Address security findings while maintaining its MVP and MVVM code structure.":
      "Menangani temuan keamanan sambil mempertahankan struktur kode MVP dan MVVM.",
    "Maintained the MVP/MVVM architecture, addressed test feedback, and implemented SSL pinning.":
      "Memelihara arsitektur MVP/MVVM, menindaklanjuti hasil pengujian, dan menerapkan SSL pinning.",
    "An electronic proposal workflow for insurance products.":
      "Alur proposal elektronik untuk produk asuransi.",
    "An Android proposal workflow for insurance products and reporting.":
      "Alur proposal dan pelaporan produk asuransi di Android.",
    "The proposal app needed support for new insurance products and report output.":
      "Aplikasi proposal memerlukan dukungan untuk produk asuransi baru dan pembuatan laporan.",
    "Bring AHP functionality and PDF report generation into the proposal workflow.":
      "Mengintegrasikan AHP dan pembuatan laporan PDF ke dalam alur proposal.",
    "Developed new product features, the AHP feature, and PDF generation using iTextPDF.":
      "Mengembangkan fitur produk baru, AHP, dan pembuatan PDF menggunakan iTextPDF.",
    "A business app for day-to-day laundry outlet operations.":
      "Aplikasi bisnis untuk operasional harian gerai laundry.",
    "An Android product overview for day-to-day laundry outlet operations.":
      "Gambaran produk Android untuk operasional harian gerai laundry.",
    "Laundry outlets need visibility into daily operations and transaction records.":
      "Gerai laundry memerlukan informasi operasional harian dan catatan transaksi.",
    "Cover outlet monitoring, daily summaries, and receipt delivery in one product.":
      "Menyatukan pemantauan gerai, ringkasan harian, dan bukti transaksi dalam satu produk.",
    "The available product material documents outlet monitoring, daily reports, and transaction receipts.":
      "Materi produk yang tersedia menjelaskan pemantauan gerai, laporan harian, dan bukti transaksi.",
    "Muhamad Syafii is an Android developer in Jakarta, Indonesia. Explore selected Android projects, technical skills, and experience.":
      "Muhamad Syafii adalah Android Developer di Jakarta, Indonesia. Jelajahi proyek Android, keahlian teknis, dan pengalaman kerjanya.",
    "Android developer for mobile and TV. Explore selected projects, technical skills, and my CV.":
      "Pengembang Android untuk ponsel dan TV. Lihat proyek pilihan, keahlian teknis, dan CV saya.",
    "Read my Android work experience, technical skills, education, and selected projects. A downloadable PDF is available.":
      "Baca pengalaman kerja Android, keahlian teknis, pendidikan, dan proyek pilihan saya. CV juga tersedia sebagai PDF.",
    "Muhamad Syafii, Android Developer. Portfolio and CV.":
      "Muhamad Syafii, Pengembang Android. Portofolio dan CV.",
    "View Sequis Polisku project": "Lihat proyek Sequis Polisku",
    "View Moladin Agen project": "Lihat proyek Moladin Agen",
    "View Sushi Tei project": "Lihat proyek Sushi Tei",
    "View Kasir Bersih project": "Lihat proyek Kasir Bersih",
    "View DNA Proposal project": "Lihat proyek DNA Proposal",
    "View AfiOne project": "Lihat proyek AfiOne",
    "Visit Panelo website": "Kunjungi situs Panelo",
    "Main navigation": "Navigasi utama",
    "Filter projects": "Saring proyek",
    "Social profiles": "Profil sosial",
    "Featured projects": "Proyek unggulan",
    Breadcrumb: "Jejak navigasi",
    "Sequis Polisku app home screen": "Beranda aplikasi Sequis Polisku",
    "Moladin Agen listing screen": "Tampilan daftar kendaraan Moladin Agen",
    "Sushi Tei ordering screen": "Tampilan pemesanan Sushi Tei",
    "Kasir Bersih laundry app visual": "Visual aplikasi Kasir Bersih",
    "DNA Proposal project visual": "Visual proyek DNA Proposal",
    "AfiOne project visual": "Visual proyek AfiOne",
    "Kaleyo Smart Ops project visual": "Visual proyek Kaleyo Smart Ops",
    "Panelo digital signage product visual":
      "Visual produk digital signage Panelo",
    "Muhamad Syafii, back to top": "Muhamad Syafii, kembali ke atas",
    "Muhamad Syafii, home": "Muhamad Syafii, beranda",
    "Portrait of Muhamad Syafii": "Foto Muhamad Syafii",
  };

  const textNodes = [];
  const attributes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = node.nodeValue;
    const phrase = original.trim();
    const key = phrase.replace(/\s+/g, " ");
    if (
      key &&
      Object.hasOwn(id, key) &&
      !node.parentElement.closest(".lang-toggle")
    )
      textNodes.push({ node, original, phrase, key });
  }
  document
    .querySelectorAll(
      "[aria-label], [title], [alt], meta[name='description'], meta[property^='og:']",
    )
    .forEach((element) => {
      for (const name of ["aria-label", "title", "alt", "content"]) {
        const value = element.getAttribute(name);
        if (
          value &&
          !element.closest(".lang-toggle") &&
          (Object.hasOwn(id, value) || / project screenshot \d+$/.test(value))
        )
          attributes.push({ element, name, original: value });
      }
    });

  let language;
  const t = (value) => (language === "id" ? id[value] || value : value);
  const apply = (next) => {
    language = next === "id" ? "id" : "en";
    document.documentElement.lang = language;
    textNodes.forEach(({ node, original, phrase, key }) => {
      node.nodeValue = language === "id" ? original.replace(phrase, t(key)) : original;
    });
    attributes.forEach(({ element, name, original }) => {
      const translated =
        language === "id" && / project screenshot \d+$/.test(original)
          ? original.replace(
              /^(.*) project screenshot (\d+)$/,
              "Tangkapan layar proyek $1 $2",
            )
          : t(original);
      element.setAttribute(name, translated);
    });
    document.querySelectorAll(".lang-toggle").forEach((button) => {
      const label =
        language === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia";
      button.setAttribute("aria-label", label);
      button.title = label;
      button.querySelector("span").textContent =
        language === "id" ? "EN" : "ID";
    });
    document.dispatchEvent(
      new CustomEvent("portfolio:language", { detail: { language } }),
    );
  };

  let saved;
  try {
    saved = localStorage.getItem("portfolio-lang");
  } catch (_) {
    /* Browser storage may be unavailable. */
  }
  apply(
    saved === "id" || saved === "en"
      ? saved
      : navigator.language.toLowerCase().startsWith("id")
        ? "id"
        : "en",
  );
  document.querySelectorAll(".lang-toggle").forEach((button) =>
    button.addEventListener("click", () => {
      apply(language === "id" ? "en" : "id");
      try {
        localStorage.setItem("portfolio-lang", language);
      } catch (_) {
        /* Language still works for this page. */
      }
    }),
  );
  window.portfolioI18n = {
    t,
    get language() {
      return language;
    },
  };
})();
