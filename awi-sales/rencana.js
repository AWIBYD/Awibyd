/* AWI Sales - Rencana Kunjungan Harian. Data tempat: Google Maps (dicek 23 Des 2026). */
(function () {
if (window.__awiRencana) return; window.__awiRencana = 1;
var app = document.querySelector('#app main'), dash = document.getElementById('v-dash');
if (!app || !dash) return;

/* [kategori, nama, alamat, lat, lng, placeId, telepon, catatan] */
var RUTE = {
1: { area: 'Tamalanrea - BTP', s: [
 ['RS','Cahaya Medika Hospital','Jl. Perintis Kemerdekaan No.217',-5.142,119.4776,'ChIJ6e_RYTLjvi0RtE2rDPEvwiI','085100909800'],
 ['Logistik','Bijanta Logistik Indonesia','Jl. Middle Ring Road, Tamalanrea Jaya',-5.1442,119.4817,'ChIJx5_kZ3Tjvi0RCzttRs3bjZE','08114623333'],
 ['RS','RS Unhas','Jl. Perintis Kemerdekaan Km.10',-5.1333,119.4944,'ChIJv-ONxd7jvi0RIr2HsVQ75i0','0411591331'],
 ['Instansi','Perwakilan BPKP Prov. Sulsel','Jl. Bumi Tamalanrea Permai No.3',-5.1316,119.4996,'ChIJ4SQ8Mq78vi0Rxa2plxHCZp4','0411590591'],
 ['Logistik','PT Riona Cargo','BTP Grand Central Blok M2',-5.1316,119.5007,'ChIJn3dnSq78vi0RGXlyRXOPNPM','0811411759'],
 ['PT','Sakti Mandiri Group','Jl. Perintis Kemerdekaan No.20, Kapasa',-5.1267,119.5017,'ChIJwTun80v9vi0RG7hUHuuZV5Q','082119103860'] ], x:
 ['Notaris','Notaris Dr. Mustahar, S.H., M.Kn','BTP, Ruko Blok M/1',-5.1316,119.5007,'ChIJT1vT4acCvy0RBGE4-RZ_5tE','085398325707'] },
2: { area: 'Daya - KIMA', s: [
 ['Logistik','PT Topan Logistik Internasional','Ruko Akasia Business Loft No.11, Tallasa City',-5.0985,119.4893,'ChIJn7Bq6sv9vi0RlYLaMESZka4','085257237067'],
 ['Logistik','PT Syafiqa Cargo & Logistik','Pasar Grosir Daya Blk E3 No.05',-5.098,119.4887,'ChIJez-nsx79vi0RxytcAILKaWg','085345406699'],
 ['PT','PT KIMA','Jl. Perintis Kemerdekaan KM.15',-5.1046,119.4979,'ChIJB2m1k4j8vi0RHYWNEuAUJUY','0411510158'],
 ['PT','PT Inbisco Niagatama Semesta (Mayora)','Jl. Kima Raya I Blk D1',-5.109,119.5014,'ChIJO6WpyoT8vi0RlBm2wsH7954','088905600013'],
 ['Logistik','SNG Cargo Makassar','Kima Square Blok E No.15',-5.1016,119.5101,'ChIJV05ctgD7vi0RXEpb3XtF93I','081296098056'],
 ['PT','PT Wira Kusuma','Jl. Perintis Kemerdekaan KM.16',-5.0947,119.5100,'ChIJtdM-ioL8vi0RoZBH8obCqhY','0411512475'] ], x:
 ['Notaris','Muh. Asyurah, S.H., M.Kn','Jl. Perintis Kemerdekaan No.81, Daya',-5.1073,119.5108,'ChIJE8aV8n37vi0RE5kxWzrK5Vk','0411587651'] },
3: { area: 'Panakkukang - Urip Sumoharjo', s: [
 ['Logistik','Rama Logistik Nusantara','Jl. Dirgantara 9, Paropo',-5.1468,119.4562,'ChIJ4YtZgrfjvi0RD_YMpq8K_D4','04114661109'],
 ['Instansi','Kantor Gubernur Sulsel','Jl. Urip Sumoharjo No.269',-5.1391,119.4524,'ChIJQ3Br6TL9vi0Rj9AFgCn4O7M',''],
 ['Rental','ARR Trans Rent Car','Jl. Pa’batangan No.81B, Pampang',-5.1339,119.4507,'ChIJ1Ug5XgD9vi0R0St8GMtwkXs','085255310323'],
 ['PT','Kantor-kantor PT di Graha Pena','Jl. Urip Sumoharjo No.20',-5.1369,119.4417,'ChIJd-nj9Qnlvi0RlxYN1lfSnAs','','Tanya resepsionis daftar tenant per lantai.'],
 ['RS','Primaya Hospital Makassar','Jl. Urip Sumoharjo No.43',-5.1351,119.4353,'ChIJY5OA1E79vi0RO-IYk-FjlhY','1500007'],
 ['CV','CV Dwi Prima Karya','Jl. Sukamulia No.23, Tamamaung',-5.1426,119.4408,'ChIJIRGh-evjvi0RhuPjMYu9Z80','081148002400'] ], x:
 ['Pengacara','Yusuf Laoh & Partners (Graha Pena)','Jl. Urip Sumoharjo No.20',-5.137,119.4417,'ChIJQfVYQ1D9vi0Rgjx-rgiOfvc',''] },
4: { area: 'Rappocini - Hertasning', s: [
 ['PT','PT Adhi Karya (Persero)','Jl. Letjen Hertasning Blk 2H No.02',-5.1693,119.4499,'ChIJASCYvmP7vi0R0PHPPGY2nKs',''],
 ['PT','PT SSI Makassar','Jl. Hertasning VII Blk E No.14',-5.1656,119.4389,'ChIJg-avdpPivi0RhQPMdXiAsE4',''],
 ['PT','PT Bintang Mandiri Jaya','Jl. Hertasning VI No.12P',-5.1644,119.4371,'ChIJATCFfpPivi0RQqpt5fwEQAs','04118765523'],
 ['Logistik','PT BGR Logistik Indonesia','Komp. Palm Mas No.7, Hertasning',-5.162,119.4399,'ChIJzeuiRMDivi0RKlLuHniiN3E','0411435221'],
 ['Instansi','Dinas Sosial Prov. Sulsel','Jl. A.P. Pettarani No.59',-5.1564,119.4372,'ChIJrefWw77ivi0RRowyOHJwBe8','0411452971'],
 ['Hotel','Vasaka Hotel Makassar','Jl. A.P. Pettarani No.88',-5.1607,119.4357,'ChIJFbkDU7_jvi0R3qv7EFy0-Bc','085256787898'] ], x:
 ['Notaris','Muh. Emil Gazali, S.H., M.Kn','Ruko Pettarani Center Blok B No.10',-5.1548,119.4364,'ChIJu6cyPibjvi0REhBxdUwY97I','085225166777'] },
5: { area: 'Pusat kota - Ahmad Yani', s: [
 ['CV','CV Jaya Makmur Sejahtera','Jl. Ahmad Yani No.37k',-5.1323,119.4114,'ChIJ7a7K3KUCvy0R4IlsHOjc86A','04113655135'],
 ['Instansi','Kantor Wali Kota Makassar','Jl. Ahmad Yani No.2',-5.1330,119.4078,'ChIJI8MrkK8Cvy0RgMlurh3gqz0','04113617007'],
 ['Bank','Bank BRI KC Ahmad Yani','Jl. Ahmad Yani No.8',-5.1328,119.4075,'ChIJOcpHg9bivi0R6UMXfNp4aqQ','1500017'],
 ['Bank','Bank Mandiri Cabang Kartini','Jl. R.A. Kartini No.19',-5.1364,119.4125,'ChIJuZTELqkCvy0R_a6V0CSrIc8','0411319443'],
 ['Hotel','Hotel Horison Ultima','Jl. Jend. Sudirman No.24',-5.1417,119.4144,'ChIJ87YW66gCvy0R72FDCAAlf3o','04113611555'],
 ['PT','PT Nindya Karya Makassar','Jl. Lamaddukelleng No.28',-5.1440,119.4108,'ChIJd1rvlFMdvy0Rr1nHggxup8Q','0411872597'] ], x:
 ['Pengacara','Kantor Hukum D.R.S & Partners','Jl. Jend. Sudirman No.5',-5.1348,119.4141,'ChIJMX3BPQD9vi0RIoSF1h2FfZg','082128574800','Alamat sama: PT Inet Global Indo. Mampir sekalian.'] },
6: { area: 'Boulevard - Pettarani (instansi tutup)', s: [
 ['CV','CV Global Teknik Makassar','Jl. Toddopuli II, Pandang',-5.1642,119.4481,'ChIJRzs6MK7jvi0RKkNHxiPnZoE','082191289059'],
 ['Hotel','Hotel Remcy Panakkukang','Jl. Boulevard No.F5',-5.1564,119.4401,'ChIJ_47FvsDivi0RSVEQGKvbyyk','081221999998'],
 ['Hotel','Asia Hotel','Jl. Pengayoman No.5',-5.1578,119.4384,'ChIJkeu0QXXjvi0RwYpcz9Mh2ws','04114662839'],
 ['PT','PT Emilindo Persada Arsitektur','Ruko New Zamrud Blok A16, Pettarani',-5.1588,119.4372,'ChIJ1b4vR77ivi0ROjcuVjAQVqM','04114662684'],
 ['Rental','Roda Trans Rental Car','Lrg. 7B No.45, Rappocini',-5.1539,119.4304,'ChIJn_kEmI3jvi0ReTvOeCWG9K8','085255810361'],
 ['Rental','CV Agung Mandiri Rental Car','Jl. Andi Djemma, Banta-Bantaeng',-5.1649,119.4259,'ChIJz9J9BgDjvi0RcWryTWtpVUg','081243875352'] ], x:
 ['Notaris','Anne Glaudya Latanna','Jl. Adhyaksa Baru, Ruko Zamrud 2',-5.1557,119.4472,'ChIJq75ddkPjvi0Rlrt7Qqd8X40','081355944121'] }
};
var HARI = ['', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
var LIBUR = { '2026-12-24': 'Cuti bersama Natal', '2026-12-25': 'Libur Natal', '2027-01-01': 'Tahun Baru' };

var JADWAL = [
 ['08.00', 'Follow-up perusahaan yang sudah membalas, baru yang kemarin dikunjungi'],
 ['09.00', 'Kunjungan 1-3: cari GA / pengadaan / pemilik, catat jumlah unit operasional'],
 ['12.00', 'Kirim company profile + WA ke PIC pagi ini'],
 ['13.00', 'Kunjungan 4-6: ajak test drive di kantor mereka'],
 ['16.00', 'Masukkan PIC ke Lead, cek input idncrm'],
 ['17.00', 'Susun penawaran armada untuk yang minta, konfirmasi janji']
];
var BEKAL = ['Surat penawaran / company profile dealer', 'Price list terbaru + kartu nama', 'Hitungan biaya BBM vs listrik (isi sesuai km armada)', 'Simulasi leasing untuk badan usaha', 'Slot unit test drive sudah dicek', 'HP + powerbank'];
var TUTUP = ['Semua PIC sudah di-WA hari ini', 'Jumlah unit & pengambil keputusan tercatat', 'Lead masuk Odoo', 'Minimal 1 janji presentasi / test drive'];

var SKRIP = {
 Klinik: [
  ['A - Operasional', 'Pagi Pak/Bu, saya AWI dari BYD Haka Karebosi. Untuk antar sampel, obat, atau jemput dokter, kliniknya pakai kendaraan apa? Saya hitungkan biayanya kalau pakai listrik.'],
  ['B - Untuk dokter', 'Pagi Pak/Bu, saya AWI (BYD). Boleh titip info test drive untuk dokter pemilik atau dokter praktik? Unitnya bisa saya bawa ke sini di luar jam ramai.'],
  ['C - Singkat', 'Pagi Pak/Bu, saya AWI dari BYD, tidak lama. Siapa yang mengurus kendaraan di klinik ini? Boleh saya minta WA-nya?']],
 Sekolah: [
  ['A - Antar jemput', 'Pagi Pak/Bu, saya AWI dari BYD. Untuk mobil operasional atau antar jemput sekolah, boleh saya titip penawaran ke yayasan atau bagian sarana?'],
  ['B - Test drive guru', 'Pagi Pak/Bu, saya AWI (BYD). Boleh kami bawa unit saat jam pulang supaya guru dan orang tua bisa coba? Izinnya lewat siapa?'],
  ['C - Anggaran', 'Pagi Pak/Bu, saya AWI dari BYD. Apakah tahun ajaran depan ada rencana tambah kendaraan? Saya siapkan spesifikasi dan simulasi leasing.']],
 Kontraktor: [
  ['A - Biaya jalan', 'Pagi Pak/Bu, saya AWI dari BYD. Mobil ke proyek sehari jalan berapa km? Saya hitungkan selisih BBM vs listrik untuk unit yang rutenya dalam kota.'],
  ['B - Direksi', 'Pagi Pak/Bu, saya AWI (BYD). Untuk kendaraan direksi atau temui klien, mau coba SUV atau Denza D9 di depan kantor?'],
  ['C - Leasing', 'Pagi Pak/Bu, saya AWI dari BYD. Kalau modal proyek tidak mau terganggu, saya buatkan simulasi leasing atas nama perusahaan.']],
 Koperasi: [
  ['A - Lapangan', 'Pagi Pak/Bu, saya AWI dari BYD. Petugas lapangan pakai mobil apa? Saya buatkan hitungan biaya per bulan dibanding listrik.'],
  ['B - Anggota', 'Pagi Pak/Bu, saya AWI (BYD). Ada peluang kerja sama pembiayaan mobil listrik untuk anggota koperasi? Boleh ketemu pengurusnya?'],
  ['C - Pengurus', 'Pagi Pak/Bu, saya AWI dari BYD. Untuk mobil operasional pengurus, kapan bisa saya bawakan unit untuk dicoba 15 menit?']],
 Travel: [
  ['A - Antar jemput', 'Pagi Pak/Bu, saya AWI dari BYD. Untuk antar jemput jamaah atau tamu di dalam kota, mau coba M6? Saya hitungkan biaya per harinya.'],
  ['B - Citra', 'Pagi Pak/Bu, saya AWI (BYD). Kalau mau layanan jemput VIP, Denza D9 bisa dicoba dulu. Kapan waktunya longgar?'],
  ['C - Unit', 'Pagi Pak/Bu, saya AWI dari BYD. Saat ini pakai berapa unit, dan ada yang mau diganti tahun depan? Saya siapkan penawarannya.']],
 Usaha: [
  ['A - Antar barang', 'Pagi Pak/Bu, saya AWI dari BYD Haka Karebosi. Untuk belanja stok atau antar pesanan, sehari mobilnya jalan berapa km? Saya hitungkan biayanya kalau pakai listrik.'],
  ['B - Untuk pemilik', 'Pagi, saya AWI (BYD). Boleh ketemu pemiliknya? Saya mau tawarkan test drive 15 menit di depan sini, waktunya Bapak/Ibu yang pilih.'],
  ['C - Cicilan', 'Pagi Pak/Bu, saya AWI dari BYD. Kalau mau tambah kendaraan usaha tanpa ganggu modal, saya buatkan simulasi cicilannya. Boleh minta WA?']],
 Profesional: [
  ['A - Mobil harian', 'Pagi Pak/Bu, saya AWI dari BYD. Untuk mobil harian ke kantor atau temui klien, sudah pernah coba mobil listrik? Saya bisa bawa unitnya ke sini.'],
  ['B - Hitungan', 'Pagi, saya AWI (BYD). Boleh tahu jarak harian Bapak/Ibu? Saya buatkan pembanding BBM vs listrik satu lembar.'],
  ['C - Singkat', 'Pagi Pak/Bu, saya AWI dari BYD, tidak lama. Kapan jam longgar untuk test drive 15 menit?']],
 Keuangan: [
  ['A - Operasional', 'Pagi Pak/Bu, saya AWI dari BYD. Kendaraan operasional kantor diputuskan di sini atau di pusat? Boleh saya titip penawaran ke PIC-nya?'],
  ['B - Kerja sama', 'Pagi, saya AWI (BYD). Ada peluang kerja sama pembiayaan mobil listrik untuk nasabah? Boleh dikenalkan ke bagian marketing?'],
  ['C - Karyawan', 'Pagi Pak/Bu, saya AWI dari BYD. Boleh kami buat sesi test drive untuk karyawan setelah jam layanan?']],
 Developer: [
  ['A - Bundling', 'Pagi Pak/Bu, saya AWI dari BYD. Mau pajang satu unit listrik di marketing gallery saat akhir pekan? Pengunjung bisa test drive, Bapak/Ibu dapat daya tarik tambahan.'],
  ['B - Operasional', 'Pagi, saya AWI (BYD). Untuk mobil antar calon pembeli keliling kawasan, boleh saya hitungkan biayanya pakai listrik?'],
  ['C - Direksi', 'Pagi Pak/Bu, saya AWI dari BYD. Untuk kendaraan direksi, mau coba SUV atau Denza D9? Saya bawa ke kantor.']],
 Vendor: [
  ['A - Armada tim', 'Pagi Pak/Bu, saya AWI dari BYD. Tim lapangan pakai berapa unit mobil? Saya hitungkan BBM vs listrik untuk rute hariannya.'],
  ['B - Coba 1 unit', 'Pagi, saya AWI (BYD). Bagaimana kalau dicoba 1 unit dulu di rute rutin, lalu dinilai biayanya?'],
  ['C - Sewa/beli', 'Pagi Pak/Bu, saya AWI dari BYD. Kendaraan operasionalnya sewa atau beli? Saya siapkan penawaran yang bisa dibandingkan.']],
 Instansi: [
  ['A - Bagian umum', 'Selamat pagi Pak/Bu, saya AWI dari BYD Haka Karebosi. Untuk penawaran kendaraan listrik dinas, surat ditujukan ke siapa? Sekalian boleh saya minta WA bagian umum atau pengadaan?'],
  ['B - Test drive', 'Pagi Pak/Bu, saya AWI (BYD). Kami bisa bawa unit ke halaman kantor saat jam istirahat supaya pimpinan dan pegawai coba langsung. Izinnya lewat bagian mana?'],
  ['C - Tahun anggaran', 'Pagi Pak/Bu, saya AWI dari BYD. Untuk tahun anggaran 2027, apakah ada rencana pengadaan atau sewa kendaraan? Saya bisa siapkan spesifikasi dan penawaran resmi.']],
 PT: [
  ['A - Armada', 'Pagi Pak/Bu, saya AWI dari BYD Haka Karebosi. Kantor pakai berapa unit operasional, dan sehari rata-rata jalan berapa km? Saya buatkan hitungan BBM vs listrik untuk armadanya.'],
  ['B - Uji 1 unit', 'Pagi Pak/Bu, saya AWI (BYD). Tidak perlu ganti semua armada. Bagaimana kalau dicoba dulu 1 unit di rute rutin, lalu dinilai biayanya?'],
  ['C - Keputusan', 'Pagi Pak/Bu, saya AWI dari BYD. Kalau kantor mau tambah atau ganti kendaraan, biasanya diputuskan siapa dan bulan apa? Saya mau kirim penawaran di waktu yang pas.']],
 CV: [
  ['A - Biaya jalan', 'Pagi Pak/Bu, saya AWI dari BYD. Kendaraan usaha sehari jalan berapa km? Saya hitungkan selisih bensin vs listriknya, lalu Bapak/Ibu nilai sendiri.'],
  ['B - Modal aman', 'Pagi Pak/Bu, saya AWI (BYD). Kalau mau tambah kendaraan tanpa ganggu modal usaha, saya bisa buatkan simulasi leasing atas nama perusahaan.'],
  ['C - Coba dulu', 'Pagi Pak/Bu, saya AWI dari BYD Haka Karebosi. Mau saya bawakan unitnya ke sini? 15 menit keliling, tidak harus beli.']],
 Logistik: [
  ['A - Per km', 'Pagi Pak/Bu, saya AWI dari BYD. Untuk kendaraan sales, kurir, atau supervisor, biaya per km paling terasa. Boleh saya tahu jarak harian tiap unit?'],
  ['B - Rute tetap', 'Pagi Pak/Bu, saya AWI (BYD). Unit yang rutenya tetap dalam kota paling cocok dicoba listrik. Ada berapa unit yang seperti itu?'],
  ['C - Pembanding', 'Pagi Pak/Bu, saya AWI dari BYD. Boleh saya minta data BBM sebulan untuk 1 unit? Saya buatkan pembandingnya dalam bentuk satu lembar.']],
 Rental: [
  ['A - Unit sewa', 'Pagi Pak/Bu, saya AWI dari BYD Haka Karebosi. Sudah ada penyewa yang tanya mobil listrik? Saya bantu hitung cicilan vs tarif sewa per bulan untuk 1 unit percobaan.'],
  ['B - Korporat', 'Pagi Pak/Bu, saya AWI (BYD). Kalau melayani sewa korporat, unit listrik bisa jadi pilihan tambahan. Mau saya bawakan Atto 1 atau M6 untuk dicoba?'],
  ['C - Peremajaan', 'Pagi Pak/Bu, saya AWI dari BYD. Ada unit yang mau diremajakan tahun depan? Saya siapkan penawaran untuk pembelian lebih dari satu.']],
 RS: [
  ['A - Operasional', 'Pagi Pak/Bu, saya AWI dari BYD. Untuk kendaraan operasional rumah sakit, seperti antar dokumen atau jemput dokter, boleh saya titip penawaran ke bagian umum?'],
  ['B - Karyawan & dokter', 'Pagi Pak/Bu, saya AWI (BYD). Boleh kami buka meja info dan test drive setengah hari untuk dokter dan karyawan? Izinnya ke HRD atau bagian umum?'],
  ['C - M6', 'Pagi Pak/Bu, saya AWI dari BYD. Kalau butuh mobil muat banyak untuk antar jemput staf, M6 bisa dicoba dulu di sini. Kapan waktunya longgar?']],
 Hotel: [
  ['A - Antar tamu', 'Pagi Pak/Bu, saya AWI dari BYD Haka Karebosi. Untuk antar jemput tamu, saya bisa bawakan M6 atau Denza D9 untuk dicoba. Boleh ketemu GM atau bagian purchasing?'],
  ['B - Acara bersama', 'Pagi Pak/Bu, saya AWI (BYD). Apakah bisa kami pajang satu unit di lobi saat ramai, dengan test drive untuk tamu? Saya perlu bicara dengan siapa?'],
  ['C - Biaya shuttle', 'Pagi Pak/Bu, saya AWI dari BYD. Mobil shuttle sehari jalan berapa km? Saya hitungkan biaya listriknya dibanding yang dipakai sekarang.']],
 Bank: [
  ['A - Operasional', 'Pagi Pak/Bu, saya AWI dari BYD. Pengadaan kendaraan operasional di sini diputuskan di cabang atau kantor wilayah? Boleh saya titip penawaran ke PIC-nya?'],
  ['B - Karyawan', 'Pagi Pak/Bu, saya AWI (BYD). Boleh kami buat sesi test drive untuk karyawan setelah jam layanan? Saya koordinasi dengan siapa?'],
  ['C - Kerja sama', 'Pagi Pak/Bu, saya AWI dari BYD. Ada peluang kerja sama kredit kendaraan listrik untuk nasabah atau karyawan? Boleh saya dikenalkan ke bagian konsumer.']],
 Notaris: [
  ['A - Test drive', 'Pagi Pak/Bu, saya AWI dari BYD. Untuk mobil kantor dalam kota, boleh saya siapkan test drive di depan kantor?'],
  ['B - Klien badan usaha', 'Pagi Pak/Bu, saya AWI (BYD). Izin titip kartu nama, kalau ada rekan atau klien usaha yang cari kendaraan operasional.'],
  ['C - Singkat', 'Pagi Pak/Bu, saya AWI dari BYD, tidak lama. Kapan enaknya saya bawakan unit untuk dicoba 15 menit?']],
 Pengacara: [
  ['A - Temui klien', 'Pagi Pak/Bu, saya AWI dari BYD. Untuk kendaraan kantor atau temui klien, mau coba SUV atau Denza D9?'],
  ['B - Waktu', 'Pagi Pak/Bu, saya AWI (BYD). Boleh minta WA untuk kirim info, lalu Bapak/Ibu pilih sendiri waktu test drive?'],
  ['C - Rute', 'Pagi Pak/Bu, saya AWI dari BYD. Sering bolak-balik luar kota? Saya cek rute rutinnya dulu, baru saya sarankan tipe.']]
};
var WA_TEKS = [
 ['A - Kunci jadwal', 'Halo Pak/Bu, saya AWI dari BYD Haka Karebosi yang tadi berkunjung. Terima kasih waktunya. Supaya bisa dinilai langsung, unit test drive saya bawa ke kantor. Lebih pas {hari1} atau {hari2}?'],
 ['B - Data armada', 'Halo Pak/Bu, AWI dari BYD. Untuk menyusun hitungannya, boleh saya tahu jumlah unit operasional dan rata-rata km per hari? Hasilnya saya kirim dalam satu lembar.'],
 ['C - Penawaran resmi', 'Halo Pak/Bu, AWI dari BYD. Apakah perlu saya buatkan penawaran resmi atas nama perusahaan? Sebutkan tipe dan jumlah unitnya, sekalian saya cek ketersediaan stok.']
];

var css = '.rbar{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;text-align:left;background:var(--acc);color:var(--acc-ink);border:0;border-radius:var(--r);padding:14px 16px;margin-bottom:12px;font:800 15px "Plus Jakarta Sans",sans-serif}.rbar small{display:block;font-weight:600;font-size:12.5px;opacity:.85;margin-top:2px}'
+ '.rdays{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:10px}.rdays button{min-height:48px;border:1px solid var(--line2);background:var(--card);color:var(--ink2);border-radius:var(--r-s);font:700 12px "Plus Jakarta Sans",sans-serif}.rdays button.on{background:var(--acc);color:var(--acc-ink);border-color:var(--acc)}'
+ '.rck{display:flex;gap:10px;align-items:flex-start;margin:0;padding:10px 14px;border-top:1px solid var(--line);font-weight:600;font-size:14px;color:var(--ink)}.rck:first-child{border-top:0}.rck input{width:22px;height:22px;min-height:22px;flex:none;margin:0;accent-color:var(--acc)}'
+ '.rst{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:12px 14px;margin-bottom:8px}.rst .rck{padding:0;border:0}.rst p{margin:4px 0 0 32px;color:var(--mut);font-size:13px}.rbtn{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.rb{display:inline-flex;align-items:center;min-height:40px;padding:0 12px;border-radius:var(--r-s);border:1px solid var(--line2);background:var(--card);color:var(--ink);font:700 13px "Plus Jakarta Sans",sans-serif;text-decoration:none}.rb.a{background:var(--acc-soft);color:var(--acc);border-color:transparent}'
+ '.rin{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.rin input{min-height:44px;font-size:14px;padding:10px}.rsk{padding:10px 14px;border-top:1px solid var(--line);font-size:13.5px;line-height:1.5}.rsk b{display:block;margin-bottom:4px}.rsk .rb{margin-top:8px}.rjd{display:flex;gap:12px;padding:9px 14px;border-top:1px solid var(--line);font-size:13.5px}.rjd:first-child{border-top:0}.rjd b{flex:none;width:44px}.rcari{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:12px 14px;margin-bottom:12px}.rcari b{display:block;margin-bottom:8px;font-size:14px}.rcari .rrow{display:flex;gap:8px}.rcari input{flex:1;min-width:0;min-height:44px;font-size:15px;padding:10px}.rcari select{width:100%;min-height:44px;margin-top:8px}.rcari .cta{width:auto;flex:none;margin:0;min-height:44px;padding:0 14px}.rcari details{margin-top:8px;border:0}.rcari summary{cursor:pointer;font-weight:700;font-size:13px;padding:8px 0}.rchip{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.rlib{background:var(--danger-bg);color:var(--hot);border-radius:var(--r);padding:12px 14px;margin-bottom:12px;font-weight:700;font-size:14px}';
var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
function wita() { return new Date(Date.now() + 8 * 36e5) } /* baca dengan getUTC* */
function iso(d) { return d.toISOString().slice(0, 10) }
/* Tanggal terdekat (hari ini atau ke depan) untuk hari ke-h */
function tglHari(h) { var n = wita(), w = n.getUTCDay(); return new Date(n.getTime() + ((h - w + 7) % 7) * 864e5) }
function hariIni() { return wita().getUTCDay() || 1 }
function get(k) { try { return JSON.parse(localStorage.getItem(k)) || {} } catch (e) { return {} } }
function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }
/* alamat Maros/Gowa jangan ditambahi "Makassar" */
function kota(a, p) { return /Maros|Gowa/.test(a) ? '' : p + 'Makassar' }
function maps(s) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s[1] + ' ' + s[2] + kota(s[2], ' ')) + '&query_place_id=' + s[5] }
function rute(list) {
  var last = list[list.length - 1], via = list.slice(0, -1);
  var nm = function (s) { return (s[1] + ', ' + s[2] + kota(s[2], ', ')).replace(/\|/g, ' ') };
  return 'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=' + encodeURIComponent(nm(last)) + '&destination_place_id=' + last[5]
    + (via.length ? '&waypoints=' + encodeURIComponent(via.map(nm).join('|')) + '&waypoint_place_ids=' + encodeURIComponent(via.map(function (s) { return s[5] }).join('|')) : '');
}
function kontak(t) {
  if (!t) return '';
  if (/^08/.test(t)) return '<a class="rb" target="_blank" rel="noopener" href="https://wa.me/62' + t.slice(1) + '?text=' + encodeURIComponent('Selamat pagi, saya AWI dari BYD Haka Karebosi. Boleh saya tahu kapan waktu yang pas untuk berkunjung 10 menit?') + '">WA janjian</a>';
  return '<a class="rb" href="tel:' + t + '">Telepon</a>';
}
function salin(t, b) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { b.textContent = 'Tersalin'; setTimeout(function () { b.textContent = 'Salin' }, 1400) }, function () { prompt('Salin teks ini:', t) }) }

