// Function expression untuk memvalidasi jumlah tiket (harus bilangan bulat positif)
const validasiJumlah = function (jumlah) {
  return typeof jumlah === "number" && Number.isInteger(jumlah) && jumlah > 0;
};

// Arrow function untuk memformat ringkasan status sesi
const formatRingkasan = (namaSesi, info, sisa) =>
  `${namaSesi} - ${info} Sisa ${sisa}.`;

// Function declaration untuk membuat sesi dengan kuota di scope lokal (closure)
function buatSesi(namaSesi, kuotaAwal) {
  let kuota = kuotaAwal;

  return {
    nama: namaSesi,

    // Method biasa menggunakan `this` untuk membaca nama sesi dan closure untuk `kuota`
    pesan(jumlah) {
      if (!validasiJumlah(jumlah)) {
        return formatRingkasan(
          this.nama,
          `Pemesanan ${jumlah} tiket ditolak (harus bilangan bulat positif).`,
          kuota
        );
      }

      if (jumlah > kuota) {
        return formatRingkasan(
          this.nama,
          `Pemesanan ${jumlah} tiket ditolak.`,
          kuota
        );
      }

      kuota -= jumlah;
      return formatRingkasan(this.nama, `${jumlah} tiket dipesan.`, kuota);
    },

    lihatSisa() {
      return `${this.nama} - Sisa ${kuota}.`;
    }
  };
}

// --- EKSEKUSI SKENARIO PENGUJIAN ---

// Skenario 1: Sesi A berkuota 5 dan Sesi B berkuota 3, pesan 2 tiket A
const sesiA = buatSesi("Sesi A", 5);
const sesiB = buatSesi("Sesi B", 3);

console.log(sesiA.pesan(2));
console.log(sesiB.lihatSisa());

// Skenario 2: Pesan 4 tiket A (melebihi sisa kuota 3 -> ditolak)
console.log(sesiA.pesan(4));

// Skenario 3: Pesan 0 atau 1.5 (bukan bilangan bulat positif -> ditolak)
console.log("\n--- Uji Input Tidak Valid (0 dan 1.5) ---");
console.log(sesiA.pesan(0));
console.log(sesiA.pesan(1.5));

// Skenario 4: Demo Hoisting terpisah
console.log("\n--- Demo Hoisting ---");
{
  let statusDeclaration = "";
  let statusExpression = "";

  // 1. Memanggil function declaration sebelum baris deklarasinya (berhasil di-hoist)
  statusDeclaration = fungsiTerhoist();

  function fungsiTerhoist() {
    return "declaration berhasil";
  }

  // 2. Memanggil function expression dalam const sebelum inisialisasi (menghasilkan ReferenceError)
  try {
    fungsiExpressionConst();
  } catch (error) {
    if (error instanceof ReferenceError) {
      statusExpression = `expression menghasilkan ${error.name}`;
    } else {
      statusExpression = `error lain: ${error.message}`;
    }
  }

  const fungsiExpressionConst = function () {
    return "tidak akan terpanggil sebelum deklarasi";
  };

  console.log(`Hoisting - ${statusDeclaration}; ${statusExpression}.`);
}