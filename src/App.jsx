// src/App.jsx (Iterasi 1: TransactionForm)
import { useState, useEffect } from "react";
import "./App.css";
import TransactionForm from "./components/TransactionForm";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("catatan-keuangan-transaksi");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("catatan-keuangan-transaksi", JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (newTransaction) => {
    setTransactions([...transactions, newTransaction]);
  };

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Catatan Keuangan Pribadi</h1>
        <p>Spec-Driven Vibe Coding, GitHub Workflow & Vercel</p>
      </header>
      <section className="kartu">
        <h2>Tambah Transaksi</h2>
        <TransactionForm onAddTransaction={handleAddTransaction} />
      </section>
      <p>Total transaksi tersimpan: {transactions.length}</p>
    </div>
  );
}

export default App;
