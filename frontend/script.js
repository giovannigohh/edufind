/* ==========================================================================
   EduFind - JavaScript Utama (Vanilla JavaScript)
   Catatan Integrasi Backend:
   - Data sekolah dipisahkan di Bagian 1 (DUMMY_SCHOOLS) agar mudah diganti
     dengan data dari API backend menggunakan fetch() di Bagian 2.
   - Seluruh fungsi pencarian, filter, rekomendasi, perbandingan, dan favorit
     bekerja menggunakan variabel `allSchools`, sehingga tidak terkunci pada
     dummy data.
   ========================================================================== */

/* ==========================================================================
   BAGIAN 1: DATA SEKOLAH ASLI KOTA MEDAN (DUMMY DATA UNTUK FRONTEND)
   Sumber: Data Referensi Pendidikan Kemendikdasmen, BAN-PDM, & Situs Resmi
   Catatan: Informasi yang belum dapat diverifikasi ditulis secara jujur
   sebagai "Informasi belum tersedia" (atau array kosong []).
   Foto sekolah pada tahap frontend ini menggunakan foto ilustrasi pendidikan
   yang valid (bukan foto asli gedung sekolah tertentu) dan dapat diganti
   dengan foto resmi sekolah dari backend nantinya.
   ========================================================================== */
const EDUCATION_ILLUSTRATION_IMAGES = {
  classroomDesks: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80",
  classroomTeaching: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
  elementaryLearning: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
  schoolLibrary: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80",
  modernCampus: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
  studyBooks: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=900&q=80",
  notebooksDesk: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80",
  readingShelves: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80",
  academicBuilding: "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=900&q=80",
  studentsClass: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80",
  campusGrounds: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80",
  collaborativeStudy: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
};

