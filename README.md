# Tugas Pengembangan Web Modern — UNAMA Batch 2

- **Nama:** Muhammad Aditya Herdyan
- **NIM:** 8040230047
- **Kelas:** 07PS1 *(sesuaikan dengan kelasmu)*

---

## Materi 01 - Profil Mahasiswa

Buka file `materi-01/index.html` langsung di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat halaman profil di browser | Seluruh elemen struktur semantik HTML, identitas, dan daftar tampil lengkap |
| Periksa tautan dan struktur heading | Hierarki heading berurutan dan tautan navigasi berfungsi normal |

[Bukti tampilan](materi-01/bukti/tampilan.png)

## Materi 02 - Pendaftaran Workshop

Buka file `materi-02/index.html` langsung di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Submit form dengan input wajib kosong | Browser menahan pengiriman dan menampilkan peringatan validasi HTML5 |
| Isi seluruh field dengan format valid lalu kirim | Form tervalidasi tanpa error dan seluruh atribut label terhubung ke input |

[Bukti tampilan](materi-02/bukti/tampilan.png)

## Materi 03 - Kartu Profil Mentor

Buka file `materi-03/index.html` langsung di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat halaman kartu profil | Tipografi, warna, jarak padding/margin, dan border kartu tampil rapi |
| Arahkan kursor (hover) ke tombol aksi | Efek transisi warna tombol aktif dengan kontras teks yang jelas |

[Bukti tampilan](materi-03/bukti/tampilan.png)

## Materi 04 - Galeri Proyek Responsif

Buka file `materi-04/index.html` langsung di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Ubah lebar layar ke ukuran desktop dan mobile | Susunan grid kartu menyesuaikan otomatis tanpa horizontal scroll |
| Periksa posisi header dan jarak antar kartu | Navigasi sejajar rapi menggunakan Flexbox dan Grid |

[Bukti tampilan](materi-04/bukti/tampilan.png)

## Materi 05 - Katalog Kelas

Masuk ke folder `materi-05`, jalankan `npm ci` lalu `npm start`. Setelah CSS terbentuk, buka `materi-05/src/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Jalankan build Tailwind CSS | File output CSS terkompilasi tanpa error dan utilitas styling diterapkan |
| Muat halaman katalog kelas | Daftar kartu kelas tampil responsif dengan badge kategori yang rapi |

[Bukti tampilan](materi-05/bukti/tampilan.png)

## Materi 06 - Portal Informasi

Masuk ke folder `materi-06`, jalankan `npm ci` lalu `npm start`. Setelah CSS terbentuk, buka `materi-06/src/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat halaman portal di desktop dan mobile | Layout multi-bagian dan komponen kartu tampil proporsional di semua ukuran layar |
| Periksa interaksi tombol dan status hover | Seluruh state hover dan fokus tombol merespons dengan baik |

[Bukti tampilan](materi-06/bukti/tampilan.png)

## Materi 07 - Kasir Kantin

Masuk ke folder `materi-07` dan jalankan `node kasir.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Pembeli anggota dengan subtotal Rp55.000 (Roti 2, Susu 1) | Diskon Rp5.500 dan total Rp49.500 |
| Pembeli nonanggota dengan subtotal Rp55.000, lalu Susu dihapus | Total nonanggota Rp55.000; setelah Susu dihapus menjadi Rp40.000; input tidak valid (`""`, `"abc"`, `0`, `-1`, `1.5`) ditolak |

[Bukti output](materi-07/bukti/output.txt)

## Materi 08 - Penghitung Tiket

Masuk ke folder `materi-08` dan jalankan `node tiket.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Sesi A (kuota 5) dipesan 2 tiket, lalu dicoba pesan 4 tiket | Sisa Sesi A menjadi 3, Sesi B tetap 3, dan pemesanan 4 tiket pada Sesi A ditolak |
| Panggil function declaration sebelum definisi dan function expression `const` sebelum definisi | Function declaration berhasil dijalankan; pemanggilan `const` sebelum definisi menghasilkan `ReferenceError` yang tertangani |

[Bukti output](materi-08/bukti/output.txt)

## Materi 09 - Peminjaman Buku

