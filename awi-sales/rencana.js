/* AWI Sales - Rencana Kunjungan Harian. Data tempat: Google Maps (dicek 23 Des 2026). */
(function () {
if (window.__awiRencana) return; window.__awiRencana = 1;
var app = document.querySelector('#app main'), dash = document.getElementById('v-dash');
if (!app || !dash) return;

/* [kategori, nama, alamat, lat, lng, placeId, telepon, catatan] */
var RUTE = {
1: { area: 'Tamalanrea (Unhas - BTP)', s: [
 ['CV','CV Global Tech Indonesia','Tamalanrea Indah',-5.1383,119.4840,'ChIJKWcQx8v8vi0RPqAkWXPOkKY','085333316660'],
 ['Instansi','Perwakilan BPKP Prov. Sulsel','Jl. Bumi Tamalanrea Permai No.3',-5.1316,119.4996,'ChIJ4SQ8Mq78vi0Rxa2plxHCZp4','0411590591'],
 ['Notaris','Notaris Dr. Mustahar, S.H., M.Kn','BTP, Ruko Blok M/1',-5.1316,119.5007,'ChIJT1vT4acCvy0RBGE4-RZ_5tE','085398325707'],
 ['Pengacara','Ade Darmawan Basri & Partners','Jl. Perintis Kemerdekaan Km.11 No.79 E',-5.1292,119.4989,'ChIJ_xSatxr9vi0RxjiZb3Xvbjo','082245412128'],
 ['PT','Sakti Mandiri Group','Jl. Perintis Kemerdekaan No.20, Kapasa',-5.1267,119.5017,'ChIJwTun80v9vi0RG7hUHuuZV5Q','082119103860'] ] },
2: { area: 'Daya - Biringkanaya', s: [
 ['Pengacara','Veritas Law Firm Indonesia','Ruko Pasar Grosir Daya, Jl. Kapasa Raya',-5.1148,119.5052,'ChIJ7YN8dgD9vi0RRpoxK07ekHo',''],
 ['CV','CV Mega Rezeki','Ruko Pagodam, Jl. Kapasa Raya Blk E2',-5.1138,119.5055,'ChIJVb7NBQD9vi0R7ZUL9IPeZX0','081241888705'],
 ['Notaris','Muh. Asyurah, S.H., M.Kn','Jl. Perintis Kemerdekaan No.81, Daya',-5.1073,119.5108,'ChIJE8aV8n37vi0RE5kxWzrK5Vk','0411587651'],
 ['PT','PT KIMA','Jl. Perintis Kemerdekaan KM.15',-5.1046,119.4979,'ChIJB2m1k4j8vi0RHYWNEuAUJUY','0411510158'],
 ['PT','PT Wira Kusuma','Jl. Perintis Kemerdekaan KM.16',-5.0947,119.5100,'ChIJtdM-ioL8vi0RoZBH8obCqhY','0411512475'],
 ['Instansi','BRMP Sulawesi Selatan','Jl. Perintis Kemerdekaan KM.17,5',-5.0843,119.5208,'ChIJP4PiPLD8vi0RTtG3XacqrOY','0411556449'] ] },
3: { area: 'Panakkukang (Urip Sumoharjo)', s: [
 ['Instansi','Kantor Gubernur Sulsel','Jl. Urip Sumoharjo No.269',-5.1391,119.4524,'ChIJQ3Br6TL9vi0Rj9AFgCn4O7M',''],
 ['Pengacara','Putra Sinaga & Partners (Graha Pena Lt.5)','Gedung Graha Pena, Pampang',-5.1369,119.4417,'ChIJd-nj9Qnlvi0RlxYN1lfSnAs','081354817469','Satu gedung: Yusuf Laoh & Partners, plus kantor-kantor PT. Tanya resepsionis.'],
 ['CV','CV Dwi Prima Karya','Jl. Sukamulia No.23, Tamamaung',-5.1426,119.4408,'ChIJIRGh-evjvi0RhuPjMYu9Z80','081148002400'],
 ['CV','CV Ladang Intan','Jl. Sukaria Raya No.58',-5.1446,119.4448,'ChIJL5nhkfjjvi0Ra1t1n6bqm_M','081340067626'],
 ['Notaris','Andi Sry Jumaini, S.H.','Jl. Abdullah Daeng Sirua No.444',-5.1489,119.4394,'ChIJ1SEsr9Divi0ROEPMfLhF87I','0411420606'] ] },
4: { area: 'Rappocini (Pettarani - Hertasning)', s: [
 ['PT','PT Penerbit Erlangga','Jl. Letjen Hertasning No.50',-5.1627,119.4422,'ChIJQ7tiPOvivi0RI3UBE8Y_nKE','0411883948'],
 ['Instansi','Dinas Sosial Prov. Sulsel','Jl. A.P. Pettarani No.59',-5.1564,119.4372,'ChIJrefWw77ivi0RRowyOHJwBe8','0411452971'],
 ['Notaris','Muh. Emil Gazali, S.H., M.Kn','Ruko Pettarani Center Blok B No.10',-5.1548,119.4364,'ChIJu6cyPibjvi0REhBxdUwY97I','085225166777'],
 ['Pengacara','Advokat H. Hasman Usman, S.H., M.H.','Jl. A.P. Pettarani Blk C No.8',-5.1545,119.4366,'ChIJx-zY8mXivi0RNRJ8daSPFsk','081355792200'],
 ['PT','PT Arci Pratama Konsultan','Jl. RSI Faisal Raya II No.15',-5.1613,119.4340,'ChIJY8m_-3wdvy0RviDjUI5LnUQ','0411859363'],
 ['CV','CV Hasani','Jl. RS Faisal 18 XVI No.80A',-5.1641,119.4294,'ChIJ26hKl2Djvi0RNxXogWu81Fg','082124841755'] ] },
5: { area: 'Pusat kota (Ahmad Yani - Sudirman)', s: [
 ['CV','CV Jaya Makmur Sejahtera','Jl. Ahmad Yani No.37k',-5.1323,119.4114,'ChIJ7a7K3KUCvy0R4IlsHOjc86A','04113655135'],
 ['Instansi','Kantor Wali Kota Makassar','Jl. Ahmad Yani No.2',-5.1330,119.4078,'ChIJI8MrkK8Cvy0RgMlurh3gqz0','04113617007'],
 ['Instansi','Mal Pelayanan Publik Makassar','Bulo Gading',-5.1352,119.4078,'ChIJlc_DWwADvy0RDch5D723Rr0',''],
 ['Pengacara','Kantor Hukum D.R.S & Partners','Jl. Jend. Sudirman No.5',-5.1348,119.4141,'ChIJMX3BPQD9vi0RIoSF1h2FfZg','082128574800','Alamat sama: PT Inet Global Indo. Mampir sekalian.'],
 ['Notaris','Yenni Saleh, S.H., M.Kn','Jl. Lamaddukelleng No.6',-5.1417,119.4107,'ChIJ5QGiwKwCvy0RlMB2rKxI3jQ','04113624024'],
 ['PT','PT Nindya Karya Makassar','Jl. Lamaddukelleng No.28',-5.1440,119.4108,'ChIJd1rvlFMdvy0Rr1nHggxup8Q','0411872597'] ] },
6: { area: 'Boulevard - Pengayoman (instansi tutup)', s: [
 ['CV','CV Global Teknik Makassar','Jl. Toddopuli II, Pandang',-5.1642,119.4481,'ChIJRzs6MK7jvi0RKkNHxiPnZoE','082191289059'],
 ['Notaris','Anne Glaudya Latanna','Jl. Adhyaksa Baru, Ruko Zamrud 2',-5.1557,119.4472,'ChIJq75ddkPjvi0Rlrt7Qqd8X40','081355944121'],
 ['Notaris','Fatmawaty Noor, S.H., M.Kn','Jl. Topaz Raya No.5',-5.1545,119.4407,'ChIJJ8evv7jivi0RnkejWXhtq1g','081241344431','Sabtu tutup jam 12.00, datang pagi.'],
 ['Pengacara','Maharadja Law Firm','Ruko Pettarani Square, Jl. A.P. Pettarani No.2',-5.1541,119.4385,'ChIJKShRuUzjvi0R4kh30ue-xY8','081355848082'],
 ['PT','PT Emilindo Persada Arsitektur','Ruko New Zamrud Blok A16, Pettarani',-5.1588,119.4372,'ChIJ1b4vR77ivi0ROjcuVjAQVqM','04114662684'] ] }
};
var HARI = ['', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
var LIBUR = { '2026-12-24': 'Cuti bersama Natal', '2026-12-25': 'Libur Natal', '2027-01-01': 'Tahun Baru' };

var JADWAL = [
 ['08.00', 'Follow-up WA: lead kemarin + PIC yang sudah dikunjungi'],
 ['09.00', 'Kunjungan 1-3 (target: nama PIC + nomor WA)'],
 ['12.00', 'Istirahat, kirim brosur/WA ke PIC pagi ini'],
 ['13.00', 'Kunjungan 4-6 + tawarkan jadwal test drive'],
 ['16.00', 'Masukkan hasil ke Lead, cek input idncrm'],
 ['17.00', 'Siapkan rute besok + konfirmasi janji test drive']
];
var BEKAL = ['Kartu nama', 'Brosur & price list terbaru', 'Surat pengantar / company profile dealer', 'Simulasi cicilan + hitungan hemat BBM', 'Slot test drive minggu ini sudah dicek', 'HP + powerbank'];
var TUTUP = ['Semua PIC sudah di-WA hari ini', 'Lead masuk Odoo', 'Minimal 1 janji test drive / presentasi'];

var SKRIP = {
 Instansi: [
  ['A - Izin presentasi', 'Selamat pagi Pak/Bu, saya AWI dari BYD Haka Karebosi. Izin, kepada siapa saya bisa titip penawaran kendaraan listrik untuk dinas maupun pribadi pegawai? 10 menit saja, unit test drive bisa saya bawa ke kantor.'],
  ['B - Test drive di kantor', 'Pagi Pak/Bu, saya AWI (BYD). Kami bisa bawa unit ke halaman kantor supaya pegawai coba langsung saat jam istirahat, gratis. Untuk izinnya saya bersurat ke bagian mana?'],
  ['C - Hemat operasional', 'Pagi Pak/Bu, saya AWI dari BYD. Boleh saya titip hitungan perbandingan biaya harian mobil bensin vs listrik untuk kendaraan kantor? Cocoknya saya serahkan ke bagian umum atau perlengkapan?']],
 PT: [
  ['A - Armada', 'Pagi Pak/Bu, saya AWI dari BYD Haka Karebosi. Kantor pakai berapa kendaraan operasional? Saya bisa buatkan hitungan biaya BBM vs listrik sesuai jarak harian armadanya.'],
  ['B - Pimpinan', 'Pagi Pak/Bu, saya AWI (BYD). Boleh saya ketemu pimpinan atau GA 10 menit? Ada opsi Atto 1 untuk operasional dan Denza D9 untuk direksi, bisa dicoba dulu di sini.'],
  ['C - Ringan', 'Pagi Pak/Bu, saya AWI dari BYD. Izin titip brosur. Kalau tahun 2027 ada rencana tambah atau ganti kendaraan, siapa yang biasanya memutuskan?']],
 CV: [
  ['A - Biaya jalan', 'Pagi Pak/Bu, saya AWI dari BYD. Sehari kendaraan usaha jalan berapa kilometer? Dari situ saya hitungkan selisih bensin vs listriknya, lalu Bapak/Ibu nilai sendiri.'],
  ['B - Coba dulu', 'Pagi Pak/Bu, saya AWI (BYD Haka Karebosi). Mau saya bawakan unitnya ke sini? Cukup 15 menit keliling, tidak harus beli.'],
  ['C - Cicilan', 'Pagi Pak/Bu, saya AWI dari BYD. Kalau mau tambah kendaraan tanpa ganggu modal usaha, saya bisa buatkan simulasi kredit beberapa leasing. Minat model yang mana?']],
 Notaris: [
  ['A - Personal', 'Selamat pagi Pak/Bu Notaris, saya AWI dari BYD Haka Karebosi. Untuk mobilitas dalam kota tiap hari, boleh saya siapkan test drive di depan kantor di jam yang Bapak/Ibu longgar?'],
  ['B - Singkat', 'Pagi Pak/Bu, saya AWI (BYD). Saya tidak lama, izin titip kartu nama. Kapan waktu yang enak saya bawakan unit untuk dicoba 15 menit?'],
  ['C - Mobil kedua', 'Pagi Pak/Bu, saya AWI dari BYD. Banyak yang lirik EV untuk mobil kedua harian. Di rumah sudah ada mobil utama? Saya bisa hitungkan hematnya kalau yang harian diganti listrik.']],
 Pengacara: [
  ['A - Citra', 'Selamat pagi Pak/Bu, saya AWI dari BYD Haka Karebosi. Untuk ketemu klien, ada pilihan sedan, SUV, sampai Denza D9. Mau saya bawakan yang mana untuk dicoba?'],
  ['B - Waktu', 'Pagi Pak/Bu, saya AWI (BYD). Saya tahu jadwal sidang padat, cukup 5 menit. Boleh minta WA untuk kirim info, lalu Bapak/Ibu pilih sendiri waktu test drive?'],
  ['C - Hitungan', 'Pagi Pak/Bu, saya AWI dari BYD. Sering bolak-balik pengadilan dan luar kota? Saya cek dulu rute rutinnya, baru saya sarankan tipe yang jaraknya aman.']]
};
var WA_TEKS = [
 ['A - Terima kasih', 'Halo Pak/Bu, saya AWI dari BYD Haka Karebosi, yang tadi mampir. Terima kasih waktunya. Saya kirimkan info unitnya ya. Kalau mau dicoba, lebih enak {hari1} atau {hari2}?'],
 ['B - Hitungan', 'Halo Pak/Bu, AWI dari BYD. Boleh tahu sehari rata-rata jalan berapa km? Nanti saya kirim hitungan bensin vs listriknya, khusus sesuai pemakaian Bapak/Ibu.'],
 ['C - Dorong SPK', 'Halo Pak/Bu, AWI dari BYD. Saya lagi cek stok warna untuk minggu ini. Kalau ada tipe yang cocok, mau saya bantu cek ketersediaan dan simulasi booking fee-nya?']
];

var css = '.rbar{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;text-align:left;background:var(--acc);color:var(--acc-ink);border:0;border-radius:var(--r);padding:14px 16px;margin-bottom:12px;font:800 15px "Plus Jakarta Sans",sans-serif}.rbar small{display:block;font-weight:600;font-size:12.5px;opacity:.85;margin-top:2px}'
+ '.rdays{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:10px}.rdays button{min-height:48px;border:1px solid var(--line2);background:var(--card);color:var(--ink2);border-radius:var(--r-s);font:700 12px "Plus Jakarta Sans",sans-serif}.rdays button.on{background:var(--acc);color:var(--acc-ink);border-color:var(--acc)}'
+ '.rck{display:flex;gap:10px;align-items:flex-start;margin:0;padding:10px 14px;border-top:1px solid var(--line);font-weight:600;font-size:14px;color:var(--ink)}.rck:first-child{border-top:0}.rck input{width:22px;height:22px;min-height:22px;flex:none;margin:0;accent-color:var(--acc)}'
+ '.rst{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:12px 14px;margin-bottom:8px}.rst .rck{padding:0;border:0}.rst p{margin:4px 0 0 32px;color:var(--mut);font-size:13px}.rbtn{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.rb{display:inline-flex;align-items:center;min-height:40px;padding:0 12px;border-radius:var(--r-s);border:1px solid var(--line2);background:var(--card);color:var(--ink);font:700 13px "Plus Jakarta Sans",sans-serif;text-decoration:none}.rb.a{background:var(--acc-soft);color:var(--acc);border-color:transparent}'
+ '.rin{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.rin input{min-height:44px;font-size:14px;padding:10px}.rsk{padding:10px 14px;border-top:1px solid var(--line);font-size:13.5px;line-height:1.5}.rsk b{display:block;margin-bottom:4px}.rsk .rb{margin-top:8px}.rjd{display:flex;gap:12px;padding:9px 14px;border-top:1px solid var(--line);font-size:13.5px}.rjd:first-child{border-top:0}.rjd b{flex:none;width:44px}.rlib{background:var(--danger-bg);color:var(--hot);border-radius:var(--r);padding:12px 14px;margin-bottom:12px;font-weight:700;font-size:14px}';
var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
function wita() { return new Date(Date.now() + 8 * 36e5) } /* baca dengan getUTC* */
function iso(d) { return d.toISOString().slice(0, 10) }
/* Tanggal terdekat (hari ini atau ke depan) untuk hari ke-h */
function tglHari(h) { var n = wita(), w = n.getUTCDay(); return new Date(n.getTime() + ((h - w + 7) % 7) * 864e5) }
function hariIni() { return wita().getUTCDay() || 1 }
function get(k) { try { return JSON.parse(localStorage.getItem(k)) || {} } catch (e) { return {} } }
function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }
function maps(s) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s[1] + ' ' + s[2] + ' Makassar') + '&query_place_id=' + s[5] }
function rute(list) {
  var last = list[list.length - 1], via = list.slice(0, -1);
  var nm = function (s) { return (s[1] + ', ' + s[2] + ', Makassar').replace(/\|/g, ' ') };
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

function barTeks() {
  var h = hariIni(), d = tglHari(h), k = get('awi_r_' + iso(d)), n = RUTE[h].s.filter(function (s) { return k['s' + s[5]] }).length;
  var lib = LIBUR[iso(wita())];
  bar.innerHTML = '<span>Rencana kunjungan ' + HARI[h] + '<small>' + (lib ? esc(lib) + ', instansi tutup' : esc(RUTE[h].area) + ' · ' + n + '/' + RUTE[h].s.length + ' dikunjungi') + '</small></span><span aria-hidden="true">›</span>';
}
function ck(id, teks, k) { return '<label class="rck"><input type="checkbox" data-k="' + id + '"' + (k[id] ? ' checked' : '') + '><span>' + esc(teks) + '</span></label>' }
function skripBlok(judul, arr) {
  return '<details><summary>' + esc(judul) + '</summary>' + arr.map(function (x) { return '<div class="rsk"><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span><br><button type="button" class="rb a" data-salin="' + esc(x[1]) + '">Salin</button></div>' }).join('') + '</details>';
}
function gambar() {
  var h = pilih, d = tglHari(h), key = 'awi_r_' + iso(d), k = get(key), R = RUTE[h], lib = LIBUR[iso(d)];
  var tgl = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  var e2 = new Date(d.getTime() + 864e5), e3 = new Date(d.getTime() + 2 * 864e5);
  var nh = function (x) { if (x.getUTCDay() === 0) x = new Date(x.getTime() + 864e5); while (LIBUR[iso(x)]) x = new Date(x.getTime() + 864e5); return x };
  var h1 = nh(e2), h2 = nh(new Date(Math.max(e3.getTime(), h1.getTime() + 864e5)));
  var nmh = function (x) { return x.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short', timeZone: 'UTC' }) };
  var wat = WA_TEKS.map(function (x) { return [x[0], x[1].replace('{hari1}', nmh(h1)).replace('{hari2}', nmh(h2))] });
  var kats = []; R.s.forEach(function (s) { if (kats.indexOf(s[0]) < 0) kats.push(s[0]) });
  sec.innerHTML =
    '<div class="rdays" role="group" aria-label="Pilih hari">' + [1, 2, 3, 4, 5, 6].map(function (i) { return '<button type="button" data-h="' + i + '" aria-pressed="' + (i === h) + '" class="' + (i === h ? 'on' : '') + '">' + HARI[i].slice(0, 3) + '<br>' + tglHari(i).getUTCDate() + '</button>' }).join('') + '</div>'
    + (lib ? '<div class="rlib">' + esc(lib) + ': kantor tutup. Pakai hari ini untuk follow-up WA, rute dipakai pekan depan.</div>' : '')
    + '<div class="card"><h2>' + HARI[h] + ', ' + tgl + '</h2><p class="hint">' + esc(R.area) + ' · ' + R.s.length + ' tujuan, sudah diurutkan</p><a class="cta" style="display:block;text-align:center;text-decoration:none" target="_blank" rel="noopener" href="' + rute(R.s) + '">Buka rute di Google Maps</a><p class="hint">Titik awal = lokasi HP. Kalau tidak semua titik muncul, pakai tombol Maps di tiap tujuan.</p></div>'
    + '<section class="block"><div class="block-h"><h2>Jadwal</h2></div><div class="sheet">' + JADWAL.map(function (j) { return '<div class="rjd"><b class="num">' + j[0] + '</b><span>' + esc(j[1]) + '</span></div>' }).join('') + '</div></section>'
    + '<section class="block"><div class="block-h"><h2>Bekal</h2></div><div class="sheet">' + BEKAL.map(function (t, i) { return ck('b' + i, t, k) }).join('') + '</div></section>'
    + '<section class="block"><div class="block-h"><h2>Tujuan</h2><small id="rN"></small></div>' + R.s.map(function (s, i) {
      return '<div class="rst">' + ck('s' + s[5], (i + 1) + '. [' + s[0] + '] ' + s[1], k) + '<p>' + esc(s[2]) + (s[7] ? '<br>' + esc(s[7]) : '') + '</p><div class="rbtn"><a class="rb a" target="_blank" rel="noopener" href="' + maps(s) + '">Maps</a>' + kontak(s[6]) + '</div>'
        + '<div class="rin"><input data-t="n' + s[5] + '" placeholder="Nama PIC" aria-label="Nama PIC ' + esc(s[1]) + '" value="' + esc(k['n' + s[5]] || '') + '"><input data-t="h' + s[5] + '" inputmode="tel" placeholder="No WA PIC" aria-label="No WA PIC ' + esc(s[1]) + '" value="' + esc(k['h' + s[5]] || '') + '"></div></div>';
    }).join('') + '<button type="button" class="cta alt" id="rLead">Pindahkan PIC ke Input Lead</button><div class="out" id="rOut" role="status"></div></section>'
    + '<section class="block"><div class="block-h"><h2>Skrip di tempat</h2></div>' + kats.map(function (c) { return skripBlok(c, SKRIP[c]) }).join('') + '</section>'
    + '<section class="block"><div class="block-h"><h2>WA setelah kunjungan</h2></div>' + skripBlok('3 versi untuk A/B test', wat) + '</section>'
    + '<section class="block"><div class="block-h"><h2>Tutup hari</h2></div><div class="sheet">' + TUTUP.map(function (t, i) { return ck('t' + i, t, k) }).join('') + '</div></section>';

  function hitung() { var n = R.s.filter(function (s) { return k['s' + s[5]] }).length; sec.querySelector('#rN').textContent = n + '/' + R.s.length + ' dikunjungi' }
  hitung();
  sec.querySelectorAll('[data-h]').forEach(function (b) { b.onclick = function () { pilih = +b.dataset.h; gambar() } });
  sec.querySelectorAll('[data-k]').forEach(function (c) { c.onchange = function () { k[c.dataset.k] = c.checked; put(key, k); hitung() } });
  sec.querySelectorAll('[data-t]').forEach(function (i) { i.oninput = function () { k[i.dataset.t] = i.value; put(key, k) } });
  sec.querySelectorAll('[data-salin]').forEach(function (b) { b.onclick = function () { salin(b.dataset.salin, b) } });
  sec.querySelector('#rLead').onclick = function () {
    var L = [];
    R.s.forEach(function (s) { var n = (k['n' + s[5]] || '').trim(), hp = (k['h' + s[5]] || '').replace(/[\s.-]/g, ''); if (n && hp) L.push(n + ' ' + hp) });
    var o = sec.querySelector('#rOut');
    if (!L.length) { o.textContent = 'Isi dulu nama PIC dan nomor WA di salah satu tujuan.'; o.className = 'out on err'; return }
    var ta = document.getElementById('lDaftar');
    ta.value = (ta.value.trim() ? ta.value.trim() + '\n' : '') + L.join('\n');
    document.getElementById('lSumber').value = 'Canvassing';
    var inputSaja = document.querySelectorAll('#lSapaan button')[1]; if (inputSaja) inputSaja.click();
    document.querySelector('#nav button[data-v="lead"]').click();
  };
}
function buka() {
  pilih = hariIni(); gambar();
  document.querySelectorAll('#app .view').forEach(function (s) { s.classList.toggle('on', s === sec) });
  document.querySelectorAll('#nav button').forEach(function (b) { b.classList.remove('on'); b.removeAttribute('aria-current') });
  document.getElementById('hdrTitle').textContent = 'Rencana Harian';
  document.getElementById('btnRefresh').style.visibility = 'hidden';
  window.scrollTo(0, 0);
}
bar.onclick = buka;
var dbtn = document.querySelector('#nav button[data-v="dash"]'); if (dbtn) dbtn.addEventListener('click', barTeks);
barTeks();
})();