const DUMMY_SCHOOLS = [
  // -------------------- JENJANG SD (7 Sekolah) --------------------
  {
    school_id: "MDN-SD-001",
    npsn: "10220823",
    school_name: "UPT SD Negeri Percobaan Medan",
    education_level: "SD",
    school_status: "Negeri",
    curriculum: "Nasional",
    accreditation: "A",
    address: "Jl. Sei Petani No. 19, Kelurahan Merdeka, Kecamatan Medan Baru, Kota Medan, Sumatera Utara",
    district: "Medan Baru",
    tuition_fee: "Gratis (Sekolah Negeri sesuai ketentuan Dinas Pendidikan)",
    fee_category: "Gratis",
    description: "Sekolah dasar negeri berakreditasi A di Kecamatan Medan Baru yang berada di bawah naungan Pemerintah Kota Medan.",
    facilities: [],
    featured_programs: [],
    achievements: [],
    registration_info: "Pendaftaran mengikuti jalur PPDB / SPMB resmi Dinas Pendidikan dan Kebudayaan Kota Medan.",
    website: "Informasi belum tersedia",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/10220823",
    image: "images/sd-1-percobaan.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SD-002",
    npsn: "10259192",
    school_name: "UPT SD Negeri 060809 Medan",
    education_level: "SD",
    school_status: "Negeri",
    curriculum: "Nasional",
    accreditation: "B",
    address: "Jl. Halat No. 48, Kelurahan Pasar Merah Barat, Kecamatan Medan Kota, Kota Medan, Sumatera Utara",
    district: "Medan Kota",
    tuition_fee: "Gratis (Sekolah Negeri sesuai ketentuan Dinas Pendidikan)",
    fee_category: "Gratis",
    description: "Sekolah dasar negeri yang berlokasi di kawasan Medan Kota dengan kurikulum nasional dan akreditasi B berdasarkan data referensi Kemendikdasmen.",
    facilities: [],
    featured_programs: [],
    achievements: [],
    registration_info: "Pendaftaran mengikuti jalur PPDB / SPMB resmi Dinas Pendidikan dan Kebudayaan Kota Medan.",
    website: "Informasi belum tersedia",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/10259192",
    image: "images/sd-2-060809.png",
    is_illustration: false
  },
  {
    school_id: "MDN-SD-003",
    npsn: "10209987",
    school_name: "UPT SD Negeri 060843 Medan",
    education_level: "SD",
    school_status: "Negeri",
    curriculum: "Nasional",
    accreditation: "A",
    address: "Jl. Kl. Yos Sudarso, Kelurahan Pulo Brayan Kota, Kecamatan Medan Barat, Kota Medan, Sumatera Utara",
    district: "Medan Barat",
    tuition_fee: "Gratis (Sekolah Negeri sesuai ketentuan Dinas Pendidikan)",
    fee_category: "Gratis",
    description: "Sekolah dasar negeri terakreditasi A yang melayani pendidikan dasar di Kecamatan Medan Barat, Kota Medan.",
    facilities: [],
    featured_programs: [],
    achievements: [],
    registration_info: "Pendaftaran mengikuti jalur PPDB / SPMB resmi Dinas Pendidikan dan Kebudayaan Kota Medan.",
    website: "Informasi belum tersedia",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/10209987",
    image: "images/sd-3-060843.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SD-004",
    npsn: "10210632",
    school_name: "SD Swasta Harapan 1 Medan",
    education_level: "SD",
    school_status: "Swasta",
    curriculum: "Nasional",
    accreditation: "A",
    address: "Jl. Imam Bonjol No. 35, Kelurahan Jati, Kecamatan Medan Maimun, Kota Medan, Sumatera Utara",
    district: "Medan Maimun",
    tuition_fee: "Informasi belum tersedia",
    fee_category: "Informasi belum tersedia",
    description: "Unit sekolah dasar swasta di bawah naungan Yayasan Pendidikan Harapan Medan yang berlokasi di Kecamatan Medan Maimun dan terakreditasi A.",
    facilities: ["Perpustakaan", "Mushalla / Sarana Ibadah", "Lapangan Olahraga"],
    featured_programs: ["Pembelajaran berbasis karakter dan nilai keagamaan"],
    achievements: [],
    registration_info: "Informasi pendaftaran tersedia melalui sekretariat Yayasan Pendidikan Harapan Medan.",
    website: "https://smaharapan1.sch.id",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/10210632",
    image: "images/sd-4-harapan1.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SD-005",
    npsn: "10210683",
    school_name: "SD Swasta Methodist-2 Medan",
    education_level: "SD",
    school_status: "Swasta",
    curriculum: "Nasional",
    accreditation: "A",
    address: "Jl. M.H. Thamrin No. 96, Kelurahan Pusat Pasar, Kecamatan Medan Kota, Kota Medan, Sumatera Utara",
    district: "Medan Kota",
    tuition_fee: "Informasi belum tersedia",
    fee_category: "Informasi belum tersedia",
    description: "Sekolah dasar swasta terakreditasi A di bawah Perguruan Methodist-2 Medan yang berlokasi di pusat Kota Medan.",
    facilities: ["Ruang Kelas Ber-AC", "Laboratorium Komputer", "Perpustakaan", "Fasilitas Olahraga Indoor & Outdoor"],
    featured_programs: ["Penguatan akademik dan kedisiplinan berlandaskan nilai Kristiani"],
    achievements: [],
    registration_info: "Informasi penerimaan peserta didik baru dapat diakses melalui portal resmi Perguruan Methodist-2 Medan.",
    website: "https://meth2medan.sch.id",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/10210683",
    image: "images/sd-5-methodist2.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SD-006",
    npsn: "10260363",
    school_name: "SD Model Al-Azhar Medan",
    education_level: "SD",
    school_status: "Swasta",
    curriculum: "Nasional",
    accreditation: "A",
    address: "Jl. Pintu Air IV No. 214, Kelurahan Kwala Bekala, Kecamatan Medan Johor, Kota Medan, Sumatera Utara",
    district: "Medan Johor",
    tuition_fee: "Informasi belum tersedia",
    fee_category: "Informasi belum tersedia",
    description: "Sekolah dasar swasta terakreditasi A di bawah Yayasan Hajjah Rachmah Nasution (Perguruan Al-Azhar Medan) yang memadukan kurikulum nasional dengan nilai keislaman.",
    facilities: ["Kompleks Sekolah Terpadu", "Masjid / Sarana Ibadah", "Laboratorium Komputer", "Fasilitas Olahraga"],
    featured_programs: ["Integrasi kurikulum nasional dan nilai keislaman", "Program Tahfidz Al-Qur'an"],
    achievements: [],
    registration_info: "Pendaftaran dibuka melalui portal resmi PPDB Perguruan Al-Azhar Medan.",
    website: "https://www.al-azharmedan.sch.id",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/10260363",
    image: "images/sd-6-alazhar.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SD-007",
    npsn: "Informasi belum tersedia",
    school_name: "Singapore Intercultural School (SIS) Medan",
    education_level: "SD",
    school_status: "Swasta",
    curriculum: "Internasional",
    accreditation: "B",
    address: "Komplek Royal Sumatera, Jl. Letjen Jamin Ginting KM 8,5, Kecamatan Medan Tuntungan, Kota Medan, Sumatera Utara 20142",
    district: "Medan Tuntungan",
    tuition_fee: "Informasi belum tersedia",
    fee_category: "Tinggi",
    description: "Sekolah internasional di Kecamatan Medan Tuntungan yang menyediakan jenjang mulai dari Preschool, Primary (SD), Secondary (SMP), hingga Junior College (SMA).",
    facilities: [],
    featured_programs: [
      "Kurikulum Singapura (Matematika, Sains, Bahasa Inggris)",
      "Kurikulum Internasional Cambridge (IGCSE) dan International Baccalaureate (IB) pada jenjang lanjutan"
    ],
    achievements: [],
    registration_info: "Rincian penerimaan siswa dan biaya resmi dapat diajukan melalui formulir pendaftaran di situs resmi SIS Medan.",
    website: "https://sisschools.org/sis-medan/",
    source_url: "https://sisschools.org/sis-medan/",
    image: "images/sd-7-sis-medan.jpg",
    is_illustration: false
  },

  // -------------------- JENJANG SMP (7 Sekolah) --------------------
  {
    school_id: "MDN-SMP-001",
    npsn: "10210958",
    school_name: "UPT SMP Negeri 1 Medan",
    education_level: "SMP",
    school_status: "Negeri",
    curriculum: "Nasional",
    accreditation: "A",
    address: "Jl. Bunga Asoka No. 6, Kelurahan Asam Kumbang, Kecamatan Medan Selayang, Kota Medan, Sumatera Utara 20113",
    district: "Medan Selayang",
    tuition_fee: "Gratis (Sekolah Negeri sesuai ketentuan Dinas Pendidikan)",
    fee_category: "Gratis",
    description: "Salah satu sekolah menengah pertama negeri berakreditasi A di Kota Medan yang berlokasi di Kecamatan Medan Selayang.",
    facilities: [],
    featured_programs: [],
    achievements: [],
    registration_info: "Pendaftaran mengikuti jalur PPDB / SPMB resmi Dinas Pendidikan dan Kebudayaan Kota Medan.",
    website: "Informasi belum tersedia",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/10210958",
    image: "images/smp-8-smpn1.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SMP-002",
    npsn: "10257849",
    school_name: "UPT SMP Negeri 2 Medan",
    education_level: "SMP",
    school_status: "Negeri",
    curriculum: "Nasional",
    accreditation: "A",
    address: "Jl. Brigjend. Katamso, Kelurahan Kampung Baru, Kecamatan Medan Maimun, Kota Medan, Sumatera Utara",
    district: "Medan Maimun",
    tuition_fee: "Gratis (Sekolah Negeri sesuai ketentuan Dinas Pendidikan)",
    fee_category: "Gratis",
    description: "Sekolah menengah pertama negeri terakreditasi A di Kecamatan Medan Maimun, Kota Medan.",
    facilities: [],
    featured_programs: [],
    achievements: [],
    registration_info: "Pendaftaran mengikuti jalur PPDB / SPMB resmi Dinas Pendidikan dan Kebudayaan Kota Medan.",
    website: "Informasi belum tersedia",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/10257849",
    image: "images/smp-9-smpn2.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SMP-003",
    npsn: "Informasi belum tersedia",
    school_name: "SMP Swasta Sutomo 1 Medan",
    education_level: "SMP",
    school_status: "Swasta",
    curriculum: "Nasional",
    accreditation: "A",
    address: "Jl. Letkol Martinus Lubis No. 7, Kelurahan Pusat Pasar, Kecamatan Medan Kota, Kota Medan, Sumatera Utara 20212",
    district: "Medan Kota",
    tuition_fee: "Informasi belum tersedia",
    fee_category: "Informasi belum tersedia",
    description: "Sekolah menengah pertama swasta berakreditasi A di bawah Yayasan Perguruan Sutomo yang berada dalam satu kompleks dengan SMA Sutomo 1 Medan.",
    facilities: ["Laboratorium Sains", "Laboratorium Komputer", "Perpustakaan", "Fasilitas Olahraga"],
    featured_programs: ["Pembinaan akademik dan kompetisi sains di bawah Yayasan Perguruan Sutomo"],
    achievements: [],
    registration_info: "Informasi pendaftaran siswa baru tersedia di portal resmi Yayasan Perguruan Sutomo.",
    website: "https://www.sutomo-mdn.sch.id/sutomo1-smp",
    source_url: "https://www.sutomo-mdn.sch.id/sutomo1-smp",
    image: "images/smp-10-sutomo1.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SMP-004",
    npsn: "10210032",
    school_name: "SMP Swasta Harapan 1 Medan",
    education_level: "SMP",
    school_status: "Swasta",
    curriculum: "Nasional",
    accreditation: "A",
    address: "Jl. Imam Bonjol No. 35, Kelurahan Jati, Kecamatan Medan Maimun, Kota Medan, Sumatera Utara 20152",
    district: "Medan Maimun",
    tuition_fee: "Informasi belum tersedia",
    fee_category: "Informasi belum tersedia",
    description: "Sekolah menengah pertama swasta berakreditasi A di bawah naungan Yayasan Pendidikan Harapan Medan.",
    facilities: ["Perpustakaan", "Mushalla / Sarana Ibadah", "Laboratorium", "Lapangan Olahraga"],
    featured_programs: ["Penguatan karakter, keagamaan, dan pengembangan diri siswa"],
    achievements: [],
    registration_info: "Informasi pendaftaran tersedia melalui website resmi SMP Harapan 1 Medan.",
    website: "https://smpharapan1.sch.id",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/10210032",
    image: "images/smp-11-harapan1.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SMP-005",
    npsn: "10220884",
    school_name: "SMP Swasta Al-Azhar Medan",
    education_level: "SMP",
    school_status: "Swasta",
    curriculum: "Nasional",
    accreditation: "A",
    address: "Jl. Pintu Air IV No. 214, Kelurahan Kwala Bekala, Kecamatan Medan Johor, Kota Medan, Sumatera Utara 20142",
    district: "Medan Johor",
    tuition_fee: "Informasi belum tersedia",
    fee_category: "Informasi belum tersedia",
    description: "Sekolah menengah pertama swasta berakreditasi A di bawah Yayasan Hajjah Rachmah Nasution yang mengintegrasikan kurikulum nasional dan pendidikan agama Islam.",
    facilities: ["Laboratorium Sains", "Laboratorium Komputer", "Masjid / Sarana Ibadah", "Fasilitas Olahraga"],
    featured_programs: ["Integrasi kurikulum nasional dan nilai keislaman", "Pembinaan olimpiade dan ekstrakurikuler (Robotika, KIR, Pramuka)"],
    achievements: ["Meraih berbagai medali dalam ajang olimpiade sains tingkat regional dan nasional"],
    registration_info: "Informasi PPDB tersedia melalui portal resmi Perguruan Al-Azhar Medan.",
    website: "https://www.al-azharmedan.sch.id",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/10220884",
    image: "images/smp-12-alazhar.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SMP-006",
    npsn: "69851074",
    school_name: "SPK SMP Medan Independent School (MIS)",
    education_level: "SMP",
    school_status: "Swasta",
    curriculum: "Internasional",
    accreditation: "B",
    address: "Jl. Tali Air No. 5 (Jamin Ginting KM 10), Kelurahan Mangga, Kecamatan Medan Tuntungan, Kota Medan, Sumatera Utara 20141",
    district: "Medan Tuntungan",
    tuition_fee: "Informasi belum tersedia",
    fee_category: "Tinggi",
    description: "Satuan Pendidikan Kerjasama (SPK) dan IB Continuum School di Kecamatan Medan Tuntungan yang menggunakan kerangka International Baccalaureate (IB) dipadukan dengan standar pendidikan Amerika Serikat.",
    facilities: [
      "Area Kampus Hijau 23.000 m2",
      "Laboratorium Komputer Berbasis Apple",
      "Ruang Seni & Desain (3D Printer & Laser Cutter)",
      "Kolam Renang",
      "Lapangan Olahraga Serbaguna & Dinding Panjat Tebing"
    ],
    featured_programs: [
      "International Baccalaureate (IB) Continuum: PYP, MYP, dan DP",
      "Integrasi standar AERO, Common Core, dan NGSS"
    ],
    achievements: ["Terotorisasi penuh sebagai IB Continuum School di Kota Medan"],
    registration_info: "Rincian biaya tahunan dan pendaftaran dapat diakses melalui situs resmi Medan Independent School.",
    website: "https://mismedan.org",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/69851074",
    image: "images/smp-13-mis.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SMP-007",
    npsn: "P9999332",
    school_name: "PKBM Homeschooling Al Khairi Medan",
    education_level: "SMP",
    school_status: "Swasta",
    curriculum: "Homeschooling",
    accreditation: "C",
    address: "Jl. Eka Rasmi No. 48-A, Kelurahan Gedung Johor, Kecamatan Medan Johor, Kota Medan, Sumatera Utara",
    district: "Medan Johor",
    tuition_fee: "Informasi belum tersedia",
    fee_category: "Informasi belum tersedia",
    description: "Pusat Kegiatan Belajar Masyarakat (PKBM) terdaftar di Kemendikdasmen di bawah Yayasan Pendidikan Al Khairi Lil Ummah yang menyelenggarakan layanan pendidikan kesetaraan Paket A, Paket B (setara SMP), dan Paket C.",
    facilities: [],
    featured_programs: ["Program Pendidikan Kesetaraan Paket A, Paket B, dan Paket C IPS"],
    achievements: [],
    registration_info: "Informasi pendaftaran tersedia melalui pengelola PKBM Homeschooling Al Khairi Medan.",
    website: "http://ptqalkhairi.sch.id",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/P9999332",
    image: EDUCATION_ILLUSTRATION_IMAGES.studyBooks,
    is_illustration: true
  },

  // -------------------- JENJANG SMA (8 Sekolah) --------------------
  {
    school_id: "MDN-SMA-001",
    npsn: "10210873",
    school_name: "SMA Negeri 1 Medan",
    education_level: "SMA",
    school_status: "Negeri",
    curriculum: "Nasional",
    accreditation: "A",
    address: "Jl. Teuku Cik Ditiro No. 1, Kelurahan Madras Hulu, Kecamatan Medan Polonia, Kota Medan, Sumatera Utara 20152",
    district: "Medan Polonia",
    tuition_fee: "Gratis (Sekolah Negeri sesuai ketentuan Dinas Pendidikan)",
    fee_category: "Gratis",
    description: "Sekolah menengah atas negeri unggulan berakreditasi A di Kecamatan Medan Polonia yang dikenal aktif dalam prestasi akademik, olimpiade sains, dan persiapan perguruan tinggi.",
    facilities: [
      "41 Ruang Kelas",
      "7 Laboratorium Komputer",
      "Laboratorium Fisika, Kimia, Biologi & Bahasa",
      "Perpustakaan",
      "Masjid Ibnu Sina (Sarana Ibadah)",
      "Lapangan Basket Standar FIBA & Futsal",
      "Ruang Aula & Bimbingan Konseling"
    ],
    featured_programs: [
      "Pembinaan intensif kompetisi sains nasional dan internasional",
      "Persiapan studi lanjut PTN dalam dan luar negeri",
      "Pembinaan jalur sekolah kedinasan"
    ],
    achievements: ["Aktif meraih prestasi pada ajang olimpiade sains dan inovasi pelajar tingkat nasional maupun internasional"],
    registration_info: "Pendaftaran mengikuti jalur SPMB / PPDB resmi Dinas Pendidikan Provinsi Sumatera Utara.",
    website: "https://smanegeri1medan.sch.id",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/10210873",
    image: "images/sma-15-sman1.png",
    is_illustration: false
  },
  {
    school_id: "MDN-SMA-002",
    npsn: "10210853",
    school_name: "SMA Negeri 2 Medan",
    education_level: "SMA",
    school_status: "Negeri",
    curriculum: "Nasional",
    accreditation: "A",
    address: "Jl. Karang Sari No. 435, Kelurahan Sukadamai, Kecamatan Medan Polonia, Kota Medan, Sumatera Utara",
    district: "Medan Polonia",
    tuition_fee: "Gratis (Sekolah Negeri sesuai ketentuan Dinas Pendidikan)",
    fee_category: "Gratis",
    description: "Sekolah menengah atas negeri berakreditasi A yang berlokasi di Kecamatan Medan Polonia, Kota Medan.",
    facilities: [],
    featured_programs: [],
    achievements: [],
    registration_info: "Pendaftaran mengikuti jalur SPMB / PPDB resmi Dinas Pendidikan Provinsi Sumatera Utara.",
    website: "https://www.sman2medan.sch.id",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/10210853",
    image: "images/sma-16-sman2.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SMA-003",
    npsn: "10210856",
    school_name: "SMA Negeri 3 Medan",
    education_level: "SMA",
    school_status: "Negeri",
    curriculum: "Nasional",
    accreditation: "A",
    address: "Jl. Budi Kemasyarakatan No. 3, Kelurahan Pulo Brayan Kota, Kecamatan Medan Barat, Kota Medan, Sumatera Utara",
    district: "Medan Barat",
    tuition_fee: "Gratis (Sekolah Negeri sesuai ketentuan Dinas Pendidikan)",
    fee_category: "Gratis",
    description: "Sekolah menengah atas negeri berakreditasi A di Kecamatan Medan Barat yang menyelenggarakan pendidikan menengah berbasis kurikulum nasional.",
    facilities: [],
    featured_programs: [],
    achievements: [],
    registration_info: "Pendaftaran mengikuti jalur SPMB / PPDB resmi Dinas Pendidikan Provinsi Sumatera Utara.",
    website: "https://smanegeri3medan.sch.id",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/10210856",
    image: "images/sma-17-sman3.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SMA-004",
    npsn: "10210857",
    school_name: "SMA Negeri 4 Medan",
    education_level: "SMA",
    school_status: "Negeri",
    curriculum: "Nasional",
    accreditation: "A",
    address: "Jl. Gelas No. 12, Kelurahan Sei Putih Tengah, Kecamatan Medan Petisah, Kota Medan, Sumatera Utara",
    district: "Medan Petisah",
    tuition_fee: "Gratis (Sekolah Negeri sesuai ketentuan Dinas Pendidikan)",
    fee_category: "Gratis",
    description: "Sekolah menengah atas negeri berakreditasi A yang terletak di Kecamatan Medan Petisah, Kota Medan.",
    facilities: [],
    featured_programs: [],
    achievements: [],
    registration_info: "Pendaftaran mengikuti jalur SPMB / PPDB resmi Dinas Pendidikan Provinsi Sumatera Utara.",
    website: "https://sman4medan.sch.id",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/10210857",
    image: "images/sma-18-sman4.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SMA-005",
    npsn: "Informasi belum tersedia",
    school_name: "SMA Swasta Sutomo 1 Medan",
    education_level: "SMA",
    school_status: "Swasta",
    curriculum: "Nasional",
    accreditation: "A",
    address: "Jl. Letkol Martinus Lubis No. 7, Kelurahan Pusat Pasar, Kecamatan Medan Kota, Kota Medan, Sumatera Utara 20212",
    district: "Medan Kota",
    tuition_fee: "Informasi belum tersedia",
    fee_category: "Informasi belum tersedia",
    description: "Sekolah menengah atas swasta berakreditasi A di bawah Yayasan Perguruan Sutomo yang dikenal kuat pada pembinaan sains, matematika, dan teknologi informasi.",
    facilities: [
      "Laboratorium Fisika, Kimia & Biologi",
      "Laboratorium Komputer & Bahasa",
      "Perpustakaan",
      "Lapangan Basket, Futsal & Tenis Meja (Olahraga Indoor/Outdoor)",
      "Klinik Umum & Gigi"
    ],
    featured_programs: [
      "Pembinaan intensif Olimpiade Sains Nasional (OSN) dan kompetisi riset",
      "Pengembangan pemodelan komputasi dan klub pemrograman (coding)",
      "Penerapan Kurikulum Merdeka dengan standar keunggulan yayasan"
    ],
    achievements: ["Aktif meraih medali pada kompetisi sains, matematika, dan teknologi tingkat nasional dan internasional"],
    registration_info: "Pendaftaran siswa baru dilakukan melalui seleksi akademik sesuai pengumuman di website resmi SMA Sutomo 1 Medan.",
    website: "https://www.sutomo-mdn.sch.id/sutomo1-sma",
    source_url: "https://www.sutomo-mdn.sch.id/sutomo1-sma",
    image: "images/sma-19-sutomo1.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SMA-006",
    npsn: "Informasi belum tersedia",
    school_name: "Global Prima National Plus School Medan",
    education_level: "SMA",
    school_status: "Swasta",
    curriculum: "Nasional Plus",
    accreditation: "A",
    address: "Jl. Brigjend Katamso No. 282-283, Kelurahan Sei Mati, Kecamatan Medan Maimun, Kota Medan, Sumatera Utara 20159",
    district: "Medan Maimun",
    tuition_fee: "Informasi belum tersedia",
    fee_category: "Informasi belum tersedia",
    description: "Sekolah swasta berkonsep National Plus terakreditasi A di Kecamatan Medan Maimun yang menyelenggarakan jenjang SD, SMP, hingga SMA dengan penguatan bahasa dan kurikulum nasional.",
    facilities: [],
    featured_programs: ["Kurikulum Nasional yang dipadukan dengan program National Plus"],
    achievements: [],
    registration_info: "Informasi penerimaan siswa baru dan rincian biaya resmi dapat diakses melalui situs resmi Global Prima National Plus School.",
    website: "http://www.globalprimamdn.sch.id",
    source_url: "http://www.globalprimamdn.sch.id",
    image: "images/sma-20-globalprima.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SMA-007",
    npsn: "Informasi belum tersedia",
    school_name: "PrimeOne School (POS) Medan",
    education_level: "SMA",
    school_status: "Swasta",
    curriculum: "Internasional",
    accreditation: "A",
    address: "South Building: Jl. Jenderal Besar A.H. Nasution No. 50 (North Building No. 88A), Kelurahan Harjosari II, Kecamatan Medan Amplas, Kota Medan, Sumatera Utara 20147",
    district: "Medan Amplas",
    tuition_fee: "Informasi belum tersedia",
    fee_category: "Tinggi",
    description: "Sekolah berstatus Satuan Pendidikan Kerjasama (SPK) dan pusat ujian resmi Cambridge (Cambridge Centre) terakreditasi A di Kecamatan Medan Amplas yang melayani jenjang Early Years hingga Senior High School.",
    facilities: [
      "Laboratorium Sains, Bahasa & Komputer",
      "Perpustakaan & Auditorium",
      "Ruang Seni Kreatif & Ruang Musik",
      "Kolam Renang",
      "Lapangan Sepak Bola, Futsal, Basket, Bulu Tangkis & Gym",
      "Mini Zoo & Greenhouse",
      "Chapel & Cetiya (Sarana Ibadah)",
      "Layanan Bus Sekolah"
    ],
    featured_programs: [
      "Kurikulum Internasional Cambridge dipadukan Kurikulum Nasional",
      "Program Kokurikuler: Language Ambassador, PrimeNews Podcast & Community Engagement",
      "Aplikasi E-POS untuk pemantauan progres siswa oleh orang tua"
    ],
    achievements: ["Terdaftar resmi sebagai Cambridge Centre di Kota Medan"],
    registration_info: "Informasi pendaftaran dan jadwal kunjungan kampus tersedia di situs resmi PrimeOne School.",
    website: "https://www.pos.sch.id",
    source_url: "https://www.pos.sch.id",
    image: "images/sma-21-primeone.jpg",
    is_illustration: false
  },
  {
    school_id: "MDN-SMA-008",
    npsn: "P9998562",
    school_name: "PKBM HSPG (Homeschooling Primagama) Medan",
    education_level: "SMA",
    school_status: "Swasta",
    curriculum: "Homeschooling",
    accreditation: "C",
    address: "Jl. Sei Batang Serangan No. 134, Kelurahan Babura, Kecamatan Medan Petisah, Kota Medan, Sumatera Utara",
    district: "Medan Petisah",
    tuition_fee: "Informasi belum tersedia",
    fee_category: "Informasi belum tersedia",
    description: "Lembaga Pusat Kegiatan Belajar Masyarakat (PKBM) terdaftar di Kemendikdasmen yang menyediakan layanan pendidikan kesetaraan dan homeschooling di Kecamatan Medan Petisah, Kota Medan.",
    facilities: [],
    featured_programs: ["Pendidikan Kesetaraan Paket C Merdeka dengan pendekatan pembelajaran fleksibel"],
    achievements: [],
    registration_info: "Informasi pendaftaran dan program belajar tersedia melalui portal resmi Homeschooling Primagama (HSPG).",
    website: "https://hspg.sch.id",
    source_url: "https://referensi.data.kemdikbud.go.id/pendidikan/npsn/P9998562",
    image: "images/sma-22-hspg.jpg",
    is_illustration: false
  }
];

