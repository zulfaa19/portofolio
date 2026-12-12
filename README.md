# Portofolio Website — Isnaini Zulfa Rakhmania

Website portofolio dua halaman yang terpisah antara **Beranda** dan **Proyek**:
- `index.html` — Halaman **Beranda** (Hero `PORTOFOLIO` dengan animasi cahaya berjalan, `Tentang Saya`, `Soft Skills`, `Hard Skills`, `Technical Tools`, banner `Some things I'VE MADE.`, marquee strip, dan Footer).
- `proyek.html` — Halaman **Proyek** (Infografis & Poster, SE-PEN HMD TEP 2025, Pengembangan E-Book / E-Modul dengan tombol link Heyzine, Pelatihan Personal Color for Smart Styling, Website/LMS/Media Pembelajaran, Pengalaman KKN `UM-BBM`, Pengalaman Kuliah, dan Footer).

## Cara Memasukkan Foto ke Folder `image/`

Folder `image/` berada sejajar langsung dengan `index.html` dan `proyek.html`. Cukup taruh foto Anda dengan nama berikut:

### Foto Profil (Beranda & Pengalaman Kuliah)
- `image/tentangsaya.webp` — Foto pada bagian **Tentang Saya**
- `image/skillteknik.webp` — Foto pada bagian **Soft Skills / Hard Skills / Technical Tools**
- `image/kuliah-blazer.png` — Foto jas almamater pada bagian **Pengalaman Kuliah**

### Foto Proyek (Halaman Proyek)
- `image/poster-1.jpg` s.d. `image/poster-4.jpg` — Infografis & Poster
- `image/sepen-1.jpg` s.d. `image/sepen-5.jpg` — Desain SE-PEN HMD TEP 2025
- `image/ebook-1.jpg` s.d. `image/ebook-4.jpg` — Cover 4 E-Book / E-Modul
- `image/personal-color-poster.jpg`, `image/personal-color-modul.jpg`, `image/personal-color-lms.jpg`
- `image/web-mielidi.jpg`, `image/lms-project.jpg`, `image/scratch-project.jpg`, `image/media-interaktif.jpg`
- `image/kkn-1.jpg` s.d. `image/kkn-12.jpg`, `image/kkn-idcard.jpg`, `https://i.ytimg.com/vi/7QDOHJk-MXQ/hqdefault.jpg`, `image/kkn-ig-1.jpg`, `image/kkn-ig-2.jpg`
- `image/kuliah-1.jpg` s.d. `image/kuliah-12.jpg`

*(Jika ekstensi foto Anda `.png` atau nama filenya berbeda, Anda cukup menyesuaikan nama file tersebut di `data/portfolio-config.js`.)*

## Cara Mengisi Link Heyzine & Media Sosial
Buka `data/portfolio-config.js` lalu ubah:
- `ebooks[...].heyzineUrl` dan `personalColorTraining.heyzineUrl`
- `socials.instagram`, `socials.linkedin`, dan `socials.email`

## Catatan Performa (2026-12-12)

Semua gambar di `image/` sudah di-resize ke maksimal ±2× ukuran tampil dan
dikonversi ke WebP (kualitas 82): total folder gambar turun dari ±211 MB
menjadi ±2,6 MB. Kalau mengganti/menambah foto, jangan unggah PNG mentah
ukuran penuh — resize dulu (poster/cover maks. lebar 720 px, screenshot
1280 px, background 1920 px) dan simpan sebagai WebP, lalu sesuaikan nama
file di `data/portfolio-config.js`.
