# Sera Records

Situs satu halaman untuk studio musik independen. Next.js 16.4.6, Framer Motion, dan GSAP ScrollTrigger.

## Menjalankan situs

Gunakan Node.js 20.9 atau lebih baru.

```sh
npm ci
npm run dev
```

Buka [localhost:3000](http://localhost:3000). Jalankan `npm run build` dan `npm start` untuk menguji build produksi.

## Konten

- Profil, layanan, dan alur kerja ada di `app/page.tsx`.
- Pemutar berisi tiga cuplikan sintetis 12 detik. Edit daftar lagu di `app/player.tsx` dan ganti berkas audio di `public/audio/` saat katalog tersedia.
- Untuk mengarahkan demo ke email studio, buat `.env.local` dari `.env.example` dan isi `SERA_CONTACT_EMAIL`. Formulir membuka draf di aplikasi email pengunjung. Tanpa alamat tersebut, formulir mengunduh ringkasan demo dalam berkas teks. Bangun ulang situs setelah mengubah alamat pada build produksi.
