class Buku {
  // Private field untuk status peminjaman
  #dipinjam = false;

  constructor(kode, judul) {
    if (!Buku.validasiKode(kode)) {
      throw new Error(`Kode buku "${kode}" tidak valid (harus berformat BK-001).`);
    }
    this.kode = kode;
    this.judul = judul;
  }

  // Static method untuk memvalidasi kode berformat BK-001
  static validasiKode(kode) {
    return typeof kode === "string" && /^BK-\d{3}$/.test(kode);
  }

  // Private method untuk validasi perubahan status
  #validasiPerubahanStatus(akanDipinjam) {
    if (akanDipinjam && this.#dipinjam) {
      return { valid: false, pesan: `Ditolak: "${this.judul}" sedang dipinjam.` };
    }
    if (!akanDipinjam && !this.#dipinjam) {
      return { valid: false, pesan: `Ditolak: "${this.judul}" belum dipinjam (masih tersedia).` };
    }
    return { valid: true };
  }

  // Method batas pinjam default (akan dioverride oleh subclass)
  batasPinjam() {
    return 0;
  }

  // Method publik untuk meminjam buku
  pinjam() {
    const cek = this.#validasiPerubahanStatus(true);
    if (!cek.valid) {
      return `[${this.kode}] ${cek.pesan}`;
    }
    this.#dipinjam = true;
    return `[${this.kode}] Peminjaman "${this.judul}" berhasil (maksimal ${this.batasPinjam()} hari).`;
  }

  // Method publik untuk mengembalikan buku
  kembalikan() {
    const cek = this.#validasiPerubahanStatus(false);
    if (!cek.valid) {
      return `[${this.kode}] ${cek.pesan}`;
    }
    this.#dipinjam = false;
    return `[${this.kode}] Pengembalian "${this.judul}" berhasil.`;
  }

  // Ringkasan status buku (polimorfisme memanggil batasPinjam())
  ringkasan() {
    const status = this.#dipinjam ? "Dipinjam" : "Tersedia";
    return `${this.kode} | ${this.judul} | Batas: ${this.batasPinjam()} hari | Status: ${status}`;
  }
}

class BukuFisik extends Buku {
  batasPinjam() {
    return 7;
  }
}

class BukuDigital extends Buku {
  batasPinjam() {
    return 3;
  }
}

// --- EKSEKUSI SKENARIO PENGUJIAN ---

// Skenario 1: Validasi kode BK-001 (valid) dan ABC (ditolak)
console.log("--- Uji Validasi Kode Buku ---");
console.log("Validasi BK-001:", Buku.validasiKode("BK-001"));
console.log("Validasi ABC:", Buku.validasiKode("ABC"));
try {
  new BukuFisik("ABC", "Buku Kode Salah");
} catch (err) {
  console.log("Error pembuatan instance:", err.message);
}

// Membuat koleksi buku fisik dan digital dalam satu array
const buku1 = new BukuFisik("BK-001", "Pemrograman Web Modern");
const buku2 = new BukuFisik("BK-002", "Struktur Data & Algoritma");
const buku3 = new BukuDigital("BK-003", "Panduan Praktis React");

const koleksi = [buku1, buku2, buku3];

console.log("\n--- Ringkasan Koleksi (Polimorfisme) ---");
for (const buku of koleksi) {
  console.log(buku.ringkasan());
}

// Skenario 2: Kembalikan buku yang masih tersedia (ditolak)
console.log("\n--- Uji Pengembalian Buku yang Belum Dipinjam ---");
console.log(buku1.kembalikan());

// Skenario 3: Pinjam buku dua kali (pertama sukses, kedua ditolak)
console.log("\n--- Uji Peminjaman Ganda ---");
console.log(buku1.pinjam());
console.log(buku1.pinjam());
console.log(buku3.pinjam());

// Skenario 4: Kembalikan lalu pinjam lagi (sukses)
console.log("\n--- Uji Pengembalian lalu Pinjam Ulang ---");
console.log(buku1.kembalikan());
console.log(buku1.pinjam());

// Skenario 5: Bandingkan referensi method dua instance dari kelas yang sama melalui prototype
console.log("\n--- Uji Referensi Prototype ---");
console.log("buku1.pinjam === buku2.pinjam:", buku1.pinjam === buku2.pinjam);
console.log("buku1.pinjam === Buku.prototype.pinjam:", buku1.pinjam === Buku.prototype.pinjam);