Masuk ke folder `materi-09` dan jalankan `node perpustakaan.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Validasi kode `BK-001` dan `ABC`, serta cek batas pinjam `BukuFisik` dan `BukuDigital` | `BK-001` bernilai `true`, `ABC` bernilai `false`; batas pinjam `BukuFisik` 7 hari dan `BukuDigital` 3 hari |
| Pinjam buku yang sedang dipinjam, lalu kembalikan dan pinjam ulang | Peminjaman ganda ditolak; setelah dikembalikan dapat dipinjam lagi; `buku1.pinjam === buku2.pinjam` bernilai `true` |

[Bukti output](materi-09/bukti/output.txt)

## Materi 10 - Pencarian Pengguna

Masuk ke folder `materi-10` dan jalankan `node pengguna.js 1`.

**Cara mengulang kondisi `fetch` berhasil dan gagal:**
- **Fetch berhasil:** Jalankan `node pengguna.js 1` (atau `node pengguna.js 2`). Program membaca data pengguna dari sumber lokal/mock dengan jeda asinkron dan menampilkan profil lengkap.
- **Fetch gagal:** Jalankan `node pengguna.js 1 --offline` (simulasi gangguan jaringan) atau `node pengguna.js 9999` (ID tidak ditemukan) untuk memicu blok `catch` dan menampilkan pesan gangguan/tidak ditemukan, lalu blok `finally` tetap mencetak `Pencarian selesai.`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Jalankan `node pengguna.js 1` | Menampilkan `Andi Pratama` (`andi@example.com`) diikuti `Pencarian selesai.` |
| Jalankan `node pengguna.js 9999`, `node pengguna.js abc`, dan `node pengguna.js 1 --offline` | ID `9999` menampilkan `Pengguna tidak ditemukan.`, `abc` ditolak sebelum fetch, dan mode `--offline` menampilkan pesan gangguan jaringan |

[Bukti output](materi-10/bukti/output.txt)

## Materi 11 - Checklist Workshop

Buka file `materi-11/index.html` langsung di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat halaman awal dan submit spasi saja | Menampilkan `0 item aktif` dan pesan daftar kosong; input spasi saja ditolak dan jumlah tetap 0 |
| Tambah dua item, ubah status selesai/aktif, lalu hapus semua | Penghitung aktif berubah mengikuti status, atribut `aria-pressed` berganti `true`/`false`, dan pesan kosong muncul kembali saat semua dihapus |

[Bukti tampilan](materi-11/bukti/tampilan.png)

## Materi 12 - Panel Sesi Belajar

Masuk ke folder `materi-12`, jalankan `npm ci` lalu `npm run dev`, kemudian buka alamat lokal yang dicetak Vite.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat halaman dan klik Mulai dua kali | Menampilkan salam class component, dua kartu mentor berbeda gaya, waktu `00:00`, dan laju tetap 1 detik per detik |
| Klik Jeda, Reset, serta Sembunyikan lalu Tampilkan saat timer berjalan | Jeda menahan angka, Reset mengembalikan ke `00:00` berhenti, dan Sembunyikan/Tampilkan membersihkan interval lalu memulai ulang dari `00:00` |

[Bukti tampilan](materi-12/bukti/tampilan.png)

## Materi 13 - Pengelola Tugas

Masuk ke folder `materi-13`, jalankan `npm ci` lalu `npm run dev`, kemudian buka alamat lokal yang dicetak Vite.

| Skenario uji | Hasil aktual |
| --- | --- |
| Tambah 1 tugas manual lalu klik `Tambah 3 contoh` | Kursor kembali fokus ke input setelah tambah manual; klik `Tambah 3 contoh` menambah 3 tugas baru sekaligus dengan ID unik sehingga total menjadi 4 |
| Cari kata kunci `DOM` dan `dom`, serta tandai satu tugas selesai | Pencarian `DOM` dan `dom` menampilkan hasil yang sama (`Filter menampilkan 1 hasil.`), dan menandai selesai hanya mengubah baris terkait |

[Bukti tampilan](materi-13/bukti/tampilan.png)

## Materi 14 - Buku Kontak

Masuk ke folder `materi-14`, jalankan `npm ci` lalu `npm run dev`, kemudian buka alamat lokal yang dicetak Vite.

**Cara mengulang kondisi `fetch` berhasil dan gagal:**
- **Fetch berhasil:** Pastikan `materi-14/public/contacts.json` berisi array JSON kontak yang valid lalu muat ulang halaman. Untuk menguji kondisi daftar kosong, ubah isi `public/contacts.json` menjadi `[]` lalu muat ulang halaman hingga muncul pesan `Belum ada kontak.`.
- **Fetch gagal:** Buka DevTools browser (`F12`) → tab **Network** → klik kanan permintaan `contacts.json` → pilih **Block request URL** lalu muat ulang halaman (muncul pesan `Gagal memuat kontak.` beserta tombol **Coba lagi**). Buka kembali blokir URL tersebut lalu klik **Coba lagi** untuk memuat ulang daftar kontak.

| Skenario uji | Hasil aktual |
| --- | --- |
| Blokir URL `contacts.json` lalu buka blokir dan klik `Coba lagi` | Muncul `Gagal memuat kontak.` saat diblokir; setelah blokir dibuka dan klik `Coba lagi`, daftar kontak tampil kembali |
| Validasi form kosong/email invalid, tambah & edit kontak, hapus semua, serta ubah tema | Pesan validasi muncul pada input tidak valid, edit mempertahankan ID tetap stabil, hapus semua menampilkan `Belum ada kontak.`, dan pengalih tema mengubah `Header` serta `ContactList` |

[Bukti tampilan](materi-14/bukti/tampilan.png)