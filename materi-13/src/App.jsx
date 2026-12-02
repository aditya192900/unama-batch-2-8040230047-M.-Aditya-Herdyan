import { useState, useRef, useMemo, useCallback } from "react";
import TaskItem from "./components/TaskItem";
import "./App.css";

function App() {
  const [daftarTugas, setDaftarTugas] = useState([]);
  const [judulBaru, setJudulBaru] = useState("");
  const [kataKunci, setKataKunci] = useState("");

  // useRef untuk mengembalikan fokus ke input judul setelah menambah tugas
  const inputJudulRef = useRef(null);
  // Counter ref agar pembuatan ID unik tetap aman meski dipanggil berturut-turut dalam 1 milidetik
  const idCounterRef = useRef(1);

  const buatIdUnik = () => {
    const id = `tugas-${Date.now()}-${idCounterRef.current}`;
    idCounterRef.current += 1;
    return id;
  };

  // Tambah tugas manual
  const handleTambahTugas = (event) => {
    event.preventDefault();
    const judulBersih = judulBaru.trim();
    if (!judulBersih) {
      inputJudulRef.current?.focus();
      return;
    }

    const tugasBaru = {
      id: buatIdUnik(),
      judul: judulBersih,
      selesai: false
    };

    setDaftarTugas((prev) => [...prev, tugasBaru]);
    setJudulBaru("");
    inputJudulRef.current?.focus();
  };

  // Fitur "Tambah 3 contoh": memanggil functional state updater 3 kali dalam satu event
  const handleTambahTigaContoh = () => {
    const contoh1 = { id: buatIdUnik(), judul: "Latihan DOM", selesai: false };
    const contoh2 = { id: buatIdUnik(), judul: "Belajar React Hooks", selesai: false };
    const contoh3 = { id: buatIdUnik(), judul: "Rangkuman CSS Grid", selesai: false };

    setDaftarTugas((prev) => [...prev, contoh1]);
    setDaftarTugas((prev) => [...prev, contoh2]);
    setDaftarTugas((prev) => [...prev, contoh3]);
  };

  // useCallback dengan functional updater agar stabil untuk komponen memo & selalu memakai data terbaru
  const handleToggleStatus = useCallback((idTarget) => {
    setDaftarTugas((prev) =>
      prev.map((item) =>
        item.id === idTarget ? { ...item, selesai: !item.selesai } : item
      )
    );
  }, []);

  // useMemo untuk menghitung hasil pencarian tanpa membedakan huruf besar/kecil
  const hasilFilter = useMemo(() => {
    const query = kataKunci.trim().toLowerCase();
    if (!query) return daftarTugas;
    return daftarTugas.filter((item) =>
      item.judul.toLowerCase().includes(query)
    );
  }, [daftarTugas, kataKunci]);

  const sedangMencari = kataKunci.trim() !== "";

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Pengelola Tugas</h1>
        <p className="subtitle">Kelola target belajar harian dengan pencarian cepat.</p>
      </header>

      {/* Form tambah tugas & tombol Tambah 3 contoh */}
      <form onSubmit={handleTambahTugas} className="add-form">
        <input
          ref={inputJudulRef}
          type="text"
          value={judulBaru}
          onChange={(e) => setJudulBaru(e.target.value)}
          placeholder="Tulis judul tugas belajar..."
          aria-label="Judul tugas baru"
        />
        <button type="submit" className="btn-primary">
          Tambah
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={handleTambahTigaContoh}
        >
          Tambah 3 contoh
        </button>
      </form>

      {/* Kolom pencarian */}
      <div className="search-box">
        <label htmlFor="cari-tugas" className="search-label">
          Cari
        </label>
        <input
          id="cari-tugas"
          type="search"
          value={kataKunci}
          onChange={(e) => setKataKunci(e.target.value)}
          placeholder="Ketik kata kunci (misal: dom)..."
        />
      </div>

      {/* Info ringkasan hasil */}
      <div className="status-bar">
        <span>
          {sedangMencari
            ? `Filter menampilkan ${hasilFilter.length} hasil.`
            : `Total ${daftarTugas.length} tugas tersimpan.`}
        </span>
      </div>

      {/* Conditional rendering untuk 3 kondisi */}
      {daftarTugas.length === 0 ? (
        <div className="empty-box">
          Belum ada tugas belajar. Tambahkan tugas baru atau klik &ldquo;Tambah 3 contoh&rdquo;.
        </div>
      ) : hasilFilter.length === 0 ? (
        <div className="empty-box">Tidak ada tugas yang cocok.</div>
      ) : (
        <ul className="task-list">
          {hasilFilter.map((tugas) => (
            <TaskItem
              key={tugas.id}
              tugas={tugas}
              onToggleStatus={handleToggleStatus}
            />
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;