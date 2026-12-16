// src/App.jsx (Iterasi 3: SummaryCard + TransactionForm + TransactionList)
import { useState, useEffect } from "react";
import "./App.css";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import SummaryCard from "./components/SummaryCard";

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

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>
          <h1>Pencatat Keuangan Harian</h1>
        </h1>
        <p>Spec-Driven Vibe Coding, GitHub Workflow & Vercel</p>
      </header>
      <section className="kartu">
        <h2>Ringkasan Saldo</h2>
        <SummaryCard transactions={transactions} />
      </section>
      <section className="kartu">
        <h2>Tambah Transaksi</h2>
        <TransactionForm onAddTransaction={handleAddTransaction} />
      </section>
      <section className="kartu">
        <h2>Daftar Transaksi</h2>
        <TransactionList transactions={transactions} onDeleteTransaction={handleDeleteTransaction} />
      </section>
    </div>
  );
}

export default App;
