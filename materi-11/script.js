const formChecklist = document.querySelector("#form-checklist");
const inputJudul = document.querySelector("#input-judul");
const pesanError = document.querySelector("#pesan-error");
const pesanKosong = document.querySelector("#pesan-kosong");
const daftarChecklist = document.querySelector("#daftar-checklist");
const jumlahAktifEl = document.querySelector("#jumlah-aktif");

// Memperbarui jumlah item aktif dan tampilan pesan daftar kosong
function perbaruiStatusDaftar() {
  const semuaItem = daftarChecklist.querySelectorAll(".checklist-item");
  const itemSelesai = daftarChecklist.querySelectorAll(".checklist-item.selesai");
  const aktif = semuaItem.length - itemSelesai.length;

  jumlahAktifEl.textContent = `${aktif} item aktif`;
  pesanKosong.hidden = semuaItem.length > 0;
}

// Membuat elemen <li> baru secara dinamis
function buatElemenItem(judul) {
  const li = document.createElement("li");
  li.className = "checklist-item";

  const infoDiv = document.createElement("div");
  infoDiv.className = "item-info";

  const ikonSpan = document.createElement("span");
  ikonSpan.className = "item-icon";
  ikonSpan.textContent = "○";

  const judulSpan = document.createElement("span");
  judulSpan.className = "item-title";
  judulSpan.textContent = judul;

  infoDiv.append(ikonSpan, judulSpan);

  const aksiDiv = document.createElement("div");
  aksiDiv.className = "item-actions";

  // Tombol ubah status dengan atribut aria-pressed
  const btnStatus = document.createElement("button");
  btnStatus.type = "button";
  btnStatus.className = "btn-status";
  btnStatus.setAttribute("aria-pressed", "false");
  btnStatus.textContent = "Selesai";

  btnStatus.addEventListener("click", () => {
    const sudahSelesai = li.classList.toggle("selesai");
    btnStatus.setAttribute("aria-pressed", String(sudahSelesai));
    btnStatus.textContent = sudahSelesai ? "Aktifkan" : "Selesai";
    ikonSpan.textContent = sudahSelesai ? "✓" : "○";
    perbaruiStatusDaftar();
  });

  // Tombol hapus item
  const btnHapus = document.createElement("button");
  btnHapus.type = "button";
  btnHapus.className = "btn-hapus";
  btnHapus.textContent = "Hapus";

  btnHapus.addEventListener("click", () => {
    li.remove();
    perbaruiStatusDaftar();
  });

  aksiDiv.append(btnStatus, btnHapus);
  li.append(infoDiv, aksiDiv);

  return li;
}

// Event submit form
formChecklist.addEventListener("submit", (event) => {
  event.preventDefault();

  const judulBersih = inputJudul.value.trim();

  if (judulBersih === "") {
    pesanError.hidden = false;
    inputJudul.focus();
    return;
  }

  pesanError.hidden = true;
  const itemBaru = buatElemenItem(judulBersih);
  daftarChecklist.appendChild(itemBaru);

  inputJudul.value = "";
  inputJudul.focus();
  perbaruiStatusDaftar();
});

// Inisialisasi status awal saat halaman dimuat
perbaruiStatusDaftar();