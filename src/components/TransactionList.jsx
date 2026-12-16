// src/components/TransactionList.jsx
import { useState } from "react";
import { formatRupiah } from "../utils/formatRupiah";

function formatTanggal(tanggal) {
  return new Date(`${tanggal}T00:00:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function TransactionList({ transactions, onDeleteTransaction }) {
  const [filter, setFilter] = useState("Semua");

  const tersaring = transactions.filter((t) => filter === "Semua" || t.type === filter);
  const tampil = [...tersaring].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);

  return (
    <div>
      <div className="baris">
        {["Semua", "Pemasukan", "Pengeluaran"].map((jenis) => (
          <button key={jenis} type="button" className={`tombol tombol-filter ${filter === jenis ? "aktif" : ""}`} onClick={() => setFilter(jenis)}>
            {jenis}
          </button>
        ))}
      </div>

      {tampil.length === 0 ? (
        <p className="kosong">Tidak ada transaksi pada kategori ini.</p>
      ) : (
        <ul className="daftar-transaksi">
          {tampil.map((t) => (
            <li key={t.id} className="item-transaksi">
              <span className="judul-transaksi">
                {t.title}
                <small>{formatTanggal(t.date)}</small>
              </span>
              <span className={`badge badge-${t.type.toLowerCase()}`}>{t.type}</span>
              <span className={`nominal-${t.type.toLowerCase()}`}>
                {t.type === "Pengeluaran" ? "-" : "+"}
                {formatRupiah(t.amount)}
              </span>
              <button type="button" className="tombol tombol-hapus" onClick={() => onDeleteTransaction(t.id)}>
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TransactionList;
