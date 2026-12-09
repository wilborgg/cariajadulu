# TA2 — Data gathering

| Teknik | Status |
| --- | --- |
| Kuesioner online, 6 pertanyaan (S1–S6) | **COMPLETED — 22 RESPONS** |
| Wawancara semi-terstruktur | **TIDAK DILAKUKAN (keputusan tim)** |

TA2 hanya memakai satu teknik pengumpulan data, yaitu kuesioner online. Hasil lengkapnya ada di [analisis](analisis.md). Status rubrik LO3 dicatat apa adanya di [pemetaan rubrik](../../RUBRIC_MAPPING.md).

## Posisi survei dalam riwayat proyek

- Survei diisi pada 9 Desember 2026, bersamaan dengan penyelesaian Prototype V2 (commit `f9818af`, tag `prototype-v2`).
- Prototype V1 dan V2 dirancang dari kebutuhan PROVISIONAL tim, **bukan** dari hasil survei ini.
- Survei dipakai sebagai masukan untuk Prototype V3 dan sebagai validasi sebagian terhadap requirement V2. Lihat [TA3](../TA3-user-task-analysis/README.md) dan [backlog revisi V3](../TA6-evaluation/backlog-revisi-v3.md).

## Metadata survei

| Aspek | Keterangan |
| --- | --- |
| Judul form | Survei Kebutuhan Pengguna Cari Aja Dulu (Google Forms) |
| Instrumen | 6 pertanyaan, ID S1–S6. Teks lengkap di [kuesioner](kuesioner.md). |
| Penyebaran | Grup WhatsApp angkatan, 9 Desember 2026 |
| Rentang pengisian | Sekitar pukul 20.06–22.13 WIB. Timestamp per respons tidak dicantumkan. |
| Penutupan form | Tim menutup form setelah respons ke-22 |
| Jumlah respons | 22. Semua pertanyaan wajib diisi, sehingga tidak ada jawaban kosong. |
| Bentuk pertanyaan | Semua wajib diisi. Tidak ada opsi "Lainnya". |
| Persetujuan | Tidak ada butir persetujuan eksplisit. Yang ada hanya teks pembuka berisi tujuan survei dan penggunaan jawaban. Lihat [catatan persetujuan](persetujuan.md). |
| Email responden | Tidak dikumpulkan |
| Pertanyaan penyaring (usia, domisili, jurusan, dan sejenisnya) | Tidak ada |
| Jurusan dan komposisi sampel | Tidak tercatat |
| Apakah anggota tim ikut mengisi | Tidak tercatat |
| Prototipe diperlihatkan ke responden | Tidak. S6 menyebut nama fitur "Smart Finder" tanpa penjelasan. |
| Wawancara | Tidak dilakukan (keputusan tim). [Panduan wawancara](wawancara.md) tetap disimpan sebagai instrumen rencana yang tidak digunakan. |

Teks pembuka form:

> Halo! Kami merupakan mahasiswa yang sedang mengembangkan sebuah website bernama Cari Aja Dulu untuk membantu masyarakat menemukan informasi, mencari, dan membandingkan smartphone sebelum melakukan pembelian.
>
> Survei ini bertujuan untuk memahami kebiasaan, kebutuhan, dan kesulitan pengguna ketika memilih smartphone.
>
> Pengisian survei ini membutuhkan waktu sekitar 3–5 menit. Seluruh jawaban akan digunakan untuk keperluan penelitian dan pengembangan proyek Human and Computer Interaction (HCI).
>
> Terima kasih atas partisipasinya!

## Tujuan dan cakupan pertanyaan

| Tujuan dari teks pembuka | Pertanyaan |
| --- | --- |
| Kebiasaan mencari informasi smartphone | S1 (frekuensi), S2 (sumber informasi) |
| Kesulitan ketika memilih smartphone | S3 |
| Kebutuhan dan prioritas | S4 (faktor prioritas), S5 (pengaruh review kreator), S6 (fitur yang paling dibutuhkan) |

