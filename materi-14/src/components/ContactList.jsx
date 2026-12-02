import { useTheme } from "../context/ThemeContext";

function ContactList({ contacts, loading, error, onRetry, onEdit, onDelete }) {
  const { theme } = useTheme();

  if (loading) {
    return (
      <section className={`list-section list-${theme}`}>
        <div className="state-box">Memuat daftar kontak...</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className={`list-section list-${theme}`}>
        <div className="state-box state-error">
          <p>Gagal memuat kontak.</p>
          <button type="button" className="btn-retry" onClick={onRetry}>
            Coba lagi
          </button>
        </div>
      </section>
    );
  }

  if (contacts.length === 0) {
    return (
      <section className={`list-section list-${theme}`}>
        <div className="state-box">Belum ada kontak.</div>
      </section>
    );
  }

  return (
    <section className={`list-section list-${theme}`}>
      <div className="list-header">
        <h2>Daftar Kontak ({contacts.length})</h2>
      </div>
      <ul className="contact-list">
        {contacts.map((contact) => (
          <li key={contact.id} className="contact-item">
            <div className="contact-detail">
              <div className="contact-top">
                <strong className="contact-name">{contact.nama}</strong>
                <span className="badge">{contact.kategori}</span>
              </div>
              <p className="contact-email">{contact.email}</p>
              <span className="contact-id">ID: {contact.id}</span>
            </div>

            <div className="contact-actions">
              <button
                type="button"
                className="btn-edit"
                onClick={() => onEdit(contact)}
              >
                Edit
              </button>
              <button
                type="button"
                className="btn-delete"
                onClick={() => onDelete(contact.id)}
              >
                Hapus
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ContactList;