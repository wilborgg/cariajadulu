# TA6 — Lembar evaluasi heuristik Nielsen

Template untuk Fase 3. Tim dapat membuat satu salinan per evaluator dan melakukan penilaian individual sebelum menggabungkan temuan.

## Persiapan

- Evaluator [kode evaluator] · tanggal [WIB] · build/tag [versi] · perangkat/browser [detail] · tema [gelap/terang].
- Jalankan tugas utama dalam [panduan cognitive walkthrough](cognitive-walkthrough.md). Periksa status kosong, umpan balik aksi, dan pesan pemulihan saat ditemukan.
- Catat langkah reproduksi, kondisi awal, bukti layar, dampak, dan tingkat keparahan. Gabungkan duplikat setelah evaluasi individual selesai. Komunikasikan perbedaan penilaian evaluator.

| ID | Heuristik | Pertanyaan pemeriksaan |
| --- | --- | --- |
| H1 | Visibility of system status | Apakah pengguna melihat filter, sumber data, progres, dan perubahan daftar? |
| H2 | Match between system and real world | Apakah label sesuai cara pembeli Indonesia berbicara tentang HP, budget, dan ulasan? |
| H3 | User control and freedom | Apakah pengguna bisa menghapus pilihan, mengubah filter, kembali, dan mengurungkan tindakan? |
| H4 | Consistency and standards | Apakah pola tombol, label, dan status seragam di semua halaman dan tema? |
| H5 | Error prevention | Apakah batas Compare dan validasi wizard mencegah keadaan yang membingungkan? |
| H6 | Recognition rather than recall | Apakah model, kriteria aktif, dan status yang diperlukan mudah dikenali? |
| H7 | Flexibility and efficiency | Apakah pencarian, shortcut, dan filter cepat membantu pengguna yang datang dengan tujuan jelas? |
| H8 | Aesthetic and minimalist design | Apakah konten utama mendapat prioritas dan rincian dapat dibuka ketika perlu? |
| H9 | Help users recognize, diagnose, and recover from errors | Apakah pengguna memahami kegagalan dan melihat langkah pemulihan yang bisa dilakukan? |
| H10 | Help and documentation | Apakah sumber data dan keterbatasan daftar mudah ditemukan saat dibutuhkan? |

Gunakan severity 0 untuk tanpa masalah, 1 untuk kosmetik, 2 untuk gangguan ringan, 3 untuk hambatan besar dengan jalur pemulihan, dan 4 untuk hambatan yang mencegah tugas penting. Pertimbangkan frekuensi, dampak, serta apakah pengguna bisa pulih.

| Finding ID | Halaman dan langkah | Heuristik | Deskripsi dan dampak | Bukti | Severity 0–4 | Rekomendasi | Revisi | Hasil retest |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [HE-E01-01] | [halaman, kondisi, langkah] | [H1–H10] | [observasi] | [screenshot/catatan] | [0–4] | [perubahan] | [setelah persetujuan] | [hasil aktual] |

Format ID temuan: `HE-` diikuti kode evaluator dan nomor urut, misalnya `HE-E01-01`. Prefix ini membedakan temuan heuristic evaluation dari item `SRV-` di [backlog revisi V3](backlog-revisi-v3.md), yang berasal dari survei TA2.

Gunakan bukti dari evaluator manusia, pemeriksaan otomatis, dan review berbantuan AI pada kolom atau lampiran terpisah. [Heuristik Nielsen](https://www.nngroup.com/articles/ten-usability-heuristics/) · [Panduan evaluasi heuristik](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/)