var sec = document.createElement('section'); sec.className = 'view'; sec.id = 'v-rencana'; app.appendChild(sec);
var bar = document.createElement('button'); bar.className = 'rbar'; dash.insertBefore(bar, dash.firstChild);
var pilih = hariIni();

/* ---- Perintah manual: ketik jenis target, langsung jadi 6 tujuan berdekatan ---- */
var AREA = [['Tamalanrea - BTP', -5.136, 119.500], ['Daya - KIMA', -5.108, 119.505], ['Panakkukang', -5.154, 119.443], ['Rappocini - Hertasning', -5.170, 119.445], ['Pusat kota', -5.140, 119.412], ['Tallo - Bontoala - Wajo', -5.122, 119.418], ['Tamalate - Tanjung Bunga', -5.170, 119.403], ['Manggala - Antang', -5.163, 119.478], ['Maros - Mandai (bandara)', -5.055, 119.550], ['Maros kota', -5.012, 119.573], ['Gowa - Sungguminasa', -5.206, 119.450], ['Gowa - Pattallassang', -5.215, 119.525]];
var ALIAS = { klinik: 'Klinik', dokter: 'Klinik', medis: 'Klinik', sekolah: 'Sekolah', yayasan: 'Sekolah', kontraktor: 'Kontraktor', konstruksi: 'Kontraktor', koperasi: 'Koperasi', ksp: 'Koperasi', travel: 'Travel', umroh: 'Travel', umrah: 'Travel', tour: 'Travel', notaris: 'Notaris', ppat: 'Notaris', pengacara: 'Pengacara', advokat: 'Pengacara', logistik: 'Logistik', ekspedisi: 'Logistik', cargo: 'Logistik', kargo: 'Logistik', rental: 'Rental', 'rental mobil': 'Rental', hotel: 'Hotel', bank: 'Bank', instansi: 'Instansi', dinas: 'Instansi', kantor: 'Instansi', pt: 'PT', cv: 'CV', 'rumah sakit': 'RS', rs: 'RS', gigi: 'Dokter Gigi', skincare: 'Kecantikan', 'klinik kecantikan': 'Kecantikan', kecantikan: 'Kecantikan', 'dokter hewan': 'Dokter Hewan', petshop: 'Dokter Hewan', 'pet shop': 'Dokter Hewan', perumahan: 'Developer', properti: 'Developer', bangunan: 'Toko Bangunan', emas: 'Toko Emas', perhiasan: 'Toko Emas', restaurant: 'Restoran', resto: 'Restoran', 'rumah makan': 'Restoran', 'event organizer': 'Wedding', eo: 'Wedding', wo: 'Wedding', barbershop: 'Salon', fitness: 'Gym', security: 'Outsourcing', 'cleaning service': 'Outsourcing', software: 'IT', akuntan: 'Konsultan', pajak: 'Konsultan', multifinance: 'Leasing', universitas: 'Kampus', kuliah: 'Kampus', pesantren: 'Yayasan', gudang: 'Pabrik', industri: 'Pabrik', apotik: 'Apotek', campur: 'Campuran', semua: 'Campuran', acak: 'Campuran' };
function semuaKolam() { var out = [], ada = {}; GRUP.forEach(function (g) { g[1].forEach(function (c) { kolam(c).forEach(function (s) { if (!ada[s[5]]) { ada[s[5]] = 1; out.push(s) } }) }) }); return out }
/* 6 jenis berbeda yang paling dekat dengan area */
function campuran(pool, area) {
  var pusat = [0, 0, 0, area[1], area[2]], pakai = {}, pilihan = [];
  pool.slice().sort(function (a, b) { return km(a, pusat) - km(b, pusat) }).forEach(function (s) { if (pilihan.length < 6 && !pakai[s[0]]) { pakai[s[0]] = 1; pilihan.push(s) } });
  return enamTujuan(pilihan, area);
}
var SKRIP_PAKAI = { Apotek: 'Usaha', 'Dokter Gigi': 'Profesional', Kecantikan: 'Usaha', 'Dokter Hewan': 'Profesional', Distributor: 'Logistik', Pabrik: 'Logistik', 'Toko Bangunan': 'Usaha', 'Toko Emas': 'Usaha', Catering: 'Usaha', Restoran: 'Usaha', Bengkel: 'Usaha', Percetakan: 'Usaha', Wedding: 'Usaha', Salon: 'Usaha', Gym: 'Usaha', IT: 'Vendor', Outsourcing: 'Vendor', Konsultan: 'Profesional', Leasing: 'Keuangan', Asuransi: 'Keuangan', BUMN: 'Instansi', Kampus: 'Sekolah', Yayasan: 'Sekolah' };
var GRUP = [['Korporat', ['PT', 'CV', 'Pabrik', 'Distributor', 'Logistik', 'Kontraktor', 'Developer', 'IT', 'Outsourcing', 'Konsultan', 'Rental', 'Travel', 'Hotel']],
  ['Instansi & pendidikan', ['Instansi', 'BUMN', 'Sekolah', 'Kampus', 'Yayasan']],
  ['Keuangan & legal', ['Bank', 'Leasing', 'Asuransi', 'Koperasi', 'Notaris', 'Pengacara']],
  ['Kesehatan', ['Klinik', 'RS', 'Apotek', 'Dokter Gigi', 'Kecantikan', 'Dokter Hewan']],
  ['Pemilik usaha', ['Toko Bangunan', 'Toko Emas', 'Restoran', 'Catering', 'Bengkel', 'Percetakan', 'Wedding', 'Salon', 'Gym']]];
