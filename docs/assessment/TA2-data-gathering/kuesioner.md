# Kuesioner TA2

## Instrumen aktual — disebar 9 Desember 2026

- **Judul form:** Survei Kebutuhan Pengguna Cari Aja Dulu (Google Forms).
- **Teks pembuka:** dikutip lengkap di [README TA2](README.md#metadata-survei).
- **Aturan form:** semua pertanyaan wajib diisi. Tidak ada opsi "Lainnya", butir persetujuan eksplisit, maupun pertanyaan penyaring. Email responden tidak dikumpulkan.
- **ID pertanyaan:** S1–S6. Penamaan Q1–Q6 pada prompt sebelumnya sama dengan S1–S6. Jangan dicampur dengan Q01–Q15, yang merupakan instrumen rencana (lihat bagian terakhir).

Teks pertanyaan dan opsi ditulis persis seperti di form, dengan urutan opsi sesuai form.

| ID | Pertanyaan | Tipe | Opsi |
| --- | --- | --- | --- |
| S1 | Seberapa sering Anda mencari informasi mengenai smartphone sebelum membeli HP? | Pilihan tunggal | Hanya ketika ingin membeli HP. / 1–2 kali dalam sebulan. / 3–4 kali dalam sebulan. / Hampir setiap hari. |
| S2 | Dari mana biasanya Anda mendapatkan informasi atau review mengenai smartphone? | Kotak centang (boleh lebih dari satu) | YouTube / TikTok / Google / Website spesifikasi smartphone / Marketplace / Forum atau komunitas teknologi |
| S3 | Apa kesulitan terbesar yang Anda alami ketika memilih smartphone? | Pilihan tunggal | Sulit membandingkan spesifikasi dari berbagai HP. / Tidak memahami istilah atau spesifikasi teknis. / Sulit menentukan HP yang sesuai dengan budget. / Sulit mengetahui apakah review yang diberikan dapat dipercaya. / Terlalu banyak pilihan sehingga bingung menentukan pilihan. |
| S4 | Faktor apa yang paling Anda prioritaskan ketika memilih smartphone? | Pilihan tunggal | Harga / Performa atau chipset / Kamera / Baterai / RAM dan penyimpanan |
| S5 | Seberapa besar pengaruh review dari content creator atau influencer teknologi terhadap keputusan Anda membeli smartphone? | Skala linear 1–5 | 1 = Tidak berpengaruh, 5 = Sangat berpengaruh |
| S6 | Fitur apa yang paling Anda butuhkan dari website Cari Aja Dulu? | Pilihan tunggal | Melihat smartphone yang sedang dibahas kreator. / Mencari HP berdasarkan budget dan spesifikasi. / Membandingkan beberapa smartphone sekaligus. / Mendapatkan rekomendasi HP melalui Smart Finder. / Melihat penjelasan spesifikasi dengan bahasa sederhana. |

### Struktur data privat

Kolom yang dipakai untuk menyimpan jawaban di ruang privat tim tercantum di [header CSV](jawaban-kuesioner-template.csv). Pada ekspor Google Forms, pilihan S2 digabung dalam satu sel dengan pemisah koma, dan S5 berupa angka 1–5. Jawaban per responden tidak disimpan di repository.

## Rencana awal — tidak disebar

Bagian ini adalah **instrumen rencana** dari Fase 1. Instrumen ini tidak pernah disebar dan tidak menghasilkan data. Isinya disimpan tanpa perubahan sebagai catatan riwayat proyek.

> Bacakan atau tampilkan lembar persetujuan terlebih dahulu. Waktu pengisian sekitar 5–8 menit, untuk diperiksa saat pilot. Untuk pertanyaan tentang pengalaman, pikirkan pencarian HP terakhir atau persiapan pembelian yang sedang dilakukan.

| ID | Pertanyaan | Bentuk jawaban |
| --- | --- | --- |
| Q01 | Apakah Anda berusia 18 tahun atau lebih? | Ya / Tidak. Jika Tidak, akhiri. |
| Q02 | Apakah Anda berdomisili di Indonesia? | Ya / Tidak. Jika Tidak, akhiri. |
| Q03 | Kapan Anda terakhir mencari, membandingkan, atau membeli HP, atau kapan Anda berencana mulai? | Dalam 12 bulan terakhir / Dalam 6 bulan ke depan / Keduanya / Di luar periode tersebut. Opsi terakhir mengakhiri formulir. |
| Q04 | Perangkat apa yang paling sering Anda pakai untuk mencari informasi HP? | HP / Laptop atau PC / Tablet / Lainnya / Belum melakukan pencarian. |
| Q05 | Ke mana Anda pergi pertama kali saat mulai mencari informasi HP? | Mesin pencari / Marketplace / Situs spesifikasi / YouTube / TikTok / Forum atau komunitas / Keluarga atau teman / Toko fisik / Lainnya / Belum mencari. |
| Q06 | Seberapa sulit menemukan informasi yang Anda perlukan untuk memilih HP? | Pilihan tunggal, skala 1 sangat mudah sampai 5 sangat sulit, atau Belum mencari. |
| Q07 | Bagian mana dari proses pencarian yang paling memakan waktu? | Menemukan model / Mengecek harga / Memahami spesifikasi / Membandingkan model / Menilai ulasan / Lainnya / Belum mencari / Tidak ada. |
| Q08 | Seberapa penting harga dan spesifikasi bagi keputusan Anda? | Dua baris terpisah, masing-masing skala 1 tidak penting sampai 5 sangat penting, atau Belum tahu. |
| Q09 | Berapa anggaran maksimal yang Anda pertimbangkan? | Di bawah Rp2 juta / Rp2 juta–<Rp3 juta / Rp3 juta–<Rp5 juta / Rp5 juta–<Rp8 juta / Rp8 juta–Rp12 juta / Di atas Rp12 juta / Belum menentukan / Lewati. |
| Q10 | Bagaimana ulasan kreator memengaruhi keputusan Anda? | Skala 1 tidak berpengaruh sampai 5 sangat berpengaruh, atau Belum pernah memakai ulasan. |
| Q11 | Informasi apa yang Anda cari untuk mempercayai klaim dalam sebuah ulasan? | Pilih semua yang sesuai: demonstrasi atau hasil pengujian / spesifikasi produsen / sumber harga / alasan yang dijelaskan / ulasan lain / penjelasan sponsor / lainnya / tidak ada. |
| Q12 | Seberapa percaya Anda pada klaim bahwa HP yang ramai dibicarakan akan cocok untuk kebutuhan Anda? | Skala 1 tidak percaya sampai 5 sangat percaya, atau Belum tahu. |
| Q13 | Informasi apa yang perlu terlihat berdampingan saat membandingkan HP? | Pilih sampai tiga: harga / performa / kamera / baterai / layar / RAM dan penyimpanan / ukuran dan berat / lainnya / tidak perlu perbandingan. |
| Q14 | Jika masih ragu setelah melihat dua HP, bantuan apa yang paling ingin Anda gunakan? | Panduan bertahap / Simpan kandidat / Buka ulasan / Lihat perbedaan spesifikasi / Lainnya / Tidak perlu bantuan. |
| Q15 | Ceritakan satu tampilan, istilah, atau langkah yang ingin Anda ubah ketika mencari HP di perangkat yang biasanya Anda pakai. | Jawaban terbuka, opsional. Minta peserta tidak memasukkan nama, akun, atau detail pribadi. |

Perbedaan utama dengan instrumen aktual: tidak ada pertanyaan penyaring (Q01–Q03), perangkat (Q04), budget (Q09), kepercayaan terhadap tren viral (Q12), informasi yang perlu dibandingkan (Q13), atau jawaban terbuka (Q15). Karena itu, hal-hal tersebut tercatat sebagai "tidak diukur survei" di [traceability](../../REQUIREMENTS_TRACEABILITY.md).
