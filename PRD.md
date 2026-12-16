# Product Requirements Document (PRD) — Catatan Keuangan Pribadi

## 1. Tujuan Produk

Membangun aplikasi web berbasis React untuk mencatat pemasukan dan pengeluaran pribadi,
menampilkan daftar transaksi dengan filter jenis, serta menghitung total pemasukan,
total pengeluaran, dan saldo. Data tersimpan otomatis di browser.

## 2. Pembagian Modul Fitur (Iteratif, satu iterasi = satu Pull Request)

### Iterasi 1: `src/components/TransactionForm.jsx` (PR 1: `fitur/form-transaksi`)

- Input teks judul (`title`), wajib diisi, maksimal 50 karakter.
- Input angka nominal (`amount`), bilangan bulat lebih dari 0.
- Dropdown jenis (`type`): `"Pemasukan"` atau `"Pengeluaran"`.
- Input tanggal (`date`) berformat `YYYY-MM-DD`, bawaan hari ini.
- Tombol submit nonaktif jika data belum valid; saat dikirim memanggil prop
  `onAddTransaction(newTransaction)` lalu mengosongkan form.

### Iterasi 2: `src/components/TransactionList.jsx` (PR 2: `fitur/daftar-transaksi`)

- Menerima props: `transactions` dan `onDeleteTransaction`.
- Tiga tombol filter lokal: `"Semua"`, `"Pemasukan"`, `"Pengeluaran"`.
- Setiap item menampilkan judul, tanggal, badge jenis, nominal berformat Rupiah, dan tombol Hapus.
- Urutan tampil: tanggal terbaru di atas, tanpa mengubah array aslinya.
- Menampilkan pesan informatif jika daftar pada filter tersebut kosong.

### Iterasi 3: `src/components/SummaryCard.jsx` (PR 3: `fitur/ringkasan-saldo`)

- Menerima prop `transactions`.
- Menampilkan total pemasukan, total pengeluaran, dan saldo (pemasukan dikurangi pengeluaran).
- Dihitung dengan `.reduce()` tanpa mengubah array; saldo negatif ditampilkan merah.

## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)

State array `transactions` di `src/App.jsx` menyimpan objek dengan kunci persis berikut:

```json
{
  "id": 1734230000000,
  "title": "Gaji bulanan",
  "amount": 3000000,
  "type": "Pemasukan",
  "date": "2026-12-01"
}
```

## 4. Kriteria Penerimaan (Acceptance Criteria)

1. Pembaruan state array wajib immutable (`[...transactions, newTransaction]`, `.filter()`).
2. Data tersimpan otomatis di `localStorage` dengan kunci `"catatan-keuangan-transaksi"`.
3. Nominal selalu ditampilkan lewat fungsi `formatRupiah` di `src/utils/formatRupiah.js`.
4. Proyek lolos `npm run build` tanpa error maupun warning.
5. Aplikasi ter-deploy di Vercel dan dapat diakses publik.
