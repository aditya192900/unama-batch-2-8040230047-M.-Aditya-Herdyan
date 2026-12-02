import { useTheme } from "../context/ThemeContext";

function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={`app-header header-${theme}`}>
      <div>
        <h1>Buku Kontak</h1>
        <p className="subtitle">Kelola daftar relasi dan kontak penting secara lokal.</p>
      </div>
      <button type="button" className="btn-theme" onClick={toggleTheme}>
        {theme === "light" ? "Mode gelap" : "Mode terang"}
      </button>
    </header>
  );
}

export default Header;