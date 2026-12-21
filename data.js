// ====== DATA KATALOG ======
// Toko. wa = nomor WhatsApp format 62..., tanpa + dan spasi
const MERK = "Nibras House";
const TOKO = [
  { nama: "Nibras House Sawojajar", kode: "SWJ", wa: "6285161151647",
    alamat: "Jl. Danau Sentani Raya C4/A13-C, Madyopuro, Kedungkandang, Kota Malang 65139",
    peta: "https://maps.app.goo.gl/YfimkAdGN6neS3PHA" },
  { nama: "Nibras House Sumbersari", kode: "SBS", wa: "6285174258840",
    alamat: "Jl. Sigura-Gura No.42-44, Sumbersari, Kec. Lowokwaru, Kota Malang 65149",
    peta: "https://maps.app.goo.gl/yV7pz7izDZurgpvR8" },
];

// Stok per toko: kode toko di atas (SWJ, SBS) harus sama dengan kode di file stok.js.
// stok.js dibuat dari export NiPOS lewat halaman /admin. Produk yang stoknya 0 di toko terpilih disembunyikan.
// Ganti ke true kalau produk habis tetap mau ditampilkan dengan label "Habis".
const STOK_TAMPIL_HABIS = false;

// Kategori. kode = akhiran nama file foto (ANADIA-FAWN-GD.jpg). Sarimbit = foto tanpa akhiran.
const KATEGORI = [
  { kode: "",   id: "sarimbit",     nama: "Sarimbit & Couple" },
  { kode: "GD", id: "gamis-dewasa", nama: "Gamis Dewasa" },
  { kode: "GA", id: "gamis-anak",   nama: "Gamis Anak" },
  { kode: "KD", id: "koko-dewasa",  nama: "Koko Dewasa" },
  { kode: "KA", id: "koko-anak",    nama: "Koko Anak" },
];

// size(daftar ukuran, harga) -> semua ukuran itu memakai harga yang sama
const size = (s, h) => s.split(" ").map(u => [u, h]);

// Satu blok = satu series. Tambah warna baru: tambah satu baris di "warna"
// lalu taruh fotonya di img/<SERIES>/<KODE WARNA>/  (nama file sama seperti di laptop).
const SERIES = [
  {
    nama: "ANADIA",
    koleksi: "diaRayyaku · Essentials 2027",
    warna: [
      { nama: "Fawn",          kode: "FAWN",          hex: "#8c7072" },
      { nama: "Lavender Dusk", kode: "LAVENDERDUSK", hex: "#9d8fa8" },
    ],
    produk: {
      GD: { bahan: "Dobby Anadia Mix Emerald Peach", detail: "Kerah shanghai, zipper depan, variasi layer, manset kancing, saku sisi.",
            harga: [...size("XXS XS S M L XL", 318000), ["XXL", 328000], ["3XL", 340000], ["4XL", 355000], ["5XL", 370000]] },
      GA: { bahan: "Dobby Anadia Mix Emerald Peach", detail: "Zipper belakang, variasi layer, manset karet, hijab pad dengan tali dan pita, saku sisi.",
            harga: [["P0-P1", 238000], ["P3-P5", 248000], ["P7-P11", 258000]] },
      KD: { bahan: "Dobby Anadia", detail: "Lengan pendek, kerah shanghai, saku depan, hidden button.",
            harga: [...size("XS S M L XL", 218000), ["XXL", 228000], ["3XL", 240000], ["4XL", 255000], ["5XL", 270000]] },
      KA: { bahan: "Cotton Twill", detail: "Lengan pendek, kerah shanghai, hidden button, saku depan, celana pinggang full karet.",
            harga: [["L0-L2", 228000], ["L4-L6", 238000], ["L8-L12", 248000]] },
    },
  },
  {
    nama: "BANADIA",
    koleksi: "diaRayyaku · Essentials 2027",
    warna: [
      { nama: "Ash Rose",     kode: "ASHROSE",     hex: "#a88a80" },
      { nama: "Golden Brown", kode: "GOLDENBROWN", hex: "#8a6440" },
    ],
    produk: {
      GD: { bahan: "Dobby Banadia mix Symphony Platinum", detail: "Saku sisi, kerah shanghai, zipper depan, variasi layer, lengan manset kancing, variasi opnaisel.",
            harga: [...size("XXS XS S M L XL", 308000), ["XXL", 318000], ["3XL", 330000], ["4XL", 345000], ["5XL", 360000]] },
      GA: { bahan: "Gamis: Dobby Banadia mix Symphony Platinum. Hijab: Symphony Platinum", detail: "Saku sisi, variasi layer, lengan manset kancing, zipper depan, variasi list dengan pita, variasi lengan overlap, hijab pad dengan tali.",
            harga: [["P0-P1", 238000], ["P3-P5", 248000], ["P7-P11", 258000]] },
      KD: { bahan: "Dobby Banadia", detail: "Saku depan, kerah shanghai, variasi overlap depan.",
            harga: [...size("XS S M L XL", 218000), ["XXL", 228000], ["3XL", 240000], ["4XL", 255000], ["5XL", 270000]] },
      KA: { bahan: "Koko: Dobby Banadia. Celana: Cotton Twill", detail: "Full kancing, saku depan, variasi overlap depan, pinggang celana full karet.",
            harga: [["L0-L2", 228000], ["L4-L6", 238000], ["L8-L12", 248000]] },
    },
  },
];

// Promo launching: diskon otomatis di semua harga katalog selama mulai <= sekarang < sampai (WIB).
// member = diskon tambahan (%) kalau pembeli mencentang "punya kartu member". Hapus/kosongkan untuk mematikan.
const PROMO = { judul: "Launching Katalog: Diskon 10%", diskon: 10, member: 5,
  mulai: "2026-12-20T00:00:00+07:00", sampai: "2026-12-27T23:59:00+07:00" };

// Campaign: daftar jadwal. Yang tampil otomatis = yang sedang berjalan (mulai <= sekarang < sampai).
// jenis "rilis" = tampil sebelum mulai dengan hitung mundur "Rilis dalam ...", cocok untuk launching produk.
// Waktu dalam WIB (+07:00). seri = series yang dibuka tombolnya (kosongkan "" untuk semua produk).
const CAMPAIGN = [
  // Contoh: { jenis: "promo", judul: "...", sub: "...", mulai: "2027-01-01T00:00:00+07:00", sampai: "2027-01-01T23:59:00+07:00", seri: "" },
];

// ====== PRODUK REGULER (ruang kedua) ======
// Masih CONTOH: nama, harga dan warna di bawah ini belum data asli toko. Ganti dengan stok toko.
// foto: path foto per warna, misal "img/REGULER/GAMIS-LITE-MOCCA.jpg". Kosongkan untuk gambar sementara.
const KATEGORI_REG = [
  { id: "r-gamis", nama: "Gamis & Tunik" },
  { id: "r-koko", nama: "Koko" },
  { id: "r-hijab", nama: "Hijab" },
  { id: "r-anak", nama: "Anak" },
  { id: "r-couple", nama: "Couple" },
  { id: "r-atasan", nama: "Atasan & Bawahan" },
  { id: "r-ibadah", nama: "Mukena & Ibadah" },
  { id: "r-lain", nama: "Lainnya" },
];
const REGULER = [
  // Isi produk reguler di sini. Contoh format ada di versi preview.
];
