// src/App.jsx (Fondasi Awal)
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [transactions] = useState(() => {
    const saved = localStorage.getItem("catatan-keuangan-transaksi");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("catatan-keuangan-transaksi", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Catatan Keuangan Pribadi</h1>
        <p>Spec-Driven Vibe Coding, GitHub Workflow & Vercel</p>
      </header>
      <p>Total transaksi tersimpan: {transactions.length}</p>
    </div>
  );
}

export default App;
