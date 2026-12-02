import { useState, useEffect } from "react";

function ContactForm({ editingContact, onSave, onCancelEdit }) {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [kategori, setKategori] = useState("Teman");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingContact) {
      setNama(editingContact.nama);
      setEmail(editingContact.email);
      setKategori(editingContact.kategori);
      setErrors({});
    } else {
      setNama("");
      setEmail("");
      setKategori("Teman");
      setErrors({});
    }
  }, [editingContact]);

  const validasiForm = () => {
    const pesanError = {};
    if (!nama.trim()) {
      pesanError.nama = "Nama wajib diisi.";
    }
    if (!email.trim()) {
      pesanError.email = "Email wajib diisi.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      pesanError.email = "Format email tidak valid (contoh: andi@example.com).";
    }
    setErrors(pesanError);
    return Object.keys(pesanError).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validasiForm()) return;

    onSave({
      id: editingContact ? editingContact.id : null,
      nama: nama.trim(),
      email: email.trim(),
      kategori
    });

    if (!editingContact) {
      setNama("");
      setEmail("");
      setKategori("Teman");
    }
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form" noValidate>
      <div className="form-title">
        {editingContact ? `Edit Kontak (ID: ${editingContact.id})` : "Tambah Kontak Baru"}
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="nama">Nama</label>
          <input
            id="nama"
            type="text"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Nama lengkap"
          />
          {errors.nama && <span className="error-msg">{errors.nama}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@example.com"
          />
          {errors.email && <span className="error-msg">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="kategori">Kategori</label>
          <select
            id="kategori"
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
          >
            <option value="Teman">Teman</option>
            <option value="Kampus">Kampus</option>
            <option value="Kerja">Kerja</option>
            <option value="Keluarga">Keluarga</option>
          </select>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {editingContact ? "Simpan Perubahan" : "Simpan"}
        </button>
        {editingContact && (
          <button type="button" className="btn-secondary" onClick={onCancelEdit}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

export default ContactForm;