function label(k) { return k === 'RS' ? 'Rumah Sakit' : k }
GRUP.forEach(function (g) { g[1].forEach(function (c) { ALIAS[c.toLowerCase()] = c }) });
var cari = { q: '', area: 0, lewati: [] };
var secC = document.createElement('section'); secC.className = 'view'; secC.id = 'v-cari'; app.appendChild(secC);
function km(a, b) { var x = (a[3] - b[3]) * 111, y = (a[4] - b[4]) * 110.6; return Math.sqrt(x * x + y * y) }
function kolam(kat) {
  var out = ((window.__awiTarget || {})[kat] || []).slice(), ada = {};
  out.forEach(function (s) { ada[s[5]] = 1 });
  Object.keys(RUTE).forEach(function (h) { RUTE[h].s.concat([RUTE[h].x]).forEach(function (s) { if (s[0] === kat && !ada[s[5]]) { ada[s[5]] = 1; out.push(s) } }) });
  return out;
}
function enamTujuan(pool, area) {
  var pusat = [0, 0, 0, area[1], area[2]];
  var sisa = pool.slice().sort(function (a, b) { return km(a, pusat) - km(b, pusat) }), hasil = [];
  while (sisa.length && hasil.length < 6) {
    var dari = hasil.length ? hasil[hasil.length - 1] : pusat, i = 0;
    for (var j = 1; j < sisa.length; j++) if (km(dari, sisa[j]) + km(pusat, sisa[j]) * .5 < km(dari, sisa[i]) + km(pusat, sisa[i]) * .5) i = j;
    hasil.push(sisa.splice(i, 1)[0]);
  }
  return hasil;
}
function kotakCari() {
  return '<div class="rcari"><form><b>Buat 6 rute otomatis</b><div class="rrow"><input type="search" enterkeyhint="go" placeholder="Ketik: klinik, emas, semua…" aria-label="Jenis target" value="' + esc(cari.q) + '"><button type="submit" class="cta">Buat rute</button></div>'
    + '<select aria-label="Area mulai">' + AREA.map(function (a, i) { return '<option value="' + i + '"' + (i === cari.area ? ' selected' : '') + '>Area: ' + esc(a[0]) + '</option>' }).join('') + '</select>'
    + '<div class="rchip">' + chips(['Campuran', 'Klinik', 'Hotel', 'Developer', 'Distributor']) + '</div>'
    + '<details><summary>Semua jenis target</summary>' + GRUP.map(function (g) { return '<p class="hint">' + esc(g[0]) + '</p><div class="rchip">' + chips(g[1]) + '</div>' }).join('') + '</details></form></div>';
}
function chips(list) { return list.map(function (c) { return '<button type="button" class="rb" data-q="' + esc(label(c).toLowerCase()) + '">' + esc(label(c)) + '</button>' }).join('') }
function pasangCari(el) {
  var f = el.querySelector('.rcari form'), i = f.querySelector('input'), a = f.querySelector('select');
  var jalan = function (q) { q = String(q).trim(); if (!q) { i.focus(); return } cari = { q: q, area: +a.value, lewati: [] }; i.blur(); tampilCari() };
  f.onsubmit = function (e) { e.preventDefault(); jalan(i.value) };
  a.onchange = function () { cari.area = +a.value; cari.lewati = []; if (i.value.trim()) jalan(i.value) };
  f.querySelectorAll('[data-q]').forEach(function (b) { b.onclick = function () { jalan(b.dataset.q) } });
}
function tampilCari() {
  var q = cari.q.toLowerCase().replace(/\s+/g, ' '), kat = ALIAS[q], area = AREA[cari.area], campur = kat === 'Campuran', pool = campur ? semuaKolam() : kat ? kolam(kat) : [];
  /* kata bebas: cocokkan dengan nama tempat di daftar */
  if (!kat && q.length > 2) { pool = semuaKolam().filter(function (s) { return s[1].toLowerCase().indexOf(q) >= 0 }); if (pool.length) kat = cari.q }
  var key = 'awi_r_' + iso(wita()), k = get(key);
  var sisa = pool.filter(function (s) { return cari.lewati.indexOf(s[5]) < 0 });
  if (sisa.length < Math.min(6, pool.length)) { cari.lewati = []; sisa = pool }
  var L = campur ? campuran(sisa, area) : enamTujuan(sisa, area), isi;
  if (L.length) {
    var total = 0; L.forEach(function (s, i) { if (i) total += km(L[i - 1], s) });
    isi = '<div class="card"><h2>' + L.length + ' tujuan ' + esc(label(kat)) + '</h2><p class="hint">Mulai area ' + esc(area[0]) + ' · jarak antar titik sekitar ' + total.toFixed(1).replace('.', ',') + ' km (garis lurus)' + (km([0, 0, 0, area[1], area[2]], L[0]) > 2.5 ? '<br>Belum banyak data di area ini, diambil yang terdekat.' : '') + (L.length < 6 ? '<br>Datanya baru ' + L.length + ' tempat.' : '') + '</p><a class="cta" style="display:block;text-align:center;text-decoration:none" target="_blank" rel="noopener" href="' + rute(L) + '">Buka rute di Google Maps</a>'
      + (pool.length > 6 ? '<button type="button" class="cta alt" id="cLain">Ganti 6 tujuan lain</button>' : '') + '</div>'
      + '<section class="block">' + L.map(function (s, i) { return kartu(s, (i + 1) + '. ', k) }).join('') + '<button type="button" class="cta alt" id="cLead">Pindahkan PIC ke Input Lead</button><div class="out" id="cOut" role="status"></div></section>'
      + '<section class="block"><div class="block-h"><h2>Skrip di tempat</h2></div>' + L.map(function (x) { return SKRIP[x[0]] ? x[0] : SKRIP_PAKAI[x[0]] || 'Usaha' }).filter(function (c, i, a) { return a.indexOf(c) === i }).map(function (c) { return skripBlok(label(c), SKRIP[c]) }).join('') + '</section>';
  } else {
    var cariMaps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(cari.q + ' dekat ' + area[0].replace(' - ', ' ') + (/Maros|Gowa/.test(area[0]) ? '' : ' Makassar'));
    isi = '<div class="card"><h2>"' + esc(cari.q) + '" belum ada di daftar</h2><p class="hint">Rute 6 titik otomatis tersedia untuk jenis di "Semua jenis target". Untuk yang ini, cari dulu di Maps.</p><a class="cta" style="display:block;text-align:center;text-decoration:none" target="_blank" rel="noopener" href="' + cariMaps + '">Cari di Google Maps</a></div>';
  }
  secC.innerHTML = kotakCari() + isi;
  pasangCari(secC);
  secC.querySelectorAll('[data-k]').forEach(function (c) { c.onchange = function () { k[c.dataset.k] = c.checked; put(key, k) } });
  secC.querySelectorAll('[data-t]').forEach(function (i) { i.oninput = function () { k[i.dataset.t] = i.value; put(key, k) } });
  secC.querySelectorAll('[data-salin]').forEach(function (b) { b.onclick = function () { salin(b.dataset.salin, b) } });
  var lain = secC.querySelector('#cLain'); if (lain) lain.onclick = function () { cari.lewati = cari.lewati.concat(L.map(function (s) { return s[5] })); tampilCari() };
  var ld = secC.querySelector('#cLead'); if (ld) ld.onclick = function () { pindah(L, k, secC.querySelector('#cOut'), kat) };
  bukaView(secC, 'Rute Otomatis');
}
function pindah(list, k, o, acara) {
  var L = [];
  list.forEach(function (s) { var n = (k['n' + s[5]] || '').trim(), hp = (k['h' + s[5]] || '').replace(/[\s.-]/g, ''); if (n && hp) L.push(n + ' ' + hp) });
  if (!L.length) { o.textContent = 'Isi dulu nama PIC dan nomor WA di salah satu tujuan.'; o.className = 'out on err'; return }
  var ta = document.getElementById('lDaftar');
  ta.value = (ta.value.trim() ? ta.value.trim() + '\n' : '') + L.join('\n');
  document.getElementById('lSumber').value = 'Canvassing';
  var ev = document.getElementById('lEvent'); if (!ev.value) ev.value = acara ? 'B2B ' + acara : 'B2B kunjungan';
  var inputSaja = document.querySelectorAll('#lSapaan button')[1]; if (inputSaja) inputSaja.click();
  document.querySelector('#nav button[data-v="lead"]').click();
}
function bukaView(el, judul) {
  var baru = !el.classList.contains('on');
  document.querySelectorAll('#app .view').forEach(function (s) { s.classList.toggle('on', s === el) });
  document.querySelectorAll('#nav button').forEach(function (b) { b.classList.remove('on'); b.removeAttribute('aria-current') });
  document.getElementById('hdrTitle').textContent = judul;
  document.getElementById('btnRefresh').style.visibility = 'hidden';
  if (baru) window.scrollTo(0, 0);
}
var kotakDash = document.createElement('div'); kotakDash.innerHTML = kotakCari(); dash.insertBefore(kotakDash, bar.nextSibling); pasangCari(kotakDash);