/* ==========================================================================
   BAGIAN 2: KONFIGURASI INTEGRASI BACKEND & STATE APLIKASI
   ========================================================================== */

// TODO BACKEND: Ganti USE_BACKEND_API menjadi true dan isi URL endpoint API
// ketika server backend dari anggota kelompok sudah siap digunakan.
const USE_BACKEND_API = true;
// Lokal (XAMPP) memakai path relatif; saat di-hosting (Vercel) memakai backend di Railway.
const IS_LOCAL_HOST = ["localhost", "127.0.0.1"].indexOf(window.location.hostname) !== -1;
const API_SCHOOLS_URL = IS_LOCAL_HOST
  ? "../backend/api/schools.php"
  : "https://backend-production-73074c0f.up.railway.app/api/schools.php";

// Key penyimpanan favorit di localStorage browser
const FAVORITES_STORAGE_KEY = "edufind_medan_favorites";
const MAX_COMPARE_SCHOOLS = 3;

// State global sederhana
let allSchools = [];
let favoriteIds = loadFavoritesFromStorage();
let compareIds = [];
let lastRecommendationResults = null;
let toastTimer = null;

/* ==========================================================================
   FUNGSI PENGAMBILAN DATA SEKOLAH (SIAP INTEGRASI BACKEND)
   Fungsi ini memisahkan sumber data dari tampilan agar mudah beralih dari
   dummy data ke fetch() API tanpa mengubah fitur filter/pencarian.
   ========================================================================== */
