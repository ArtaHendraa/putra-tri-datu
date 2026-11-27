// Konten mockup. Angka, linimasa dan proyek (kecuali Villa Daun Lebar) masih ilustrasi
// sampai data asli dari klien masuk.

export const company = {
  name: "PT Putra Tri Datu",
  short: "Putra Tri Datu",
  tagline: "Wood & Bamboo Construction Specialist",
  address: "Blahbatuh, Gianyar, Bali — Indonesia",
  phone: "+62 813-3757-6373",
  phoneHref: "tel:+6281337576373",
  whatsapp: "https://wa.me/6281337576373",
  email: "info@putratridatu.com",
  socials: [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};

export const nav = [
  { label: "Studio", href: "/studio" },
  { label: "Proyek", href: "/proyek" },
  { label: "FAQ", href: "/faq" },
  { label: "Kontak", href: "/kontak" },
];

export const stats = [
  { value: 120, suffix: "+", label: "Bangunan selesai" },
  { value: 18000, suffix: "", label: "m² terbangun" },
  { value: 900, suffix: "", label: "Ton CO₂ tersimpan" },
  { value: 15, suffix: "", label: "Tahun pengalaman" },
];

export const pillars = [
  {
    title: "Kerajinan",
    text: "Setiap sambungan dikerjakan tukang bambu dari Belega, desa yang menekuni bambu turun-temurun. Keahlian tangan adalah inti pekerjaan kami.",
  },
  {
    title: "Rekayasa",
    text: "Struktur dihitung dan dimodelkan dalam 3D sebelum dibangun, termasuk bentang, beban angin dan gempa, agar aman dan sesuai regulasi.",
  },
  {
    title: "Keberlanjutan",
    text: "Bambu tumbuh cepat, dipanen tanpa mematikan rumpun dan menyimpan karbon. Kami memilih, mengawetkan dan merawatnya agar bertahan lama.",
  },
];

export const services = [
  "Konsultasi & rekayasa struktur",
  "Desain detail, model 3D & maket",
  "Pengadaan & pengawetan bambu",
  "Konstruksi struktur bambu & kayu",
  "Atap alang-alang, sirap & bambu",
  "Furnitur & elemen interior",
  "Inspeksi & kontrak perawatan",
];

export const process = [
  {
    title: "Konsultasi & estimasi awal",
    text: "Kami mempelajari gambar arsitek, lokasi dan anggaran untuk menyusun estimasi awal serta jadwal.",
    time: "1–2 minggu",
  },
  {
    title: "Desain arsitektur",
    text: "Dikerjakan arsitek Anda atau arsitek mitra kami, dengan masukan teknis dari tim bambu sejak awal.",
    time: "1–6 bulan",
  },
  {
    title: "Studi struktur & maket",
    text: "Perhitungan struktur, model 3D dan maket skala kecil. Penawaran final diberikan di tahap ini.",
    time: "2 minggu–4 bulan",
  },
  {
    title: "Kontrak & persiapan material",
    text: "Setelah kontrak dan uang muka, bambu diseleksi, diawetkan dan tim disiapkan.",
    time: "1–2 bulan",
  },
  {
    title: "Konstruksi di lokasi",
    text: "Kolom, rangka atap, penutup atap lalu finishing. Fondasi dan MEP dikoordinasikan dengan kontraktor.",
    time: "1–6 bulan",
  },
  {
    title: "Serah terima",
    text: "Inspeksi bersama, dokumentasi dan panduan perawatan diserahkan kepada pemilik.",
    time: "1 minggu",
  },
  {
    title: "Perawatan",
    text: "Inspeksi berkala sebelum dan sesudah musim hujan agar struktur tetap prima.",
    time: "Berkelanjutan",
  },
];

// Spesifikasi umum per jenis (diameter dalam cm, tinggi dalam m) — perlu dikonfirmasi klien.
export const species = [
  {
    name: "Petung",
    latin: "Dendrocalamus asper",
    text: "Batang besar dengan dinding tebal. Paling kuat untuk menahan beban utama.",
    role: "Struktur",
    use: "Kolom & balok utama",
    diameter: [8, 20],
    height: 30,
    tone: 2,
  },
  {
    name: "Tali",
    latin: "Gigantochloa apus",
    text: "Lentur, ringan dan mudah dibelah. Cocok untuk rangka atap dan ikatan.",
    role: "Atap",
    use: "Usuk, reng & rangka atap",
    diameter: [4, 10],
    height: 20,
    tone: 1,
  },
  {
    name: "Hitam",
    latin: "Gigantochloa atroviolacea",
    text: "Kulit ungu kehitaman alami, dipilih untuk tampilan tanpa pewarna.",
    role: "Finishing",
    use: "Finishing & elemen dekoratif",
    diameter: [6, 10],
    height: 15,
    tone: 3,
  },
];

export const downloads = [
  { title: "Company Profile 2026", meta: "PDF · 12 MB" },
  { title: "Katalog Bambu", meta: "PDF · 8 MB" },
  { title: "Solusi Atap", meta: "PDF · 6 MB" },
  { title: "Material & Finishing", meta: "PDF · 9 MB" },
];

export const categories = [
  { id: "hunian", label: "Hunian" },
  { id: "hospitality", label: "Hospitality" },
  { id: "wellness", label: "Wellness" },
  { id: "pendidikan", label: "Pendidikan" },
  { id: "komersial", label: "Komersial" },
  { id: "industri", label: "Industri" },
];

export type Project = {
  slug: string;
  name: string;
  year: number;
  type: string;
  category: string;
  location: string;
  area: number;
  architect: string;
  material: string;
  scope: string;
  summary: string;
  approach: string;
  tone: number;
};

export const projects: Project[] = [
  {
    slug: "villa-daun-lebar",
    name: "Villa Daun Lebar",
    year: 2019,
    type: "Villa",
    category: "hunian",
    location: "Belega, Gianyar",
    area: 240,
    architect: "—",
    material: "Petung, Tali",
    scope: "Struktur, atap, finishing",
    summary: "Villa keluarga di tepi sungai dengan atap lebar yang melindungi struktur bambu dari hujan dan matahari langsung.",
    approach: "Kolom petung berdiri di atas umpak batu, sedangkan rangka atap tali dirakit di workshop lalu dipasang bertahap di lokasi.",
    tone: 0,
  },
  {
    slug: "wantilan-ubud",
    name: "Wantilan Ubud",
    year: 2023,
    type: "Ruang serbaguna",
    category: "komersial",
    location: "Ubud, Gianyar",
    area: 320,
    architect: "Arsitek mitra",
    material: "Petung",
    scope: "Studi struktur, konstruksi",
    summary: "Ruang terbuka bertingkat atap dua yang menafsirkan ulang wantilan tradisional dengan bentang bebas kolom.",
    approach: "Bentang 16 meter dicapai dengan rangka petung berlapis, diuji lewat maket skala 1:20 sebelum produksi.",
    tone: 1,
  },
  {
    slug: "shala-canggu",
    name: "Shala Canggu",
    year: 2024,
    type: "Yoga shala",
    category: "wellness",
    location: "Canggu, Badung",
    area: 180,
    architect: "Arsitek mitra",
    material: "Petung, Hitam",
    scope: "Struktur, atap alang-alang",
    summary: "Shala yoga dengan lantai kayu yang terangkat dan atap alang-alang tebal untuk kesejukan alami.",
    approach: "Kubah atap disusun dari bilah tali yang dilengkungkan, sedangkan kolom petung dibiarkan terekspos.",
    tone: 2,
  },
  {
    slug: "restoran-tepi-sawah",
    name: "Restoran Tepi Sawah",
    year: 2022,
    type: "Restoran",
    category: "hospitality",
    location: "Tabanan",
    area: 410,
    architect: "Arsitek mitra",
    material: "Petung, Tali",
    scope: "Desain detail, konstruksi",
    summary: "Restoran terbuka menghadap sawah terasering, dengan atap berlapis yang mengikuti kontur lahan.",
    approach: "Tiga modul atap dibangun berurutan supaya dapur bisa beroperasi lebih awal.",
    tone: 3,
  },
  {
    slug: "paviliun-belajar-sidemen",
    name: "Paviliun Belajar Sidemen",
    year: 2021,
    type: "Sekolah",
    category: "pendidikan",
    location: "Sidemen, Karangasem",
    area: 150,
    architect: "—",
    material: "Tali",
    scope: "Struktur, furnitur",
    summary: "Ruang belajar terbuka untuk anak-anak desa, lengkap dengan meja dan bangku bambu buatan workshop kami.",
    approach: "Material ringan dan sambungan sederhana memudahkan perawatan oleh komunitas setempat.",
    tone: 0,
  },
  {
    slug: "lobi-resort-senggigi",
    name: "Lobi Resort Senggigi",
    year: 2025,
    type: "Lobi",
    category: "hospitality",
    location: "Senggigi, Lombok",
    area: 520,
    architect: "Arsitek mitra",
    material: "Petung, Hitam",
    scope: "Studi struktur, konstruksi",
    summary: "Lobi resort dengan atap berbentuk daun yang menjadi penanda kedatangan tamu.",
    approach: "Elemen struktur diproduksi di Blahbatuh, dikirim per modul dan dirakit oleh tim kami di Lombok.",
    tone: 1,
  },
  {
    slug: "workshop-blahbatuh",
    name: "Workshop Blahbatuh",
    year: 2020,
    type: "Workshop",
    category: "industri",
    location: "Blahbatuh, Gianyar",
    area: 600,
    architect: "—",
    material: "Petung",
    scope: "Desain, konstruksi",
    summary: "Workshop dan area pengawetan kami sendiri, tempat bambu diseleksi, direndam dan dirakit.",
    approach: "Rangka portal petung berulang dengan atap seng untuk ruang kerja lebar dan terang.",
    tone: 2,
  },
  {
    slug: "rumah-kayu-sanur",
    name: "Rumah Kayu Sanur",
    year: 2024,
    type: "Rumah tinggal",
    category: "hunian",
    location: "Sanur, Denpasar",
    area: 210,
    architect: "Arsitek mitra",
    material: "Kayu, Petung",
    scope: "Struktur, atap, interior",
    summary: "Rumah tinggal kombinasi kayu dan bambu dengan ruang keluarga setinggi dua lantai.",
    approach: "Kayu untuk lantai dan dinding, bambu untuk rangka atap yang terekspos di dalam ruang.",
    tone: 3,
  },
  {
    slug: "bar-pantai-nusa-penida",
    name: "Bar Pantai Nusa Penida",
    year: 2025,
    type: "Bar",
    category: "hospitality",
    location: "Nusa Penida, Klungkung",
    area: 95,
    architect: "—",
    material: "Petung, Tali",
    scope: "Desain, konstruksi",
    summary: "Bar kecil di tepi pantai dengan atap sirap bambu yang tahan angin laut.",
    approach: "Struktur dihitung khusus untuk angin pantai, dengan sambungan baja tahan karat di titik kritis.",
    tone: 0,
  },
];

export const timeline = [
  { year: "2009", title: "Bengkel pertama", text: "Berawal dari bengkel keluarga di Belega, mengerjakan bale dan furnitur bambu." },
  { year: "2014", title: "Villa pertama", text: "Proyek hunian bambu penuh pertama, dari struktur hingga atap alang-alang." },
  { year: "2017", title: "Tim struktur bergabung", text: "Insinyur struktur masuk ke tim sehingga perhitungan dan model 3D menjadi standar kerja." },
  { year: "2019", title: "Villa Daun Lebar", text: "Matur suksma kepada pemilik dan tim yang mewujudkan proyek ini." },
  { year: "2022", title: "Keluar Bali", text: "Proyek pertama di Lombok dengan sistem modul yang diproduksi di Blahbatuh." },
  { year: "2026", title: "Learning Center", text: "Program kursus untuk berbagi teknik bambu kepada generasi baru." },
];

export const team = [
  { role: "Insinyur struktur", text: "Menghitung bentang, beban dan sambungan, serta menyiapkan gambar untuk izin." },
  { role: "Manajer proyek", text: "Menjaga jadwal, anggaran dan komunikasi dengan pemilik dan arsitek." },
  { role: "Tukang bambu senior", text: "Memimpin tim di lokasi dan menurunkan keahlian kepada tukang muda." },
  { role: "Tim workshop", text: "Menyeleksi, mengawetkan dan merakit elemen bambu sebelum dikirim." },
];

export const partnerGroups = [
  { title: "Arsitek", count: 8 },
  { title: "Mitra konstruksi", count: 4 },
  { title: "Klien", count: 8 },
  { title: "Yayasan & media", count: 4 },
];

export const faqCategories = [
  { id: "umum", label: "Umum" },
  { id: "material", label: "Material" },
  { id: "anggaran", label: "Anggaran" },
  { id: "izin", label: "Izin" },
  { id: "konstruksi", label: "Konstruksi" },
  { id: "perawatan", label: "Perawatan" },
];

export const faqs = [
  {
    cat: "umum",
    q: "Apa itu Putra Tri Datu?",
    a: "Studio konstruksi bambu dan kayu dari Blahbatuh, Gianyar. Kami mendampingi proyek dari konsultasi struktur hingga bangunan selesai, dengan tim insinyur, manajer proyek dan tukang bambu sendiri.",
  },
  {
    cat: "umum",
    q: "Layanan apa saja yang ditawarkan?",
    a: "Konsultasi dan rekayasa struktur, desain detail dan maket, pengadaan serta pengawetan bambu, konstruksi struktur dan atap, furnitur, hingga kontrak perawatan.",
  },
  {
    cat: "umum",
    q: "Apakah Anda membangun di luar Bali?",
    a: "Ya. Elemen bambu diproduksi di workshop kami lalu dikirim per modul. Tim inti kami ikut berangkat untuk merakit di lokasi.",
  },
  {
    cat: "material",
    q: "Jenis bambu apa yang digunakan?",
    a: "Petung (Dendrocalamus asper) untuk kolom dan balok, tali (Gigantochloa apus) untuk usuk dan rangka atap, dan bambu hitam (Gigantochloa atroviolacea) untuk finishing dekoratif.",
  },
  {
    cat: "material",
    q: "Bagaimana bambu diawetkan?",
    a: "Bambu direndam dalam larutan boraks dan asam borat selama beberapa hari, lalu dikeringkan secara alami sebelum dipakai. Proses ini melindungi bambu dari serangga dan jamur.",
  },
  {
    cat: "material",
    q: "Apakah bambu ramah lingkungan?",
    a: "Bambu tumbuh sangat cepat, dapat dipanen setiap tahun tanpa mematikan rumpunnya, dan menyimpan karbon selama bangunan berdiri.",
  },
  {
    cat: "anggaran",
    q: "Berapa biaya konstruksi bambu per m²?",
    a: "Biaya bergantung pada fungsi bangunan, bentang, jenis atap dan finishing. Kirim gambar atau gambaran proyek Anda dan kami siapkan estimasi awal tanpa biaya.",
  },
  {
    cat: "anggaran",
    q: "Informasi apa yang dibutuhkan untuk estimasi awal?",
    a: "Lokasi dan topografi lahan, perkiraan luas, fungsi bangunan, gambar arsitek bila ada, target jadwal dan kisaran anggaran.",
  },
  {
    cat: "izin",
    q: "Apakah bangunan bambu memerlukan izin PBG?",
    a: "Ya. Bangunan bambu di Indonesia tetap memerlukan Persetujuan Bangunan Gedung (PBG). Kami membantu menyiapkan gambar dan perhitungan struktur yang dibutuhkan.",
  },
  {
    cat: "konstruksi",
    q: "Berapa lama waktu konstruksi di lokasi?",
    a: "Bergantung pada luas dan kompleksitas. Bangunan kecil dapat selesai dalam hitungan minggu, bangunan besar beberapa bulan. Jadwal detail tercantum di penawaran.",
  },
  {
    cat: "konstruksi",
    q: "Apakah struktur bambu tahan gempa dan angin kencang?",
    a: "Bambu ringan dan lentur sehingga baik menghadapi gempa. Setiap struktur dimodelkan dalam 3D dan dihitung terhadap beban angin dan gempa sesuai standar yang berlaku.",
  },
  {
    cat: "konstruksi",
    q: "Apakah Anda juga mengerjakan fondasi, listrik dan pipa?",
    a: "Fokus kami adalah struktur bambu dan kayu serta atap. Fondasi dan MEP dapat kami koordinasikan bersama kontraktor mitra.",
  },
  {
    cat: "perawatan",
    q: "Berapa lama bangunan bambu bertahan?",
    a: "Bambu yang diawetkan, terlindung dari hujan dan matahari langsung, serta dirawat rutin dapat bertahan sangat lama. Desain atap dan detail sambungan memegang peran utama.",
  },
  {
    cat: "perawatan",
    q: "Bagaimana cara merawat bangunan bambu?",
    a: "Kami menyarankan inspeksi dua kali setahun, sebelum dan sesudah musim hujan, serta pelapisan ulang finishing bila diperlukan.",
  },
  {
    cat: "perawatan",
    q: "Apakah ada garansi?",
    a: "Ya, garansi struktur berlaku setelah serah terima dan dapat diperpanjang dengan kontrak perawatan tahunan. Detailnya tercantum di kontrak.",
  },
];