function barTeks() {
  var h = hariIni(), d = tglHari(h), k = get('awi_r_' + iso(d)), n = RUTE[h].s.filter(function (s) { return k['s' + s[5]] }).length;
  var lib = LIBUR[iso(wita())];
  bar.innerHTML = '<span>Kunjungan B2B ' + HARI[h] + '<small>' + (lib ? esc(lib) + ', instansi tutup' : esc(RUTE[h].area) + ' · ' + n + '/' + RUTE[h].s.length + ' dikunjungi') + '</small></span><span aria-hidden="true">›</span>';
}
function ck(id, teks, k) { return '<label class="rck"><input type="checkbox" data-k="' + id + '"' + (k[id] ? ' checked' : '') + '><span>' + esc(teks) + '</span></label>' }
function skripBlok(judul, arr) {
  return '<details><summary>' + esc(judul) + '</summary>' + arr.map(function (x) { return '<div class="rsk"><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span><br><button type="button" class="rb a" data-salin="' + esc(x[1]) + '">Salin</button></div>' }).join('') + '</details>';
}
function kartu(s, no, k) {
  var inp = function (p, ph, extra) { return '<input data-t="' + p + s[5] + '" ' + extra + ' placeholder="' + ph + '" aria-label="' + ph + ' ' + esc(s[1]) + '" value="' + esc(k[p + s[5]] || '') + '">' };
  return '<div class="rst">' + ck('s' + s[5], no + '[' + s[0] + '] ' + s[1], k) + '<p>' + esc(s[2]) + (s[7] ? '<br>' + esc(s[7]) : '') + '</p><div class="rbtn"><a class="rb a" target="_blank" rel="noopener" href="' + maps(s) + '">Maps</a>' + kontak(s[6]) + '</div>'
    + '<div class="rin">' + inp('n', 'Nama PIC', '') + inp('h', 'No WA PIC', 'inputmode="tel"') + inp('u', 'Jumlah unit', 'inputmode="numeric"') + inp('j', 'Jabatan PIC', '') + '</div></div>';
}
/* ---- Centang "dikunjungi" otomatis tersimpan ke database prospek (bukan antrean WA) ---- */
function cariTempat(pid) { var L = semuaKolam().slice(); Object.keys(RUTE).forEach(function (h) { L = L.concat(RUTE[h].s, [RUTE[h].x]) }); return L.filter(function (s) { return s[5] === pid })[0] }
function kirimKunjungan(body) {
  return fetch('https://n8n.srv1955808.hstgr.cloud/webhook/awi-app-api2', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) { return r.json() });
}
function simpanKunjungan(kartuEl) {
  var cek = kartuEl.querySelector('[data-k^="s"]'); if (!cek) return;
  var pid = cek.dataset.k.slice(1), s = cariTempat(pid); if (!s) return;
  var isi = function (p) { var i = kartuEl.querySelector('[data-t="' + p + pid + '"]'); return i ? i.value.trim() : '' };
  var st = kartuEl.querySelector('.rdb'); if (!st) { st = document.createElement('p'); st.className = 'rdb hint'; st.setAttribute('role', 'status'); kartuEl.appendChild(st) }
  st.textContent = 'Menyimpan ke database…';
  var token = null; try { token = localStorage.getItem('awi_t') } catch (e) {}
  kirimKunjungan({ action: 'kunjungan', token: token, pid: pid, nama: s[1], jenis: s[0], alamat: s[2], dikunjungi: cek.checked, pic_nama: isi('n'), pic_wa: isi('h'), jabatan: isi('j'), unit: isi('u') })
    .then(function (r) { if (r.error) throw new Error(r.message || 'gagal'); st.textContent = !cek.checked ? 'Tanda kunjungan dibatalkan, WA yang belum terkirim ikut batal' : /^(\+?62|0)?8[1-9]\d{6,10}$/.test(isi('h').replace(/[\s.-]/g, '')) ? 'Tersimpan ✓ WA terima kasih dan follow-up dijadwalkan otomatis' : 'Tersimpan ✓ Isi nomor WA PIC supaya ucapan terima kasih terkirim otomatis' })
    .catch(function () { st.textContent = 'Belum tersimpan di database. Cek internet, lalu centang ulang.' });
}
document.addEventListener('change', function (e) {
  var el = e.target, kartuEl = el.closest && el.closest('.rst'); if (!kartuEl) return;
  var cek = kartuEl.querySelector('[data-k^="s"]'); if (!cek) return;
  if (el === cek || (el.dataset.t && cek.checked)) simpanKunjungan(kartuEl);
});
/* Perusahaan yang sudah membalas WA B2B: diambil langsung dari server, tidak disimpan di halaman */
function muatBalas() {
  var el = sec.querySelector('#rBalas'); if (!el) return;
  var t = null; try { t = localStorage.getItem('awi_t') } catch (e) {}
  fetch('https://n8n.srv1955808.hstgr.cloud/webhook/awi-app-api2', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'b2b', token: t }) })
    .then(function (r) { return r.json() }).then(function (j) {
      var B = ((j.data || j).balas || []).slice(0, 5); if (!B.length) return;
      el.innerHTML = '<div class="block-h"><h2>Dahulukan: sudah membalas</h2><small>' + B.length + ' teratas</small></div>' + B.map(function (r) {
        var n = String(r.no_wa || '').replace(/\D/g, '').replace(/^0/, '62');
        return '<div class="rst"><b>' + esc(r.nama) + '</b> · ' + esc(r.status) + '<p style="margin-left:0">' + esc(r.kb) + (r.c ? '<br>' + esc(r.c) : '') + '</p>' + (n ? '<div class="rbtn"><a class="rb a" target="_blank" rel="noopener" href="https://wa.me/' + n + '">WA</a></div>' : '') + '</div>';
      }).join('');
    }).catch(function () {});
}
function gambar() {
  var h = pilih, d = tglHari(h), key = 'awi_r_' + iso(d), k = get(key), R = RUTE[h], lib = LIBUR[iso(d)];
  var tgl = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  var e2 = new Date(d.getTime() + 864e5), e3 = new Date(d.getTime() + 2 * 864e5);
  var nh = function (x) { if (x.getUTCDay() === 0) x = new Date(x.getTime() + 864e5); while (LIBUR[iso(x)]) x = new Date(x.getTime() + 864e5); return x };
  var h1 = nh(e2), h2 = nh(new Date(Math.max(e3.getTime(), h1.getTime() + 864e5)));
  var nmh = function (x) { return x.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short', timeZone: 'UTC' }) };
  var wat = WA_TEKS.map(function (x) { return [x[0], x[1].replace('{hari1}', nmh(h1)).replace('{hari2}', nmh(h2))] });
  var semua = R.s.concat([R.x]);
  var kats = []; semua.forEach(function (s) { if (kats.indexOf(s[0]) < 0) kats.push(s[0]) });
  sec.innerHTML =
    '<div class="rdays" role="group" aria-label="Pilih hari">' + [1, 2, 3, 4, 5, 6].map(function (i) { return '<button type="button" data-h="' + i + '" aria-pressed="' + (i === h) + '" class="' + (i === h ? 'on' : '') + '">' + HARI[i].slice(0, 3) + '<br>' + tglHari(i).getUTCDate() + '</button>' }).join('') + '</div>'
    + (lib ? '<div class="rlib">' + esc(lib) + ': kantor tutup. Pakai hari ini untuk follow-up WA, rute dipakai pekan depan.</div>' : '')
    + '<div class="card"><h2>' + HARI[h] + ', ' + tgl + '</h2><p class="hint">' + esc(R.area) + ' · ' + R.s.length + ' target B2B, sudah diurutkan (+1 bonus di luar rute)</p><a class="cta" style="display:block;text-align:center;text-decoration:none" target="_blank" rel="noopener" href="' + rute(R.s) + '">Buka rute di Google Maps</a><p class="hint">Titik awal = lokasi HP. Kalau tidak semua titik muncul, pakai tombol Maps di tiap tujuan.</p></div>'
    + '<section class="block"><div class="block-h"><h2>Jadwal</h2></div><div class="sheet">' + JADWAL.map(function (j) { return '<div class="rjd"><b class="num">' + j[0] + '</b><span>' + esc(j[1]) + '</span></div>' }).join('') + '</div></section>'
    + '<section class="block"><div class="block-h"><h2>Bekal</h2></div><div class="sheet">' + BEKAL.map(function (t, i) { return ck('b' + i, t, k) }).join('') + '</div></section>'
    + '<section class="block" id="rBalas"></section>'
    + '<section class="block"><div class="block-h"><h2>Target B2B</h2><small id="rN"></small></div>' + R.s.map(function (x, i) { return kartu(x, (i + 1) + '. ', k) }).join('')
    + '<div class="block-h"><h2>Bonus kalau sempat</h2></div>' + kartu(R.x, '', k)
    + '<button type="button" class="cta alt" id="rLead">Pindahkan PIC ke Input Lead</button><div class="out" id="rOut" role="status"></div></section>'
    + '<section class="block"><div class="block-h"><h2>Skrip di tempat</h2></div>' + kats.map(function (c) { return skripBlok(c, SKRIP[c]) }).join('') + '</section>'
    + '<section class="block"><div class="block-h"><h2>WA setelah kunjungan</h2></div>' + skripBlok('3 versi untuk A/B test', wat) + '</section>'
    + '<section class="block"><div class="block-h"><h2>Tutup hari</h2></div><div class="sheet">' + TUTUP.map(function (t, i) { return ck('t' + i, t, k) }).join('') + '</div></section>';

  function hitung() { var n = R.s.filter(function (s) { return k['s' + s[5]] }).length; sec.querySelector('#rN').textContent = n + '/' + R.s.length + ' dikunjungi' }
  hitung();
  muatBalas();
  sec.querySelectorAll('[data-h]').forEach(function (b) { b.onclick = function () { pilih = +b.dataset.h; gambar() } });
  sec.querySelectorAll('[data-k]').forEach(function (c) { c.onchange = function () { k[c.dataset.k] = c.checked; put(key, k); hitung() } });
  sec.querySelectorAll('[data-t]').forEach(function (i) { i.oninput = function () { k[i.dataset.t] = i.value; put(key, k) } });
  sec.querySelectorAll('[data-salin]').forEach(function (b) { b.onclick = function () { salin(b.dataset.salin, b) } });
  sec.querySelector('#rLead').onclick = function () { pindah(semua, k, sec.querySelector('#rOut')) };
}
function buka() {
  pilih = hariIni(); gambar();
  sec.classList.remove('on'); bukaView(sec, 'Rencana Harian');
}
bar.onclick = buka;
var dbtn = document.querySelector('#nav button[data-v="dash"]'); if (dbtn) dbtn.addEventListener('click', barTeks);
barTeks();
})();
