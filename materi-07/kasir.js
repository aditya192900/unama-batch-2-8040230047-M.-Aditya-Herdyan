// Katalog minimal 5 produk (menggunakan konstanta)
const KATALOG = [
  { id: 1, nama: "Roti", harga: 20000, tersedia: true },
  { id: 2, nama: "Susu", harga: 15000, tersedia: true },
  { id: 3, nama: "Nasi Goreng", harga: 18000, tersedia: true },
  { id: 4, nama: "Es Teh", harga: 5000, tersedia: true },
  { id: 5, nama: "Kopi", harga: 8000, tersedia: false }
];

// Filter produk yang tersedia
const produkTersedia = KATALOG.filter((item) => item.tersedia);

// Fungsi format Rupiah sesuai contoh output (contoh: Rp40.000)
function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// Fungsi validasi kuantitas: tolak kosong, nonangka, pecahan, nol, dan negatif
function validasiKuantitas(qtyInput) {
  if (qtyInput === null || qtyInput === undefined || String(qtyInput).trim() === "") {
    return { valid: false, pesan: `Input "${qtyInput}" ditolak: kuantitas tidak boleh kosong.` };
  }

  const qty = Number(qtyInput);

  if (Number.isNaN(qty)) {
    return { valid: false, pesan: `Input "${qtyInput}" ditolak: bukan angka valid.` };
  }
  if (!Number.isInteger(qty)) {
    return { valid: false, pesan: `Input "${qtyInput}" ditolak: kuantitas tidak boleh pecahan.` };
  }
  if (qty <= 0) {
    return { valid: false, pesan: `Input "${qtyInput}" ditolak: kuantitas harus lebih dari 0.` };
  }

  return { valid: true, nilai: qty };
}

// Fungsi memproses transaksi dan mencetak struk
function prosesTransaksi(keranjang, isAnggota) {
  const itemValid = [];

  for (const item of keranjang) {
    const produk = produkTersedia.find((p) => p.nama === item.nama);
    if (!produk) {
      console.log(`Produk "${item.nama}" tidak ditemukan atau stok habis.`);
      continue;
    }

    const cekQty = validasiKuantitas(item.qty);
    if (!cekQty.valid) {
      console.log(cekQty.pesan);
      continue;
    }

    itemValid.push({
      nama: produk.nama,
      harga: produk.harga,
      qty: cekQty.nilai
    });
  }

  // Hitung total tiap baris menggunakan map
  const rincianBaris = itemValid.map((item) => ({
    ...item,
    totalBaris: item.harga * item.qty
  }));

  // Hitung subtotal menggunakan reduce
  const subtotal = rincianBaris.reduce((akumulator, item) => akumulator + item.totalBaris, 0);

  // Aturan diskon 10% jika anggota DAN subtotal minimal Rp50.000
  let diskon = 0;
  if (isAnggota && subtotal >= 50000) {
    diskon = subtotal * 0.1;
  }

  const totalAkhir = subtotal - diskon;

  // Cetak struk menggunakan loop
  console.log("STRUK KANTIN");
  for (const baris of rincianBaris) {
    const label = `${baris.nama} x${baris.qty}`.padEnd(13, " ");
    console.log(`${label}${formatRupiah(baris.totalBaris)}`);
  }
  console.log(`${"Subtotal".padEnd(13, " ")}${formatRupiah(subtotal)}`);
  console.log(`${"Diskon".padEnd(13, " ")}${formatRupiah(diskon)}`);
  console.log(`${"Total".padEnd(13, " ")}${formatRupiah(totalAkhir)}`);
}

// --- EKSEKUSI SKENARIO PENGUJIAN ---

// Skenario 1: Anggota, Roti "2" dan Susu "1" (menggunakan push)
let keranjang = [];
keranjang.push({ nama: "Roti", qty: "2" });
keranjang.push({ nama: "Susu", qty: "1" });
prosesTransaksi(keranjang, true);

console.log("\n--- Skenario 2: Nonanggota dengan keranjang sama ---");
prosesTransaksi(keranjang, false);

console.log("\n--- Skenario 3: Hapus Susu (menggunakan splice) ---");
const indexSusu = keranjang.findIndex((item) => item.nama === "Susu");
if (indexSusu !== -1) {
  keranjang.splice(indexSusu, 1);
}
prosesTransaksi(keranjang, true);

console.log("\n--- Skenario 4: Uji input tidak valid (kosong, abc, 0, -1, 1.5) ---");
const inputTidakValid = ["", "abc", 0, -1, 1.5];
for (const contoh of inputTidakValid) {
  const hasil = validasiKuantitas(contoh);
  console.log(hasil.pesan);
}