function loadSchoolData(onDataReady) {
  if (USE_BACKEND_API) {
    // Contoh pemanggilan API backend dengan fetch() standar (tanpa async/await)
    fetch(API_SCHOOLS_URL)
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Gagal mengambil data sekolah dari server.");
        }
        return response.json();
      })
      .then(function (apiData) {
        // Sesuaikan jika backend membungkus data dalam properti misalnya apiData.data
        const schoolList = Array.isArray(apiData) ? apiData : apiData.data;
        onDataReady(schoolList || []);
      })
      .catch(function (error) {
        console.error("Kesalahan mengambil API backend, kembali ke dummy data:", error);
        onDataReady(DUMMY_SCHOOLS);
      });
  } else {
    // Mode frontend mandiri menggunakan dummy data
    onDataReady(DUMMY_SCHOOLS);
  }
}

/* ==========================================================================
   BAGIAN 3: FUNGSI BANTU (HELPER)
   ========================================================================== */

// Membantu menampilkan teks aman jika informasi belum tersedia
function safeText(value) {
  if (!value || value === "") {
    return "Informasi belum tersedia";
  }
  return value;
}

// Membuat ilustrasi banner gedung sekolah bertema Soft Pastel Blue
// Dipakai otomatis jika field `image` dari backend masih kosong atau gagal dimuat.
function createSchoolBannerImage(school) {
  let bgTop = "#E8F3FD";
  let bgBottom = "#DCEBFB";
  let roofColor = "#4A90D9";
  let accentColor = "#8B80D6";

  if (school.curriculum === "Internasional") {
    bgTop = "#EAF1FE";
    bgBottom = "#E6E4FA";
    roofColor = "#5B7FD1";
    accentColor = "#7B6FD0";
  } else if (school.curriculum === "Homeschooling") {
    bgTop = "#EFF6FD";
    bgBottom = "#E7EBF9";
    roofColor = "#689FD8";
    accentColor = "#9287DA";
  } else if (school.school_status === "Swasta") {
    bgTop = "#EDF5FD";
    bgBottom = "#DFEBFB";
    roofColor = "#3B7FC7";
    accentColor = "#8B80D6";
  }

  const labelText = school.district + " • " + school.curriculum;
  const svgMarkup =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 320">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0%" stop-color="' + bgTop + '"/>' +
    '<stop offset="100%" stop-color="' + bgBottom + '"/>' +
    "</linearGradient></defs>" +
    '<rect width="600" height="320" fill="url(#g)"/>' +
    '<circle cx="510" cy="68" r="44" fill="#FFFFFF" fill-opacity="0.55"/>' +
    '<circle cx="96" cy="76" r="24" fill="#FFFFFF" fill-opacity="0.55"/>' +
    '<ellipse cx="300" cy="276" rx="230" ry="30" fill="#FFFFFF" fill-opacity="0.65"/>' +
    '<rect x="164" y="138" width="272" height="122" rx="14" fill="#FFFFFF" stroke="#CBE0F5" stroke-width="3"/>' +
    '<path d="M222 138L300 84L378 138H222Z" fill="' + roofColor + '"/>' +
    '<circle cx="300" cy="118" r="12" fill="#FFFFFF"/>' +
    '<rect x="184" y="162" width="38" height="28" rx="6" fill="#DCEBFB"/>' +
    '<rect x="184" y="202" width="38" height="28" rx="6" fill="#DCEBFB"/>' +
    '<rect x="378" y="162" width="38" height="28" rx="6" fill="#DCEBFB"/>' +
    '<rect x="378" y="202" width="38" height="28" rx="6" fill="#DCEBFB"/>' +
    '<rect x="242" y="158" width="36" height="26" rx="6" fill="#EFEBFD"/>' +
    '<rect x="322" y="158" width="36" height="26" rx="6" fill="#EFEBFD"/>' +
    '<path d="M276 210C276 198 286 190 300 190C314 190 324 198 324 210V260H276V210Z" fill="' + accentColor + '"/>' +
    '<circle cx="120" cy="212" r="28" fill="#A7CCF0"/>' +
    '<rect x="115" y="226" width="10" height="36" rx="5" fill="#77A3D1"/>' +
    '<circle cx="482" cy="216" r="26" fill="#BDB5F5" fill-opacity="0.75"/>' +
    '<rect x="477" y="228" width="10" height="34" rx="5" fill="#77A3D1"/>' +
    '<text x="300" y="298" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="600" fill="#466284">' +
    labelText +
    "</text></svg>";

  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svgMarkup);
}

// Membuat placeholder SVG bertema Soft Pastel Blue untuk Hero Section
// Ditampilkan otomatis apabila foto Hero gagal dimuat (mis. sedang offline).
function createHeroPlaceholderImage() {
  const svgMarkup =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 440">' +
    '<defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0%" stop-color="#EEF6FE"/>' +
    '<stop offset="100%" stop-color="#DCEBFB"/>' +
    "</linearGradient></defs>" +
    '<rect width="600" height="440" fill="url(#hg)"/>' +
    '<circle cx="490" cy="88" r="52" fill="#FFFFFF" fill-opacity="0.65"/>' +
    '<ellipse cx="300" cy="364" rx="235" ry="40" fill="#FFFFFF" fill-opacity="0.72"/>' +
    '<rect x="150" y="182" width="300" height="154" rx="18" fill="#FFFFFF" stroke="#CBE0F5" stroke-width="3"/>' +
    '<path d="M216 182L300 120L384 182H216Z" fill="#4A90D9"/>' +
    '<circle cx="300" cy="158" r="14" fill="#FFFFFF"/>' +
    '<rect x="174" y="212" width="42" height="32" rx="7" fill="#DCEBFB"/>' +
    '<rect x="174" y="258" width="42" height="32" rx="7" fill="#DCEBFB"/>' +
    '<rect x="384" y="212" width="42" height="32" rx="7" fill="#DCEBFB"/>' +
    '<rect x="384" y="258" width="42" height="32" rx="7" fill="#DCEBFB"/>' +
    '<path d="M270 272C270 256 283 246 300 246C317 246 330 256 330 272V336H270V272Z" fill="#8B80D6"/>' +
    '<text x="300" y="398" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="600" fill="#466284">EduFind • Direktori Sekolah Kota Medan</text>' +
    "</svg>";

  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svgMarkup);
}

