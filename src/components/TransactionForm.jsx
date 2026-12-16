// src/components/TransactionForm.jsx
import { useState } from "react";

const hariIni = () => new Date().toLocaleDateString("en-CA"); // format YYYY-MM-DD

function TransactionForm({ onAddTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Pengeluaran");
  const [date, setDate] = useState(hariIni());

  const nominal = Number(amount);
  const terlaluPanjang = title.length > 50;
  const nominalValid = amount !== "" && Number.isInteger(nominal) && nominal > 0;
  const tidakValid = title.trim() === "" || terlaluPanjang || !nominalValid || date === "";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tidakValid) return;
    onAddTransaction({
      id: Date.now(),
      title: title.trim(),
      amount: nominal,
      type,
      date,
    });
    setTitle("");
    setAmount("");
    setType("Pengeluaran");
    setDate(hariIni());
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="baris">
        <input className="input" type="text" placeholder="Judul transaksi (maks. 50 karakter)..." value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className="input" type="number" min="1" step="1" placeholder="Nominal (Rp)" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </div>
      <div className="baris" style={{ marginTop: "8px" }}>
        <select className="select" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="Pemasukan">Pemasukan</option>
          <option value="Pengeluaran">Pengeluaran</option>
        </select>
        <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <button className="tombol" type="submit" disabled={tidakValid}>
          Tambah
        </button>
      </div>
      {terlaluPanjang && <p className="galat">Judul maksimal 50 karakter ({title.length}/50).</p>}
      {amount !== "" && !nominalValid && <p className="galat">Nominal harus bilangan bulat lebih dari 0.</p>}
    </form>
  );
}

export default TransactionForm;
