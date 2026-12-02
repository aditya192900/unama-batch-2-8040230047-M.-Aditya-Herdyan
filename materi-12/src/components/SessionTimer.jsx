import { useState, useEffect } from "react";
import CustomButton from "./CustomButton";

function formatWaktu(totalDetik) {
  const menit = String(Math.floor(totalDetik / 60)).padStart(2, "0");
  const detik = String(totalDetik % 60).padStart(2, "0");
  return `${menit}:${detik}`;
}

function SessionTimer() {
  const [detik, setDetik] = useState(0);
  const [aktif, setAktif] = useState(false);

  useEffect(() => {
    if (!aktif) return;

    const intervalId = setInterval(() => {
      setDetik((prev) => prev + 1);
    }, 1000);

    // Cleanup saat dijeda atau saat komponen dilepas (unmount)
    return () => clearInterval(intervalId);
  }, [aktif]);

  const handleMulai = () => setAktif(true);
  const handleJeda = () => setAktif(false);
  const handleReset = () => {
    setAktif(false);
    setDetik(0);
  };

  return (
    <section className="timer-box" aria-label="Penghitung Waktu Sesi">
      <div className="timer-header">
        <span className="timer-label">Waktu sesi</span>
        <span className={`timer-status ${aktif ? "status-on" : "status-off"}`}>
          {aktif ? "Berjalan" : "Berhenti"}
        </span>
      </div>

      <div className="timer-display">{formatWaktu(detik)}</div>

      <div className="timer-controls">
        <CustomButton variant="primary" onClick={handleMulai} disabled={aktif}>
          Mulai
        </CustomButton>
        <CustomButton variant="warning" onClick={handleJeda} disabled={!aktif}>
          Jeda
        </CustomButton>
        <CustomButton variant="secondary" onClick={handleReset} disabled={detik === 0 && !aktif}>
          Reset
        </CustomButton>
      </div>
    </section>
  );
}

export default SessionTimer;