// Mengambil URL gambar sekolah (pakai URL gambar jika ada, jika kosong pakai placeholder pastel blue)
function getSchoolImage(school) {
  if (school.image && school.image.trim() !== "") {
    return school.image;
  }
  return createSchoolBannerImage(school);
}

// Memasang fallback otomatis agar gambar tidak pernah tampil rusak (broken image)
function attachImageFallback(imgElement, fallbackDataUri) {
  if (!imgElement) return;

  function applyFallback() {
    if (imgElement.dataset.fallbackApplied === "true") {
      return;
    }
    imgElement.dataset.fallbackApplied = "true";
    imgElement.src = fallbackDataUri;
  }

  imgElement.addEventListener("error", applyFallback);

  // Antisipasi jika gambar sudah terlanjur gagal sebelum event listener terpasang
  if (imgElement.complete && imgElement.naturalWidth === 0) {
    applyFallback();
  }
}

// Menyiapkan fallback khusus untuk gambar Hero Section
function setupHeroImageFallback() {
  const heroImg = document.getElementById("heroImage");
  attachImageFallback(heroImg, createHeroPlaceholderImage());
}

// Menampilkan notifikasi toast singkat di sudut kanan atas
function showToast(message) {
  const toastEl = document.getElementById("toastMessage");
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");

  if (toastTimer) {
    clearTimeout(toastTimer);
  }

  toastTimer = setTimeout(function () {
    toastEl.classList.add("hidden");
  }, 2800);
}

// Mencari objek sekolah berdasarkan school_id
function findSchoolById(schoolId) {
  let found = null;
  allSchools.forEach(function (school) {
    if (school.school_id === schoolId) {
      found = school;
    }
  });
  return found;
}

// Mengubah akreditasi menjadi angka urutan untuk sorting
function getAccreditationRank(accreditation) {
  if (accreditation === "A") return 1;
  if (accreditation === "B") return 2;
  if (accreditation === "C") return 3;
  return 4;
}

/* ==========================================================================
   BAGIAN 4: PENYIMPANAN FAVORIT DI LOCALSTORAGE
   ========================================================================== */
function loadFavoritesFromStorage() {
  try {
    const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.warn("localStorage tidak tersedia:", error);
  }
  return [];
}

function saveFavoritesToStorage() {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
  } catch (error) {
    console.warn("Gagal menyimpan favorit ke localStorage:", error);
  }
}

function isFavorite(schoolId) {
  return favoriteIds.indexOf(schoolId) !== -1;
}

function toggleFavorite(schoolId) {
  const school = findSchoolById(schoolId);
  if (!school) return;

  if (isFavorite(schoolId)) {
    favoriteIds = favoriteIds.filter(function (id) {
      return id !== schoolId;
    });
    showToast(school.school_name + " dihapus dari daftar favorit.");
  } else {
    favoriteIds.push(schoolId);
    showToast(school.school_name + " ditambahkan ke daftar favorit!");
  }

  saveFavoritesToStorage();
  updateFavoriteUI();
  renderCurrentDirectory();
  if (lastRecommendationResults !== null) {
    renderRecommendationResults(lastRecommendationResults);
  }
  refreshOpenModalActions(schoolId);
}

function clearAllFavorites() {
  favoriteIds = [];
  saveFavoritesToStorage();
  updateFavoriteUI();
  renderCurrentDirectory();
  if (lastRecommendationResults !== null) {
    renderRecommendationResults(lastRecommendationResults);
  }
  showToast("Semua sekolah favorit telah dibersihkan.");
}

/* ==========================================================================
   BAGIAN 5: FITUR PERBANDINGAN SEKOLAH (MAKSIMAL 3 SEKOLAH)
   ========================================================================== */
function isCompared(schoolId) {
  return compareIds.indexOf(schoolId) !== -1;
}

function toggleCompare(schoolId) {
  const school = findSchoolById(schoolId);
  if (!school) return;

  if (isCompared(schoolId)) {
    compareIds = compareIds.filter(function (id) {
      return id !== schoolId;
    });
    showToast(school.school_name + " dihapus dari perbandingan.");
  } else {
    if (compareIds.length >= MAX_COMPARE_SCHOOLS) {
      showToast("Maksimal 3 sekolah dapat dibandingkan sekaligus.");
      return;
    }
    compareIds.push(schoolId);
    showToast(school.school_name + " ditambahkan ke perbandingan (" + compareIds.length + "/3).");
  }

  updateCompareUI();
  renderCurrentDirectory();
  if (lastRecommendationResults !== null) {
    renderRecommendationResults(lastRecommendationResults);
  }
  refreshOpenModalActions(schoolId);
}

function clearAllCompare() {
  compareIds = [];
  updateCompareUI();
  renderCurrentDirectory();
  if (lastRecommendationResults !== null) {
    renderRecommendationResults(lastRecommendationResults);
  }
  showToast("Daftar perbandingan sekolah telah dibersihkan.");
}

/* ==========================================================================
   BAGIAN 6: MENGISI OPSI KECAMATAN & STATISTIK OTOMATIS DARI DATA
   ========================================================================== */
function populateDistrictSelects() {
  const districts = [];

  allSchools.forEach(function (school) {
    if (school.district && districts.indexOf(school.district) === -1) {
      districts.push(school.district);
    }
  });

  districts.sort();

  const filterDistrictEl = document.getElementById("filterDistrict");
  const recDistrictEl = document.getElementById("recDistrict");

  filterDistrictEl.innerHTML = '<option value="">Semua Kecamatan</option>';
  recDistrictEl.innerHTML = '<option value="">Semua Kecamatan di Kota Medan</option>';

  districts.forEach(function (districtName) {
    const option1 = document.createElement("option");
    option1.value = districtName;
    option1.textContent = districtName;
    filterDistrictEl.appendChild(option1);

    const option2 = document.createElement("option");
    option2.value = districtName;
    option2.textContent = districtName;
    recDistrictEl.appendChild(option2);
  });

  // Perbarui angka statistik di Hero dan Kartu Kategori
  const totalSD = allSchools.filter(function (s) { return s.education_level === "SD"; }).length;
  const totalSMP = allSchools.filter(function (s) { return s.education_level === "SMP"; }).length;
  const totalSMA = allSchools.filter(function (s) { return s.education_level === "SMA"; }).length;

  document.getElementById("heroTotalSchools").textContent = allSchools.length;
  document.getElementById("heroTotalDistricts").textContent = districts.length;
  document.getElementById("countSD").textContent = totalSD + " Sekolah";
  document.getElementById("countSMP").textContent = totalSMP + " Sekolah";
  document.getElementById("countSMA").textContent = totalSMA + " Sekolah";
}

/* ==========================================================================
   BAGIAN 7: PENCARIAN, FILTER KOMBINASI, DAN SORTING
   ========================================================================== */
function getFilteredSchools() {
  const keyword = document.getElementById("searchInput").value.trim().toLowerCase();
  const selectedLevel = document.getElementById("filterLevel").value;
  const selectedStatus = document.getElementById("filterStatus").value;
  const selectedCurriculum = document.getElementById("filterCurriculum").value;
  const selectedAccreditation = document.getElementById("filterAccreditation").value;
  const selectedDistrict = document.getElementById("filterDistrict").value;
  const selectedFee = document.getElementById("filterFee").value;
  const sortBy = document.getElementById("sortSelect").value;

  // Filter semua kriteria secara bersamaan
  const filtered = allSchools.filter(function (school) {
    const matchKeyword =
      keyword === "" ||
      school.school_name.toLowerCase().indexOf(keyword) !== -1 ||
      school.district.toLowerCase().indexOf(keyword) !== -1 ||
      school.address.toLowerCase().indexOf(keyword) !== -1;

    const matchLevel = selectedLevel === "" || school.education_level === selectedLevel;
    const matchStatus = selectedStatus === "" || school.school_status === selectedStatus;
    const matchCurriculum = selectedCurriculum === "" || school.curriculum === selectedCurriculum;

    let matchAccreditation = true;
    if (selectedAccreditation !== "") {
      if (selectedAccreditation === "Belum terakreditasi / Informasi belum tersedia") {
        matchAccreditation =
          school.accreditation !== "A" &&
          school.accreditation !== "B" &&
          school.accreditation !== "C";
      } else {
        matchAccreditation = school.accreditation === selectedAccreditation;
      }
    }

    const matchDistrict = selectedDistrict === "" || school.district === selectedDistrict;
    const matchFee = selectedFee === "" || school.fee_category === selectedFee;

    return (
      matchKeyword &&
      matchLevel &&
      matchStatus &&
      matchCurriculum &&
      matchAccreditation &&
      matchDistrict &&
      matchFee
    );
  });

  // Sorting sederhana
  const sorted = filtered.slice();
  if (sortBy === "name-asc") {
    sorted.sort(function (a, b) {
      return a.school_name.localeCompare(b.school_name);
    });
  } else if (sortBy === "name-desc") {
    sorted.sort(function (a, b) {
      return b.school_name.localeCompare(a.school_name);
    });
  } else if (sortBy === "accreditation") {
    sorted.sort(function (a, b) {
      return getAccreditationRank(a.accreditation) - getAccreditationRank(b.accreditation);
    });
  }

  return sorted;
}

