// src/components/SummaryCard.jsx
import { formatRupiah } from "../utils/formatRupiah";

function SummaryCard({ transactions }) {
  const totalPemasukan = transactions.reduce((jumlah, t) => (t.type === "Pemasukan" ? jumlah + t.amount : jumlah), 0);
  const totalPengeluaran = transactions.reduce((jumlah, t) => (t.type === "Pengeluaran" ? jumlah + t.amount : jumlah), 0);
  const saldo = totalPemasukan - totalPengeluaran;

  return (
    <div className="ringkasan">
      <div className="kotak-ringkasan">
        <span>Total Pemasukan</span>
        <strong className="nominal-pemasukan">{formatRupiah(totalPemasukan)}</strong>
      </div>
      <div className="kotak-ringkasan">
        <span>Total Pengeluaran</span>
        <strong className="nominal-pengeluaran">{formatRupiah(totalPengeluaran)}</strong>
      </div>
      <div className="kotak-ringkasan">
        <span>Saldo</span>
        <strong className={saldo < 0 ? "saldo-negatif" : ""}>{formatRupiah(saldo)}</strong>
      </div>
    </div>
  );
}

export default SummaryCard;