Hal yang **tidak diukur** survei, antara lain: perangkat yang dipakai untuk mencari (HP atau laptop), rentang budget, kebutuhan menyimpan kandidat (Watchlist), konten TikTok kurasi, dan preferensi interface. Requirement yang bergantung pada hal tersebut diberi label TEAM-DECISION atau PROVISIONAL di [TA3](../TA3-user-task-analysis/README.md).

## Pengolahan data dan privasi

- Ekspor CSV Google Forms disimpan privat oleh tim di `research-private/`, yang tercantum di `.gitignore`. Repository hanya memuat angka agregat.
- Baris per responden, timestamp per respons, CSV mentah, dan turunannya tidak disimpan di repository.
- Angka di [analisis](analisis.md) dihitung ulang dari CSV dengan skrip Node tanpa dependency yang juga disimpan privat. Grafik SVG di [charts](charts/) dibuat dari CSV yang sama.

## Keterbatasan

1. Sampel convenience dari satu grup WhatsApp angkatan, dengan n = 22. Hasil hanya menggambarkan responden ini dan tidak dapat digeneralisasi ke populasi pembeli smartphone yang lebih luas.
2. Tidak ada pertanyaan penyaring, sehingga usia, domisili, jurusan, dan pengalaman membeli HP responden tidak diketahui.
3. Opsi jawaban tertutup tanpa "Lainnya". Jawaban di luar opsi tidak tertangkap.
4. Pertanyaan "terbesar" (S3) dan "paling" (S4, S6) memaksa responden memilih satu opsi. Opsi yang jarang dipilih belum tentu tidak penting.
5. S6 menyebut nama fitur prototipe ("Smart Finder") tanpa penjelasan, dan responden tidak melihat prototipe.
6. Hanya satu teknik pengumpulan data. Tidak ada wawancara untuk menggali alasan di balik jawaban.
7. Survei dilakukan bersamaan dengan penyelesaian V2, sehingga hasilnya tidak menjadi dasar desain V1 maupun V2.
8. Tidak ada butir persetujuan eksplisit.

Validasi lanjutan direncanakan melalui heuristic evaluation dan cognitive walkthrough (TA6), serta task usability testing (TA7).

## Isi folder

- [Kuesioner](kuesioner.md): instrumen aktual S1–S6 dan rencana awal Q01–Q15 yang tidak disebar.
- [Analisis](analisis.md): frekuensi, grafik, tabulasi silang, interpretasi, keterbatasan, dan implikasi desain.
- [Grafik](charts/): enam SVG statis, satu per pertanyaan.
- [Header CSV kuesioner](jawaban-kuesioner-template.csv): struktur kolom S1–S6, tanpa data.
- [Catatan persetujuan](persetujuan.md).
- [Panduan wawancara](wawancara.md) dan [header CSV wawancara](catatan-wawancara-template.csv): **TIDAK DIGUNAKAN — keputusan tim**.

<details>
<summary>Rencana awal TA2 — tidak dilaksanakan</summary>

Rencana awal memakai kombinasi kuesioner sekitar 15 pertanyaan (Q01–Q15) dan wawancara semi-terstruktur (W01–W09), dengan target minimal 20 respons kuesioner dan 3–5 wawancara. Rencana ini tidak disebar. ID Q01–Q15 dan W01–W09 adalah **instrumen rencana** dan tidak boleh dicampur dengan S1–S6.

| Sasaran rencana | Kuesioner rencana | Wawancara rencana |
| --- | --- | --- |
| O1 · Mengetahui konteks, perangkat, dan urutan pencarian HP | Q01–Q05 | W01–W02 |
| O2 · Memahami hambatan, keputusan anggaran, dan interpretasi spesifikasi | Q06–Q09 | W03–W04 |
| O3 · Memahami peran kreator, sumber, dan klaim viral | Q10–Q12 | W05–W06 |
| O4 · Menentukan kebutuhan perbandingan, penyimpanan, dan panduan | Q13–Q15 | W07–W09 |

Kriteria rekrutmen rencana (usia 18 tahun ke atas, berdomisili di Indonesia, dan sedang atau akan mencari HP) tidak diterapkan pada survei aktual karena form tidak memuat pertanyaan penyaring.

</details>
