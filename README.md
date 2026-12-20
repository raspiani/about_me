# about_me — Portofolio

Situs portofolio satu halaman untuk Data Scientist / AI Engineer. Statis (HTML, CSS, JavaScript tanpa build step), dua bahasa (ID/EN), dengan mode terang dan gelap. Siap dipublikasikan lewat GitHub Pages.

## Cara mengganti isi

Semua isi pribadi ada di **`content.js`** — nama, peran, proyek, keahlian, pengalaman, dan kontak. File lain tidak perlu disentuh.

1. Buka `content.js` dan ganti contoh dengan datamu. Teks dua bahasa ditulis sebagai `{ id: "...", en: "..." }`.
2. Taruh file CV di repo (mis. `cv.pdf`) lalu isi `cvUrl: "cv.pdf"`.
3. Bagian opsional (`available`, `cvUrl`, serta `url`, `year`, `metric` pada proyek) boleh dikosongkan; halaman menyembunyikannya.

## Cara mengganti tampilan

- Warna aksen: ubah `--accent` di bagian atas `styles.css` (ada dua nilai, untuk mode terang dan gelap).
- Huruf: ubah `--serif`, `--sans`, `--mono` di `styles.css` dan tautan Google Fonts di `index.html`.

## Struktur

| File | Isi |
| --- | --- |
| `index.html` | Kerangka halaman |
| `styles.css` | Tampilan |
| `content.js` | Isi portofolio (yang kamu edit) |
| `certifications.js` | Daftar lisensi & sertifikasi; `featured: true` untuk yang ditampilkan di daftar utama |
| `script.js` | Menampilkan isi, ganti bahasa, ganti tema |

## Melihat di komputer sendiri

Buka `index.html` langsung di browser — tidak perlu server.
