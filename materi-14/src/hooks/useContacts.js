import { useReducer, useEffect, useCallback } from "react";

const initialState = {
  contacts: [],
  loading: true,
  error: null
};

function contactsReducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, error: null, contacts: action.payload };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "ADD_CONTACT":
      return {
        ...state,
        contacts: [...state.contacts, action.payload]
      };
    case "EDIT_CONTACT":
      return {
        ...state,
        contacts: state.contacts.map((item) =>
          item.id === action.payload.id
            ? {
                ...item,
                nama: action.payload.nama,
                email: action.payload.email,
                kategori: action.payload.kategori
              }
            : item
        )
      };
    case "DELETE_CONTACT":
      return {
        ...state,
        contacts: state.contacts.filter((item) => item.id !== action.payload)
      };
    default:
      return state;
  }
}

export function useContacts() {
  const [state, dispatch] = useReducer(contactsReducer, initialState);

  const fetchContacts = useCallback(async () => {
    dispatch({ type: "FETCH_START" });
    try {
      const response = await fetch("/contacts.json", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("Format data kontak tidak valid.");
      }
      dispatch({ type: "FETCH_SUCCESS", payload: data });
    } catch (err) {
      dispatch({
        type: "FETCH_ERROR",
        payload: err.message || "Gagal memuat kontak."
      });
    }
  }, []);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const addContact = (data) => {
    const newContact = {
      id: `ktk-${Date.now()}`,
      nama: data.nama,
      email: data.email,
      kategori: data.kategori
    };
    dispatch({ type: "ADD_CONTACT", payload: newContact });
  };

  const editContact = (updatedContact) => {
    dispatch({ type: "EDIT_CONTACT", payload: updatedContact });
  };

  const deleteContact = (id) => {
    dispatch({ type: "DELETE_CONTACT", payload: id });
  };

  return {
    contacts: state.contacts,
    loading: state.loading,
    error: state.error,
    retry: fetchContacts,
    addContact,
    editContact,
    deleteContact
  };
}