// Membuat elemen kartu sekolah (dipakai di Direktori, Rekomendasi, dan Favorit)
function createSchoolCardElement(school, matchNote) {
  const card = document.createElement("article");
  card.className = "school-card";

  const favActive = isFavorite(school.school_id);
  const compareActive = isCompared(school.school_id);
  const statusClass = school.school_status === "Negeri" ? "tag-status-negeri" : "tag-status-swasta";
  const accreditationLabel =
    school.accreditation === "A" || school.accreditation === "B" || school.accreditation === "C"
      ? "Akreditasi " + school.accreditation
      : "Akreditasi: Belum tersedia";

  const matchBadgeHtml = matchNote
    ? '<span class="rec-match-badge">' + matchNote + "</span>"
    : "";

  const illustrationBadgeHtml = school.is_illustration
    ? '<span class="card-badge-illustration">Foto Ilustrasi</span>'
    : "";

  const imageAltText = school.is_illustration
    ? "Ilustrasi pendidikan untuk " + school.school_name
    : "Foto " + school.school_name;

  card.innerHTML =
    '<div class="school-card-media">' +
    '<img src="' + getSchoolImage(school) + '" alt="' + imageAltText + '" loading="lazy" referrerpolicy="no-referrer">' +
    '<span class="card-badge-level">' + school.education_level + "</span>" +
    '<span class="card-badge-accreditation">' + accreditationLabel + "</span>" +
    illustrationBadgeHtml +
    "</div>" +
    '<div class="school-card-body">' +
    matchBadgeHtml +
    '<div class="card-tags">' +
    '<span class="tag ' + statusClass + '">' + school.school_status + "</span>" +
    '<span class="tag tag-curriculum">' + school.curriculum + "</span>" +
    "</div>" +
    '<h3 class="school-card-title">' + school.school_name + "</h3>" +
    '<ul class="school-meta-list">' +
    '<li><span class="meta-label">Lokasi:</span> Kec. ' + school.district + ", Kota Medan</li>" +
    '<li><span class="meta-label">Biaya:</span> ' + safeText(school.tuition_fee) + "</li>" +
    "</ul>" +
    '<div class="school-card-actions">' +
    '<button type="button" class="btn btn-primary btn-sm btn-detail" data-action="detail" data-id="' + school.school_id + '">Lihat Detail</button>' +
    '<button type="button" class="btn-icon-action ' + (favActive ? "active-fav" : "") + '" data-action="favorite" data-id="' + school.school_id + '" aria-label="Favorit ' + school.school_name + '" title="Simpan ke Favorit">' +
    (favActive ? "♥" : "♡") + " Favorit" +
    "</button>" +
    '<button type="button" class="btn-icon-action ' + (compareActive ? "active-compare" : "") + '" data-action="compare" data-id="' + school.school_id + '" aria-label="Bandingkan ' + school.school_name + '" title="Bandingkan Sekolah">' +
    (compareActive ? "✓" : "+") + " Bandingkan" +
    "</button>" +
    "</div>" +
    "</div>";

  // Fallback jika URL gambar gagal dimuat (otomatis tampilkan placeholder pastel blue)
  const imgEl = card.querySelector("img");
  attachImageFallback(imgEl, createSchoolBannerImage(school));

  // Event tombol Lihat Detail, Favorit, dan Bandingkan
  card.querySelector('[data-action="detail"]').addEventListener("click", function () {
    openSchoolDetailModal(school.school_id);
  });

  card.querySelector('[data-action="favorite"]').addEventListener("click", function () {
    toggleFavorite(school.school_id);
  });

  card.querySelector('[data-action="compare"]').addEventListener("click", function () {
    toggleCompare(school.school_id);
  });

  return card;
}

// Render daftar sekolah utama dengan transisi halus
function renderCurrentDirectory(withTransition) {
  const gridEl = document.getElementById("schoolGrid");
  const emptyStateEl = document.getElementById("emptyState");
  const summaryEl = document.getElementById("resultSummary");
  const schools = getFilteredSchools();

  function updateGrid() {
    gridEl.innerHTML = "";
    summaryEl.innerHTML =
      "Menampilkan <strong>" + schools.length + "</strong> dari <strong>" + allSchools.length + "</strong> sekolah di Kota Medan";

    if (schools.length === 0) {
      emptyStateEl.classList.remove("hidden");
    } else {
      emptyStateEl.classList.add("hidden");
      schools.forEach(function (school) {
        gridEl.appendChild(createSchoolCardElement(school, ""));
      });
    }

    gridEl.classList.remove("filtering");
  }

  if (withTransition) {
    gridEl.classList.add("filtering");
    setTimeout(updateGrid, 140);
  } else {
    updateGrid();
  }
}

// Mengatur ulang seluruh filter ke kondisi awal
function resetAllFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("heroSearchInput").value = "";
  document.getElementById("filterLevel").value = "";
  document.getElementById("filterStatus").value = "";
  document.getElementById("filterCurriculum").value = "";
  document.getElementById("filterAccreditation").value = "";
  document.getElementById("filterDistrict").value = "";
  document.getElementById("filterFee").value = "";
  document.getElementById("sortSelect").value = "default";

  renderCurrentDirectory(true);
  showToast("Semua filter telah diatur ulang.");
}

// Memilih jenjang tertentu dan langsung scroll ke daftar sekolah
function jumpToLevel(level) {
  document.getElementById("searchInput").value = "";
  document.getElementById("filterStatus").value = "";
  document.getElementById("filterCurriculum").value = "";
  document.getElementById("filterAccreditation").value = "";
  document.getElementById("filterDistrict").value = "";
  document.getElementById("filterFee").value = "";
  document.getElementById("filterLevel").value = level;

  renderCurrentDirectory(true);

  const directoryEl = document.getElementById("cari-sekolah");
  if (directoryEl) {
    directoryEl.scrollIntoView({ behavior: "smooth" });
  }
}

/* ==========================================================================
   BAGIAN 8: MODAL DETAIL SEKOLAH
   ========================================================================== */
function renderListOrFallback(items) {
  if (!items || items.length === 0) {
    return "<p>Informasi belum tersedia</p>";
  }
  let html = '<ul class="detail-bullet-list">';
  items.forEach(function (item) {
    html += "<li>" + item + "</li>";
  });
  html += "</ul>";
  return html;
}

function renderFacilitiesBadges(items) {
  if (!items || items.length === 0) {
    return "<p>Informasi belum tersedia</p>";
  }
  let html = '<div class="compare-facility-list">';
  items.forEach(function (item) {
    html += '<span class="facility-pill">' + item + "</span>";
  });
  html += "</div>";
  return html;
}

