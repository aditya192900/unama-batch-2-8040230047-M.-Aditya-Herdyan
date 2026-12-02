import { useState } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { useContacts } from "./hooks/useContacts";
import Header from "./components/Header";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import "./App.css";

function BukuKontakContent() {
  const { theme } = useTheme();
  const {
    contacts,
    loading,
    error,
    retry,
    addContact,
    editContact,
    deleteContact
  } = useContacts();

  const [editingContact, setEditingContact] = useState(null);

  const handleSave = (data) => {
    if (data.id) {
      editContact(data);
      setEditingContact(null);
    } else {
      addContact(data);
    }
  };

  const handleDelete = (id) => {
    if (editingContact && editingContact.id === id) {
      setEditingContact(null);
    }
    deleteContact(id);
  };

  return (
    <div className={`page-wrapper theme-${theme}`}>
      <main className="app-container">
        <Header />

        <ContactForm
          editingContact={editingContact}
          onSave={handleSave}
          onCancelEdit={() => setEditingContact(null)}
        />

        <ContactList
          contacts={contacts}
          loading={loading}
          error={error}
          onRetry={retry}
          onEdit={(contact) => setEditingContact(contact)}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BukuKontakContent />
    </ThemeProvider>
  );
}

export default App;