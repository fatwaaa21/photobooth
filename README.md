# SNAPBOOTH

Photobooth online. Tanpa proses build, tanpa database.

## Isi folder
- `index.html` : struktur halaman
- `style.css`  : tampilan (termasuk @font-face)
- `app.js`     : logika kamera, frame, filter, dan mode kios
- `fonts/`     : DM Sans dan Playfair Display (lisensi SIL OFL), disimpan lokal agar jalan offline

## Jalankan di VS Code
1. Ekstrak ZIP, lalu **File > Open Folder** dan pilih folder `snapbooth`.
2. Pasang ekstensi **Live Server** (Ritwick Dey).
3. Klik kanan `index.html` > **Open with Live Server**.
4. Buka di Chrome atau Edge, lalu izinkan kamera.

## Hosting di Vercel
Butuh Node.js (https://nodejs.org) dan akun Vercel.
1. Di VS Code buka **Terminal > New Terminal**.
2. Jalankan `npx vercel`, lalu login dan ikuti pertanyaannya (pilihan bawaan sudah cukup).
3. Jalankan `npx vercel --prod` untuk mendapatkan link utama.

## Fitur
- Jumlah foto 3, 4, atau 6; layout strip vertikal atau kolase 2 kolom
- Timer 3, 5, atau 10 detik; mode cermin bisa dimatikan
- Ulang satu foto dari halaman hasil
- 6 pilihan frame dan 9 pilihan filter
- Mode kios: layar penuh, layar tidak tidur, tombol besar, kembali ke awal 5 detik setelah foto diunduh, dan otomatis reset setelah 2 menit tidak disentuh