function openSchoolDetailModal(schoolId) {
  const school = findSchoolById(schoolId);
  if (!school) return;

  const modalEl = document.getElementById("schoolModal");
  const modalBodyEl = document.getElementById("modalBody");
  const favActive = isFavorite(school.school_id);
  const compareActive = isCompared(school.school_id);
  const statusClass = school.school_status === "Negeri" ? "tag-status-negeri" : "tag-status-swasta";

  let websiteHtml = "Informasi belum tersedia";
  if (school.website && school.website.indexOf("http") === 0) {
    websiteHtml =
      '<a href="' + school.website + '" target="_blank" rel="noopener noreferrer" class="modal-link">' +
      school.website +
      "</a>";
  }

  let sourceHtml = "Informasi belum tersedia";
  if (school.source_url && school.source_url.indexOf("http") === 0) {
    sourceHtml =
      '<a href="' + school.source_url + '" target="_blank" rel="noopener noreferrer" class="modal-link">' +
      school.source_url +
      "</a>";
  }

  const modalIllustrationNote = school.is_illustration
    ? '<p class="modal-image-note">Catatan: Gambar di atas merupakan foto ilustrasi bertema pendidikan, bukan foto asli gedung sekolah.</p>'
    : "";

  const modalAltText = school.is_illustration
    ? "Ilustrasi pendidikan untuk " + school.school_name
    : "Foto " + school.school_name;

  modalBodyEl.innerHTML =
    '<div class="modal-hero">' +
    '<img src="' + getSchoolImage(school) + '" alt="' + modalAltText + '" referrerpolicy="no-referrer">' +
    "</div>" +
    '<div class="modal-content" data-modal-school-id="' + school.school_id + '">' +
    modalIllustrationNote +
    '<div class="modal-header-block">' +
    '<div class="card-tags">' +
    '<span class="tag tag-status-negeri">' + school.education_level + "</span>" +
    '<span class="tag ' + statusClass + '">' + school.school_status + "</span>" +
    '<span class="tag tag-curriculum">' + school.curriculum + "</span>" +
    "</div>" +
    '<h2 id="modalSchoolName">' + school.school_name + "</h2>" +
    '<p class="modal-npsn">NPSN: ' + safeText(school.npsn) + "</p>" +
    "</div>" +
    '<p class="modal-description">' + safeText(school.description) + "</p>" +
    '<div class="modal-info-grid">' +
    '<div class="info-box"><span class="info-box-label">Jenjang Pendidikan</span><span class="info-box-value">' + school.education_level + "</span></div>" +
    '<div class="info-box"><span class="info-box-label">Status Sekolah</span><span class="info-box-value">' + school.school_status + "</span></div>" +
    '<div class="info-box"><span class="info-box-label">Kurikulum</span><span class="info-box-value">' + school.curriculum + "</span></div>" +
    '<div class="info-box"><span class="info-box-label">Akreditasi</span><span class="info-box-value">' + safeText(school.accreditation) + "</span></div>" +
    '<div class="info-box"><span class="info-box-label">Kecamatan</span><span class="info-box-value">Kec. ' + safeText(school.district) + ", Kota Medan</span></div>" +
    '<div class="info-box"><span class="info-box-label">Biaya Pendidikan</span><span class="info-box-value">' + safeText(school.tuition_fee) + "</span></div>" +
    "</div>" +
    '<div class="modal-detail-section"><h3>Alamat Lengkap</h3><p>' + safeText(school.address) + "</p></div>" +
    '<div class="modal-detail-section"><h3>Fasilitas Sekolah</h3>' + renderFacilitiesBadges(school.facilities) + "</div>" +
    '<div class="modal-detail-section"><h3>Program Unggulan</h3>' + renderListOrFallback(school.featured_programs) + "</div>" +
    '<div class="modal-detail-section"><h3>Prestasi Sekolah</h3>' + renderListOrFallback(school.achievements) + "</div>" +
    '<div class="modal-detail-section"><h3>Informasi Pendaftaran</h3><p>' + safeText(school.registration_info) + "</p></div>" +
    '<div class="modal-detail-section"><h3>Website / Kontak Resmi</h3><p>' + websiteHtml + "</p></div>" +
    '<div class="modal-detail-section"><h3>Sumber Referensi Data</h3><p>' + sourceHtml + "</p></div>" +
    '<div class="modal-actions">' +
    '<button type="button" class="btn btn-outline" id="modalFavBtn">' + (favActive ? "♥ Tersimpan di Favorit" : "♡ Tambah ke Favorit") + "</button>" +
    '<button type="button" class="btn btn-primary" id="modalCompareBtn">' + (compareActive ? "✓ Ada di Perbandingan" : "+ Bandingkan Sekolah") + "</button>" +
    "</div>" +
    "</div>";

  // Fallback gambar di modal jika URL gagal dimuat
  const modalImg = modalBodyEl.querySelector("img");
  attachImageFallback(modalImg, createSchoolBannerImage(school));

  // Event tombol di dalam modal
  document.getElementById("modalFavBtn").addEventListener("click", function () {
    toggleFavorite(school.school_id);
  });

  document.getElementById("modalCompareBtn").addEventListener("click", function () {
    toggleCompare(school.school_id);
  });

  modalEl.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function refreshOpenModalActions(schoolId) {
  const modalContent = document.querySelector("[data-modal-school-id]");
  if (!modalContent || modalContent.getAttribute("data-modal-school-id") !== schoolId) {
    return;
  }
  const favBtn = document.getElementById("modalFavBtn");
  const compareBtn = document.getElementById("modalCompareBtn");

  if (favBtn) {
    favBtn.textContent = isFavorite(schoolId) ? "♥ Tersimpan di Favorit" : "♡ Tambah ke Favorit";
  }
  if (compareBtn) {
    compareBtn.textContent = isCompared(schoolId) ? "✓ Ada di Perbandingan" : "+ Bandingkan Sekolah";
  }
}

function closeSchoolDetailModal() {
  document.getElementById("schoolModal").classList.add("hidden");
  document.body.style.overflow = "";
}

/* ==========================================================================
   BAGIAN 9: FITUR REKOMENDASI SEKOLAH (LOGIKA PENCOCOKAN SEDERHANA)
   ========================================================================== */
function handleRecommendationSubmit(event) {
  event.preventDefault();

  const prefLevel = document.getElementById("recLevel").value;
  const prefStatus = document.getElementById("recStatus").value;
  const prefCurriculum = document.getElementById("recCurriculum").value;
  const prefDistrict = document.getElementById("recDistrict").value;
  const prefFee = document.getElementById("recFee").value;
  const prefFacility = document.getElementById("recFacility").value.toLowerCase();

  // Langkah 1: Cocokkan kriteria utama yang dipilih pengguna
  const matchedResults = [];

  allSchools.forEach(function (school) {
    // Filter wajib jika pengguna memilih preferensi tertentu
    if (prefLevel !== "" && school.education_level !== prefLevel) return;
    if (prefStatus !== "" && school.school_status !== prefStatus) return;
    if (prefCurriculum !== "" && school.curriculum !== prefCurriculum) return;
    if (prefDistrict !== "" && school.district !== prefDistrict) return;
    if (prefFee !== "" && school.fee_category !== prefFee) return;

    // Cek kecocokan fasilitas yang diutamakan
    let facilityMatched = true;
    if (prefFacility !== "") {
      facilityMatched = false;
      school.facilities.forEach(function (facilityItem) {
        if (facilityItem.toLowerCase().indexOf(prefFacility) !== -1) {
          facilityMatched = true;
        }
      });
    }

    if (!facilityMatched) return;

    // Hitung skor sederhana untuk mengurutkan hasil rekomendasi terbaik
    let score = 0;
    const reasons = [];

    if (prefLevel !== "") {
      score += 2;
      reasons.push("Jenjang " + school.education_level);
    }
    if (prefStatus !== "") {
      score += 2;
      reasons.push("Status " + school.school_status);
    }
    if (prefCurriculum !== "") {
      score += 2;
      reasons.push("Kurikulum " + school.curriculum);
    }
    if (prefDistrict !== "") {
      score += 2;
      reasons.push("Kec. " + school.district);
    }
    if (prefFee !== "") {
      score += 2;
      reasons.push("Biaya " + school.fee_category);
    }
    if (prefFacility !== "") {
      score += 3;
      reasons.push("Memiliki fasilitas pilihan");
    }
    if (school.accreditation === "A") {
      score += 1;
    }

    matchedResults.push({
      school: school,
      score: score,
      reasonText: reasons.length > 0 ? "Cocok: " + reasons.slice(0, 3).join(" • ") : "Rekomendasi terverifikasi di Medan"
    });
  });

  // Urutkan berdasarkan skor tertinggi lalu akreditasi terbaik
  matchedResults.sort(function (a, b) {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return getAccreditationRank(a.school.accreditation) - getAccreditationRank(b.school.accreditation);
  });

  lastRecommendationResults = matchedResults;
  renderRecommendationResults(matchedResults);
}

function renderRecommendationResults(results) {
  const container = document.getElementById("recommendationResults");
  container.innerHTML = "";

  if (results.length === 0) {
    container.innerHTML =
      '<div class="empty-state">' +
      '<div class="empty-icon" aria-hidden="true">💡</div>' +
      "<h3>Belum ada sekolah yang sesuai dengan seluruh pilihanmu</h3>" +
      "<p>Beberapa sekolah belum mempublikasikan rincian biaya atau fasilitas lengkap secara daring. Coba longgarkan pilihan kecamatan, biaya, atau fasilitas agar pilihan sekolah lebih luas.</p>" +
      '<button type="button" class="btn btn-primary" id="recTryAgainBtn">Atur Ulang Preferensi</button>' +
      "</div>";

    document.getElementById("recTryAgainBtn").addEventListener("click", resetRecommendationForm);
    return;
  }

  // Tampilkan maksimal 6 rekomendasi terbaik
  const topResults = results.slice(0, 6);

  const header = document.createElement("div");
  header.className = "rec-results-header";
  header.innerHTML =
    "<h3>Rekomendasi Sekolah Untukmu (" + topResults.length + " dari " + results.length + " cocok)</h3>" +
    '<p class="result-summary">Klik <strong>Lihat Detail</strong> atau <strong>Bandingkan</strong> untuk meninjau lebih lanjut.</p>';
  container.appendChild(header);

  const grid = document.createElement("div");
  grid.className = "school-grid";

  topResults.forEach(function (item) {
    grid.appendChild(createSchoolCardElement(item.school, item.reasonText));
  });

  container.appendChild(grid);
}

function resetRecommendationForm() {
  lastRecommendationResults = null;
  document.getElementById("recommendationForm").reset();
  const container = document.getElementById("recommendationResults");
  container.innerHTML =
    '<div class="rec-placeholder">' +
    '<span class="rec-placeholder-icon" aria-hidden="true">✨</span>' +
    "<h3>Siap Mencari Sekolah Idealmu?</h3>" +
    "<p>Pilih beberapa kriteria pada formulir di atas lalu tekan <strong>Cari Rekomendasi Sekolah</strong> untuk melihat daftar sekolah Kota Medan yang paling sesuai.</p>" +
    "</div>";
}

/* ==========================================================================
   BAGIAN 10: RENDER TABEL PERBANDINGAN & DAFTAR FAVORIT
   ========================================================================== */
function updateCompareUI() {
  const compareContainer = document.getElementById("compareContainer");
  const navCompareCount = document.getElementById("navCompareCount");
  const clearCompareBtn = document.getElementById("clearCompareBtn");
  const compareDock = document.getElementById("compareDock");
  const compareDockText = document.getElementById("compareDockText");

  navCompareCount.textContent = compareIds.length;

  // Atur visibilitas bilah melayang (compare dock)
  if (compareIds.length > 0) {
    compareDock.classList.remove("hidden");
    compareDockText.textContent = compareIds.length + "/3 sekolah dipilih untuk dibandingkan";
    clearCompareBtn.classList.remove("hidden");
  } else {
    compareDock.classList.add("hidden");
    clearCompareBtn.classList.add("hidden");
  }

  // Ambil objek sekolah yang dipilih
  const comparedSchools = [];
  compareIds.forEach(function (id) {
    const found = findSchoolById(id);
    if (found) comparedSchools.push(found);
  });

  if (comparedSchools.length === 0) {
    compareContainer.innerHTML =
      '<div class="empty-state">' +
      '<div class="empty-icon" aria-hidden="true">⚖️</div>' +
      "<h3>Belum ada sekolah yang dibandingkan</h3>" +
      '<p>Tekan tombol <strong>+ Bandingkan</strong> pada kartu sekolah (maksimal 3 sekolah) untuk melihat tabel perbandingan di sini.</p>' +
      '<a href="#cari-sekolah" class="btn btn-soft">Pilih Sekolah Sekarang</a>' +
      "</div>";
    return;
  }

  // Bangun tabel perbandingan
  let headerCells = "<th>Aspek Perbandingan</th>";
  comparedSchools.forEach(function (school) {
    headerCells +=
      "<th>" +
      '<div class="compare-col-header">' +
      "<span>" + school.school_name + "</span>" +
      '<button type="button" class="compare-remove-btn" data-remove-compare="' + school.school_id + '" aria-label="Hapus ' + school.school_name + '">&times;</button>' +
      "</div>" +
      "</th>";
  });

  function buildRow(label, renderCellFn) {
    let rowHtml = "<tr><th>" + label + "</th>";
    comparedSchools.forEach(function (school) {
      rowHtml += "<td>" + renderCellFn(school) + "</td>";
    });
    rowHtml += "</tr>";
    return rowHtml;
  }

  let tableBody = "";
  tableBody += buildRow("Jenjang", function (s) { return s.education_level; });
  tableBody += buildRow("Status", function (s) { return s.school_status; });
  tableBody += buildRow("Kurikulum", function (s) { return s.curriculum; });
  tableBody += buildRow("Akreditasi", function (s) { return safeText(s.accreditation); });
  tableBody += buildRow("Biaya Pendidikan", function (s) { return safeText(s.tuition_fee); });
  tableBody += buildRow("Fasilitas", function (s) {
    if (!s.facilities || s.facilities.length === 0) {
      return "Informasi belum tersedia";
    }
    return renderFacilitiesBadges(s.facilities);
  });
  tableBody += buildRow("Lokasi", function (s) {
    return "<strong>Kec. " + s.district + "</strong><br>" + safeText(s.address);
  });

  compareContainer.innerHTML =
    '<div class="compare-table-wrap">' +
    '<table class="compare-table">' +
    "<thead><tr>" + headerCells + "</tr></thead>" +
    "<tbody>" + tableBody + "</tbody>" +
    "</table>" +
    "</div>";

  // Event tombol hapus per kolom sekolah
  const removeButtons = compareContainer.querySelectorAll("[data-remove-compare]");
  removeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetId = btn.getAttribute("data-remove-compare");
      toggleCompare(targetId);
    });
  });
}

