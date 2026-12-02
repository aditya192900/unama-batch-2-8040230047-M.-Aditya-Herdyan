import { useState } from "react";
import GreetingBanner from "./components/GreetingBanner";
import MentorCard from "./components/MentorCard";
import SessionTimer from "./components/SessionTimer";
import CustomButton from "./components/CustomButton";
import "./App.css";

function App() {
  const [tampilkanTimer, setTampilkanTimer] = useState(true);

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Panel Sesi Belajar</h1>
        <GreetingBanner />
      </header>

      <section className="mentor-grid" aria-label="Daftar Mentor">
        <MentorCard
          nama="Adit"
          keahlian="HTML/CSS"
          jadwal="Senin & Rabu, 19.00 WIB"
          className="card-blue"
          style={{ borderTop: "4px solid #2563eb" }}
        />
        <MentorCard
          nama="Andi"
          keahlian="JavaScript"
          jadwal="Selasa & Kamis, 19.30 WIB"
          className="card-teal"
          style={{ borderTop: "4px solid #0d9488", backgroundColor: "#f0fdfa" }}
        />
      </section>

      <div className="toggle-wrapper">
        <CustomButton
          variant="outline"
          onClick={() => setTampilkanTimer((prev) => !prev)}
        >
          {tampilkanTimer ? "Sembunyikan" : "Tampilkan"}
        </CustomButton>
      </div>

      {tampilkanTimer && <SessionTimer />}
    </main>
  );
}

export default App;