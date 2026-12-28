/**
 * ============================================================
 * KONFIGURASI PORTOFOLIO - ISNAINI ZULFA RAKHMANIA
 * ============================================================
 * Taruh semua foto Anda ke dalam folder `image/` (sejajar dengan
 * index.html & proyek.html), lalu sesuaikan nama file atau link
 * Heyzine / Media Sosial di bawah ini.
 */

window.PORTFOLIO_CONFIG = {
  profile: {
    heroTitle: "PORTOFOLIO",
    heroSubtitle: "A place where ideas become visuals, stories, and experiences.",
    heroPeriod: "Creative Journey 2024 - 2026",
    // Isi foto Anda di folder image/ (sejajar dengan index.html & proyek.html)
    aboutPhoto: "image/tentangsaya.webp",
    skillsPhoto: "image/skillteknik.webp",
    collegeBlazerPhoto: "image/kuliah-blazer.png",
  },

  // 0. DESAIN CAROUSEL (taruh file di folder image/)
  carousels: {
    // Atas: 4 kolom x 2 baris (8 slide rasio 1:1)
    topRow: [
      { id: "carousel-1", title: "Menjadi Lebih Luar Biasa", image: "image/imagecarousel-1.webp" },
      { id: "carousel-2", title: "Beri Diri Waktu dan Ruang untuk Eksplorasi", image: "image/imagecarousel-2.webp" },
      { id: "carousel-3", title: "Ide Yang Menumbuhkan Branding", image: "image/imagecarousel-3.webp" },
      { id: "carousel-4", title: "Bangkit dan Mulai Lagi Langkahmu", image: "image/imagecarousel-4.webp" },
      { id: "carousel-5", title: "Jelajahi Kreativitas-Mu", image: "image/imagecarousel-5.webp" },
      { id: "carousel-6", title: "Kreatif Webinar dan Workshop", image: "image/imagecarousel-6.webp" },
      { id: "carousel-7", title: "Upgrade Dirimu Menuju Kesuksesan", image: "image/imagecarousel-7.webp" },
      { id: "carousel-8", title: "Menggali Potensi Untuk Berfikir Kreatif", image: "image/imagecarousel-8.webp" },
    ],
    // Bawah Kiri: 3 kolom x 3 baris (9 slide rasio 4:5)
    bottomLeft: [
      { id: "carousel-left-1", title: "Tidak Semua Skill Harus Kamu Kuasai", image: "image/imagecarousel-left-1.webp" },
      { id: "carousel-left-2", title: "Sering Kali Kita Belajar Karna Ikut-Ikutan", image: "image/imagecarousel-left-2.webp" },
      { id: "carousel-left-3", title: "Sebenarnya Apa yang Kamu Butuhkan", image: "image/imagecarousel-left-3.webp" },
      { id: "carousel-left-4", title: "Tentukan Arah yang Ingin Kamu Capai", image: "image/imagecarousel-left-4.webp" },
      { id: "carousel-left-5", title: "Kenali Kemampuan yang Sudah Kamu Miliki", image: "image/imagecarousel-left-5.webp" },
      { id: "carousel-left-6", title: "Temukan Kemampuan yang Masih Perlu Dikembangkan", image: "image/imagecarousel-left-6.webp" },
      { id: "carousel-left-7", title: "Apa yang Paling Relevan", image: "image/imagecarousel-left-7.webp" },
      { id: "carousel-left-8", title: "Sebagai Contoh", image: "image/imagecarousel-left-8.webp" },
      { id: "carousel-left-9", title: "Bukan Tentang Bisa Semuanya", image: "image/imagecarousel-left-9.webp" },
    ],
    // Bawah Kanan Atas: 3 kolom x 2 baris (6 slide rasio 1:1)
    bottomRightTop: [
      { id: "carousel-rt-1", title: "Bangun Growth Mindset Untuk Sukses", image: "image/imagecarousel-rt-1.webp" },
      { id: "carousel-rt-2", title: "Strategi Marketing & Komunikasi", image: "image/imagecarousel-rt-2.webp" },
      { id: "carousel-rt-3", title: "Pengembangan Pola Pikir", image: "image/imagecarousel-rt-3.webp" },
      { id: "carousel-rt-4", title: "Ciri Seseorang yang Mempunyai Growth Mindset", image: "image/imagecarousel-rt-4.webp" },
      { id: "carousel-rt-5", title: "Ilustrasi Growth Mindset", image: "image/imagecarousel-rt-5.webp" },
      { id: "carousel-rt-6", title: "Follow dan Share ke Teman-Teman Kamu", image: "image/imagecarousel-rt-6.webp" },
    ],
    // Bawah Kanan Bawah: 3 kolom x 2 baris (6 slide rasio 1:1)
    bottomRightBottom: [
      { id: "carousel-rb-1", title: "10 Responsive Web Design", image: "image/imagecarousel-rb-1.webp" },
      { id: "carousel-rb-2", title: "Pahami Kiat Strategi Business Marketing Expert", image: "image/imagecarousel-rb-2.webp" },
      { id: "carousel-rb-3", title: "Optimalkan Bahasa Tubuh Dalam Public Speaking", image: "image/magecarousel-rb-3.webp" },
      { id: "carousel-rb-4", title: "Apa Itu Business Marketing Expert", image: "image/imagecarousel-rb-4.webp" },
      { id: "carousel-rb-5", title: "Development Harus Tau 10 Hal Ini", image: "image/imagecarousel-rb-5.webp" },
      { id: "carousel-rb-6", title: "Follow dan Share ke Teman-Teman Kamu", image: "image/magecarousel-rb-6.webp" },
    ],
    // Mockup tangan memegang HP di pojok kanan bawah
    handMockup: "image/MockUpcaraousel1-1.webp",
  },

  // 1. INFOGRAFIS & POSTER (taruh file di folder image/)
  posters: [
    {
      id: "poster-1",
      title: "Infografis Strategi Desain Pembelajaran",
      desc: "Infografis visual informatif dengan hierarki tipografi yang jelas untuk media edukasi mahasiswa.",
      image: "image/poster-1.webp",
      fallbackClass: "art-infografis",
    },
    {
      id: "poster-2",
      title: "Poster Ucapan Selamat Hari Raya Idul Fitri 1447 H",
      desc: "Desain poster digital bertema arsitektur masjid malam hari dengan tipografi emas elegan.",
      image: "image/poster-2.webp",
      fallbackClass: "art-fitri",
    },
    {
      id: "poster-3",
      title: "Poster Marhaban Ya Ramadan",
      desc: "Desain poster menyambut bulan suci Ramadan dengan nuansa biru langit malam dan gradasi hangat.",
      image: "image/poster-3.webp",
      fallbackClass: "art-ramadan",
    },
    {
      id: "poster-4",
      title: "Poster Eid Mubarak 1446 H",
      desc: "Poster ucapan Idul Fitri bergaya minimalis terang dengan aksen kaligrafi modern.",
      image: "image/poster-4.webp",
      fallbackClass: "art-eid",
    },
  ],

  // 2. SE-PEN - DESAIN PENGABDIAN PENDIDIKAN HMD TEP 2025
  sepenPosters: [
    {
      id: "sepen-1",
      title: "OPREC Volunteer Pengabdian Pendidikan 2025",
      desc: "Poster Open Recruitment Volunteer kegiatan pengabdian masyarakat HMD TEP UM 2025.",
      image: "image/pdd-1.webp",
      slot: "tall-1",
    },
    {
      id: "sepen-2",
      title: "Template Live Report Pengabdian Pendidikan",
      desc: "Frame Instagram Story untuk dokumentasi real-time kegiatan Pengabdian Pendidikan.",
      image: "image/pdd-2.webp",
      slot: "tall-2",
    },
    {
      id: "sepen-3",
      title: "Coming Soon Pengabdian Pendidikan 2025",
      desc: "Teaser feed pengumuman pembukaan rangkaian acara Pengabdian Pendidikan HMD TEP.",
      image: "image/pdd-3.webp",
      slot: "wide",
    },
    {
      id: "sepen-4",
      title: "Open Donasi Pengabdian Pendidikan",
      desc: "Poster ajakan donasi buku dan perlengkapan belajar untuk anak-anak.",
      image: "image/pdd-4.webp",
      slot: "pair-1",
    },
    {
      id: "sepen-5",
      title: "Pengabdian Pendidikan HMD TEP 2025",
      desc: "Poster utama publikasi kegiatan Pengabdian Pendidikan HMD TEP 2025.",
      image: "image/pdd-5.webp",
      slot: "pair-2",
    },
  ],

  // 3. PENGEMBANGAN E-BOOK / E-MODUL (Link Heyzine masing-masing)
  ebooks: [
    {
      id: "emodul-1",
      title: "Desain & Pengembangan Media Pembelajaran Digital",
      badge: "E-Modul",
      theme: "light-blue",
      coverImage: "image/ebook-1.webp",
      heyzineUrl: "https://heyzine.com/flip-book/96e038c694.html",
      buttonText: "Lihat E-Modul",
    },
    {
      id: "emodul-2",
      title: "Gamification dalam Pembelajaran Modern",
      badge: "E-Book",
      theme: "dark-navy",
      coverImage: "image/ebook-2.webp",
      heyzineUrl: "https://heyzine.com/flip-book/2e933fb19d.html",
      buttonText: "Lihat E-Modul",
    },
    {
      id: "emodul-3",
      title: "Modul Pelatihan Pengembangan Kompetensi",
      badge: "E-Modul",
      theme: "teal-geo",
      coverImage: "image/ebook-3.webp",
      heyzineUrl: "https://heyzine.com/flip-book/67070f6f03.html",
      buttonText: "Lihat E-Modul",
    },
    {
      id: "emodul-4",
      title: "Membangun Kebun Organik di Rumah",
      badge: "E-Book",
      theme: "forest-green",
      coverImage: "image/ebook-4.webp",
      heyzineUrl: "https://heyzine.com/flip-book/4c6c57a5ad.html",
      buttonText: "Lihat E-Modul",
    },
  ],

  // 4. PELATIHAN PERSONAL COLOR FOR SMART STYLING
  personalColorTraining: {
    posterImage: "image/pcposter.webp",
    ebookCoverImage: "image/pcmodul.webp",
    lmsTabletImage: "image/pclms.webp",
    heyzineUrl: "https://heyzine.com/flip-book/3cbd22f038.html",
    buttonText: "Lihat E-Modul",
    description:
      "Pelatihan Personal Color Consultation for Smart Styling merupakan proyek perancangan program pelatihan berbasis teknologi yang dirancang untuk membantu peserta mengenali karakter warna personal yang sesuai dengan warna kulit, gaya berpakaian, serta kebutuhan komunikasi visual. Proyek ini mencakup analisis kebutuhan pelatihan, perancangan kurikulum dan modul pembelajaran interaktif, penyusunan media presentasi serta evaluasi pelatihan berbasis LMS guna menciptakan pengalaman belajar yang aplikatif dan menarik.",
  },

  // 5. PERANCANGAN WEBSITE, LMS & MEDIA PEMBELAJARAN
  digitalProjects: [
    {
      id: "web-mielidi",
      label: "Website Marketing Produk Ube Puff",
      image: "image/lms-1.webp",
      screenType: "marketing",
    },
    {
      id: "lms-project",
      label: "Pengembangan LMS Fotosintesis",
      url: "",
      image: "image/lms-2.webp",
      screenType: "lms",
    },
    {
      id: "media-scratch",
      label: "Media Pembelajaran Scratch",
      url: "",
      image: "image/lms-3.webp",
      screenType: "scratch",
    },
    {
      id: "media-interaktif",
      label: "Media Pembelajaran Delphi-7",
      url: "",
      image: "image/lms-4.webp",
      screenType: "windmill",
    },
  ],

  // 6. KKN UM-BBM (BELAJAR BERSAMA MASYARAKAT)
  kkn: {
    // Tempelkan link video YouTube apa saja di sini (watch?v=..., youtu.be/..., atau embed/...)
    // Audiens dapat memutar videonya langsung di dalam halaman Proyek!
    youtubeUrl: "https://youtu.be/7QDOHJk-MXQ?si=EiMMvttFs4m0STMk",
    instagramUrl: "https://www.instagram.com/",
    idCardName: "ISNAINI ZULFA R.",
    idCardRole: "KKN UM-BBM",
    idCardPhoto: "image/idcard.webp",
    youtubeThumb: "https://i.ytimg.com/vi/7QDOHJk-MXQ/maxresdefault.jpg",
    phoneFrontImage: "image/kkn-ig-1.jpg",
    phoneBackImage: "image/kkn-ig-2.jpg",
    collagePhotos: [
      { image: "image/kkn-1.jpg", label: "Pembukaan KKN" },
      { image: "image/kkn-2.jpg", label: "Mengajar SD" },
      { image: "image/kkn-3.jpg", label: "Sosialisasi UMKM" },
      { image: "image/kkn-4.jpg", label: "Kerja Bakti Desa" },
      { image: "image/kkn-5.jpg", label: "Senam Pagi Warga" },
      { image: "image/kkn-6.jpg", label: "Pojok Baca Anak" },
      { image: "image/kkn-7.jpg", label: "Pendampingan Digital" },
      { image: "image/kkn-8.jpg", label: "Lomba 17 Agustus" },
      { image: "image/kkn-9.jpg", label: "Pelatihan Kreatif" },
      { image: "image/kkn-10.jpg", label: "Posyandu Remaja" },
      { image: "image/kkn-11.jpg", label: "Pentas Budaya" },
      { image: "image/kkn-12.jpg", label: "Penutupan & Perpisahan" },
    ],
  },

  // 7. PENGALAMAN KULIAH & ORGANISASI
  collegeExperience: {
    collageItems: [
      { image: "image/kuliah-1.jpg", label: "Sertifikat Pengurus HMD TEP 2024", type: "cert" },
      { image: "image/kuliah-2.jpg", label: "Rapat Kerja HMD TEP", type: "photo" },
      { image: "image/kuliah-3.jpg", label: "Sertifikat Panitia Pengabdian", type: "cert" },
      { image: "image/kuliah-4.jpg", label: "Dokumentasi Fakultas Ilmu Pendidikan", type: "photo" },
      { image: "image/kuliah-5.jpg", label: "Sertifikat Seminar Nasional", type: "cert" },
      { image: "image/kuliah-6.jpg", label: "Kegiatan Mahasiswa TEP", type: "photo" },
      { image: "image/kuliah-7.jpg", label: "Sertifikat Pengurus HMD TEP 2025", type: "cert" },
      { image: "image/kuliah-8.jpg", label: "Kolaborasi Proyek Perkuliahan", type: "photo" },
      { image: "image/kuliah-9.jpg", label: "Sertifikat Pelatihan Desain", type: "cert" },
      { image: "image/kuliah-10.jpg", label: "Workshop Media Pembelajaran", type: "photo" },
      { image: "image/kuliah-11.jpg", label: "Piagam Apresiasi Kepanitiaan", type: "cert" },
      { image: "image/kuliah-12.jpg", label: "Momen Kebersamaan Angkatan", type: "photo" },
    ],
  },

  // 8. MEDIA SOSIAL DI FOOTER
  socials: {
    instagram: {
      handle: "@isnainizulfa",
      url: "https://www.instagram.com/isnainizulfa/",
    },
    linkedin: {
      handle: "Isnaini Zulfa",
      url: "https://www.linkedin.com/in/isnaini-zulfa/",
    },
    email: {
      address: "isnaini.zulfa@gmail.com",
      url: "mailto:isnaini.zulfa@gmail.com",
    },
  },
};