function updateFavoriteUI() {
  const favoriteContainer = document.getElementById("favoriteContainer");
  const navFavoriteCount = document.getElementById("navFavoriteCount");
  const clearFavoriteBtn = document.getElementById("clearFavoriteBtn");

  // Pastikan hanya ID sekolah yang valid
  const favoriteSchools = [];
  favoriteIds.forEach(function (id) {
    const found = findSchoolById(id);
    if (found) favoriteSchools.push(found);
  });

  navFavoriteCount.textContent = favoriteSchools.length;

  if (favoriteSchools.length === 0) {
    clearFavoriteBtn.classList.add("hidden");
    favoriteContainer.innerHTML =
      '<div class="empty-state">' +
      '<div class="empty-icon" aria-hidden="true">♡</div>' +
      "<h3>Belum ada sekolah favorit tersimpan</h3>" +
      '<p>Tekan tombol <strong>♡ Favorit</strong> pada sekolah yang kamu sukai agar mudah ditemukan kembali kapan saja.</p>' +
      '<a href="#cari-sekolah" class="btn btn-soft">Jelajahi Sekolah Medan</a>' +
      "</div>";
    return;
  }

  clearFavoriteBtn.classList.remove("hidden");
  favoriteContainer.innerHTML = "";

  const grid = document.createElement("div");
  grid.className = "school-grid";
  favoriteSchools.forEach(function (school) {
    grid.appendChild(createSchoolCardElement(school, ""));
  });
  favoriteContainer.appendChild(grid);
}

/* ==========================================================================
   BAGIAN 11: NAVBAR RESPONSIVE & ANIMASI SCROLL REVEAL
   ========================================================================== */
function setupNavbarAndAnimations() {
  const navbar = document.getElementById("navbar");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");
  const allNavItems = navLinks.querySelectorAll("a");

  // Toggle hamburger menu di mobile
  hamburgerBtn.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    hamburgerBtn.classList.toggle("open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Tutup menu mobile otomatis setelah klik salah satu link
  allNavItems.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      hamburgerBtn.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Bayangan lembut pada navbar saat halaman di-scroll
  window.addEventListener("scroll", function () {
    if (window.scrollY > 12) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Animasi slide-up halus saat section terlihat di layar
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add("visible");
    });
  }
}

/* ==========================================================================
   BAGIAN 12: MENDAFTARKAN SEMUA EVENT LISTENER & INISIALISASI APLIKASI
   ========================================================================== */
function setupEventListeners() {
  // 1. Pencarian dari Hero Section
  document.getElementById("heroSearchForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const heroKeyword = document.getElementById("heroSearchInput").value.trim();
    document.getElementById("searchInput").value = heroKeyword;
    renderCurrentDirectory(true);
    document.getElementById("cari-sekolah").scrollIntoView({ behavior: "smooth" });
  });

  // 2. Shortcut SD, SMP, SMA di Hero
  const shortcutButtons = document.querySelectorAll(".shortcut-chip[data-level]");
  shortcutButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      jumpToLevel(btn.getAttribute("data-level"));
    });
  });

  // 3. Kartu Kategori SD, SMP, SMA
  const categoryCards = document.querySelectorAll(".category-card[data-category-level]");
  categoryCards.forEach(function (card) {
    card.addEventListener("click", function () {
      jumpToLevel(card.getAttribute("data-category-level"));
    });
  });

  // 4. Link jenjang di Footer
  const footerLevelLinks = document.querySelectorAll(".footer-level-link[data-level]");
  footerLevelLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      jumpToLevel(link.getAttribute("data-level"));
    });
  });

  // 5. Input pencarian & seluruh dropdown filter + sorting
  document.getElementById("searchInput").addEventListener("input", function () {
    renderCurrentDirectory(false);
  });

  const filterSelectIds = [
    "filterLevel",
    "filterStatus",
    "filterCurriculum",
    "filterAccreditation",
    "filterDistrict",
    "filterFee",
    "sortSelect"
  ];

  filterSelectIds.forEach(function (selectId) {
    document.getElementById(selectId).addEventListener("change", function () {
      renderCurrentDirectory(true);
    });
  });

  // 6. Tombol Reset Filter
  document.getElementById("resetFilterBtn").addEventListener("click", resetAllFilters);
  document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);

  // 7. Formulir Rekomendasi Sekolah
  document.getElementById("recommendationForm").addEventListener("submit", handleRecommendationSubmit);
  document.getElementById("resetRecBtn").addEventListener("click", resetRecommendationForm);

  // 8. Tombol hapus perbandingan & favorit
  document.getElementById("clearCompareBtn").addEventListener("click", clearAllCompare);
  document.getElementById("dockClearBtn").addEventListener("click", clearAllCompare);
  document.getElementById("clearFavoriteBtn").addEventListener("click", clearAllFavorites);

  // 9. Tutup Modal Detail Sekolah (tombol X, klik luar area modal, dan tombol Escape)
  document.getElementById("modalCloseBtn").addEventListener("click", closeSchoolDetailModal);
  document.getElementById("schoolModal").addEventListener("click", function (event) {
    if (event.target === document.getElementById("schoolModal")) {
      closeSchoolDetailModal();
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeSchoolDetailModal();
    }
  });
}

// Menjalankan aplikasi setelah seluruh elemen HTML siap
document.addEventListener("DOMContentLoaded", function () {
  setupHeroImageFallback();
  setupNavbarAndAnimations();
  setupEventListeners();

  // Muat data sekolah (dummy data saat ini, atau API backend di kemudian hari)
  loadSchoolData(function (schools) {
    allSchools = schools;
    populateDistrictSelects();
    renderCurrentDirectory(false);
    updateCompareUI();
    updateFavoriteUI();
  });
});
