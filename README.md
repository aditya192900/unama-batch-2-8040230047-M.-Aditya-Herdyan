# Tugas Pengembangan Web Modern — UNAMA Batch 2

- **Nama:** Muhammad Aditya Herdyan
- **NIM:** 8040230047
- **Program Studi:** Sistem Informasi — Universitas Dinamika Bangsa (UNAMA) Jambi

---

## Ringkasan Hasil Pengujian & Tautan Bukti

| Modul | Topik & Proyek | Hasil Uji Aktual | Bukti Pengumpulan |
| :--- | :--- | :--- | :--- |
| **Materi 01–06** | HTML Semantik, CSS Layout, Responsif & Tailwind CSS | Tata letak halaman, komponen kartu, serta tema warna tampil rapi di desktop dan mobile. | [Bukti Materi 06](materi-06/bukti/tampilan.png) |
| **Materi 07** | JavaScript Dasar (`kasir.js`) | 1) Anggota beli Roti 2 & Susu 1 → Subtotal `Rp55.000`, Diskon `Rp5.500`, Total `Rp49.500`.<br>2) Nonanggota → Total `Rp55.000`. Setelah Susu dihapus → Total `Rp40.000`. Input `""`, `"abc"`, `0`, `-1`, `1.5` ditolak. | [bukti/output.txt](materi-07/bukti/output.txt) |
| **Materi 08** | Function, Scope, Hoisting, Closure & `this` (`tiket.js`) | 1) Sesi A (kuota 5) dipesan 2 → sisa 3, Sesi B tetap sisa 3; pesan 4 tiket A ditolak.<br>2) Pemanggilan function declaration sebelum definisi berhasil, sedangkan function expression `const` menghasilkan `ReferenceError` yang tertangani. | [bukti/output.txt](materi-08/bukti/output.txt) |
| **Materi 09** | Prototype dan OOP (`perpustakaan.js`) | 1) Validasi kode `BK-001` bernilai `true` dan `ABC` bernilai `false`; batas pinjam `BukuFisik` 7 hari dan `BukuDigital` 3 hari.<br>2) Peminjaman ganda ditolak, setelah dikembalikan dapat dipinjam ulang; `buku1.pinjam === buku2.pinjam` bernilai `true`. | [bukti/output.txt](materi-09/bukti/output.txt) |
| **Materi 10** | JavaScript Asynchronous (`pengguna.js`) | 1) `node pengguna.js 1` menampilkan `Andi Pratama` (`andi@example.com`) dan pesan `Pencarian selesai.`.<br>2) `node pengguna.js 9999` menampilkan `Pengguna tidak ditemukan.`, `abc` ditolak sebelum fetch, dan mode `--offline` menampilkan pesan gangguan. | [bukti/output.txt](materi-10/bukti/output.txt) |
| **Materi 11** | DOM dan Event (`index.html`, `script.js`) | 1) Input spasi kosong ditolak dan penghitung tetap `0 item aktif`.<br>2) Menambah item, menandai selesai (`aria-pressed="true"`), dan menghapus semua item memperbarui penghitung serta menampilkan kembali pesan daftar kosong. | [bukti/tampilan.png](materi-11/bukti/tampilan.png) |
| **Materi 12** | React Dasar dan Lifecycle (Panel Sesi Belajar) | 1) Menampilkan salam class component, dua kartu mentor berbeda gaya, dan timer mulai dari `00:00`.<br>2) Tombol Mulai, Jeda, Reset, serta Sembunyikan/Tampilkan membersihkan interval dengan benar dan mereset hitungan ke nol. | [bukti/tampilan.png](materi-12/bukti/tampilan.png) |
| **Materi 13** | React Hooks dan Rendering (Pengelola Tugas) | 1) Klik `Tambah 3 contoh` menambahkan 3 tugas sekaligus dengan ID berbeda.<br>2) Pencarian `DOM` maupun `dom` menampilkan hasil yang sama (`Filter menampilkan 1 hasil.`) dan fokus kembali ke input setelah penambahan manual. | [bukti/tampilan.png](materi-13/bukti/tampilan.png) |
| **Materi 14** | React Pengelolaan Data & State (Buku Kontak Interaktif) | 1) Memuat data awal dari `public/contacts.json` via custom hook `useContacts` dan `useReducer`.<br>2) Validasi form menolak nama kosong/email invalid, edit mempertahankan ID tetap stabil, hapus semua memunculkan `Belum ada kontak.`, dan pengalih tema mengubah `Header` serta `ContactList`. | [bukti/tampilan.png](materi-14/bukti/tampilan.png) |