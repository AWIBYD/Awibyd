/* Pengadaan Pemerintah (SiRUP Sulsel): data dari API, tidak disimpan di halaman ini. */
(function () {
var app = document.querySelector('#app main'), dash = document.getElementById('v-dash');
if (!app) return;
var API = 'https://n8n.srv1955808.hstgr.cloud/webhook/awi-app-api2';
var LINK = 'https://sirup.inaproc.id/sirup/home/detailPaketPenyediaPublic2017/';
var STATUS = ['', 'Sudah chat', 'Minta KAK', 'Penawaran terkirim', 'SPK', 'Batal'];
var BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
var data = [], batas = 20;
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
function $(i) { return document.getElementById(i) }
function kirim(body) {
  try { body.token = localStorage.getItem('awi_t') } catch (e) {}
  return fetch(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    .then(function (r) { return r.json() }).then(function (j) { if (j.error) throw new Error(j.message || 'gagal'); return j });
}
function rp(n) { n = Number(n) || 0; return n >= 1000 ? 'Rp' + (n / 1000).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' M' : 'Rp' + n.toLocaleString('id-ID') + ' jt' }
function urut(s) { var p = String(s || '').split(' '); return (+p[1] || 9999) * 100 + BLN.indexOf(p[0]) }

var css = document.createElement('style');
css.textContent = '.sr-item{border-top:1px solid var(--line);padding:14px 0}.sr-item h3{margin:0;font-size:15px}.sr-item p{margin:4px 0 0;font-size:13.5px;color:var(--mut)}.sr-item dl{display:grid;grid-template-columns:minmax(0,36%) minmax(0,1fr);gap:6px 12px;margin:10px 0 0;font-size:13.5px}.sr-item dt{color:var(--mut)}.sr-item dd{margin:0;overflow-wrap:anywhere;white-space:pre-line}.sr-item summary{margin-top:8px;font-weight:700;font-size:13.5px;min-height:32px}.sr-btn{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.sr-btn button,.sr-btn a{min-height:40px;display:inline-flex;align-items:center;padding:0 12px;border-radius:var(--r-s);border:1px solid var(--line2);background:var(--card);color:var(--ink);font:700 13px "Plus Jakarta Sans",sans-serif;text-decoration:none}';
document.head.appendChild(css);

var sec = document.createElement('section'); sec.className = 'view'; sec.id = 'v-sirup';
sec.innerHTML = '<div class="card"><h2>Pengadaan Pemerintah</h2><p class="hint" id="srInfo" role="status">Memuat data...</p>'
  + '<label for="srJenis">Tampilkan</label><select id="srJenis"><option value="">Semua paket</option><option value="p">Prioritas</option><option value="Beli">Beli unit</option><option value="Sewa">Sewa</option></select>'
  + '<div class="two"><div><label for="srBulan">Bulan pemilihan</label><select id="srBulan"></select></div><div><label for="srKab">Kab/Kota</label><select id="srKab"></select></div></div>'
  + '<label for="srCari">Cari instansi atau kode RUP</label><input id="srCari" type="search">'
  + '<button type="button" class="cta" id="srPdf">Unduh PDF semua paket</button><div id="srList"></div><button class="cta alt" id="srLagi" style="display:none">Tampilkan lebih banyak</button></div>';
app.appendChild(sec);

function pesan(r) {
  var u = r.jenis === 'Sewa' ? 'sewa kendaraan' : 'pengadaan kendaraan';
  return [
    'Selamat pagi Pak/Bu, saya AWI dari BYD Haka Karebosi Makassar. Saya lihat di SiRUP ada rencana ' + u + ' di ' + r.instansi + ' (RUP ' + r.id_rup + '). Boleh saya minta KAK atau spesifikasinya?',
    'Selamat pagi Pak/Bu, untuk ' + u + ' RUP ' + r.id_rup + ', apakah mobil listrik bisa dipertimbangkan? Saya siap kirim perbandingan biaya operasionalnya.',
    'Selamat pagi Pak/Bu, boleh kami bawa unit ke ' + r.instansi + ' untuk dilihat tim terkait RUP ' + r.id_rup + '? Besok atau lusa, mana yang longgar?'
  ];
}
function baris(k, v) { return '<dt>' + k + '</dt><dd>' + esc(v || 'belum diambil') + '</dd>' }
var HR = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
function tgl(s) { var p = String(s).split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]); return HR[d.getDay()] + ' ' + d.getDate() + ' ' + BLN[d.getMonth()].slice(0, 3) }
function kartu(r) {
  return '<div class="sr-item" data-id="' + esc(r.id_rup) + '"><h3>' + esc(r.instansi) + '</h3>'
    + '<p><b>' + rp(r.pagu_juta) + '</b> · ' + esc(r.jenis) + ' · ' + esc(r.jadwal_pemilihan) + ' · ' + esc(r.kab_kota) + (r.pantau_detail ? ' · Prioritas' : '') + (r.status_follow_up ? ' · ' + esc(r.status_follow_up) : '') + '</p>'
    + (r.jadwal_kunjungan ? '<p><b>Jadwal: ' + tgl(r.jadwal_kunjungan) + ' · ' + esc(r.cara_kontak) + '</b></p>' : '')
    + (r.inaproc ? '<p>INAPROC: ' + (r.inaproc.ada_di_rup ? 'cocok di RUP' : 'belum ditemukan di RUP (instansi pusat/vertikal)') + ' · ' + (r.inaproc.transaksi ? 'sudah ada transaksi' : 'belum ada transaksi') + ' · data ' + esc(r.inaproc.sinkron) + (r.sumber === 'INAPROC' ? ' · Tambahan dari INAPROC' : '') + '</p>' : '')
    + '<details><summary>Detail dan follow-up</summary><dl>'
    + (r.detail ? r.detail.map(function (d) { return baris(esc(d[0]), d[1]) }).join('') : baris('Paket', r.nama_paket) + baris('Kode RUP', r.id_rup) + baris('Volume', r.volume) + baris('Spesifikasi', r.spesifikasi))
    + baris('Data per', r.ditemukan) + '</dl>'
    + '<label>Status follow-up</label><select data-st>' + STATUS.map(function (s) { return '<option value="' + s + '"' + (s === (r.status_follow_up || '') ? ' selected' : '') + '>' + (s || 'Belum') + '</option>' }).join('') + '</select>'
    + '<div class="sr-btn"><button type="button" data-c="0">Salin chat A (KAK)</button><button type="button" data-c="1">Salin chat B (EV)</button><button type="button" data-c="2">Salin chat C (unit)</button>'
    + '<button type="button" data-pdf>Unduh PDF</button>'
    + '<a href="' + LINK + encodeURIComponent(r.id_rup) + '" target="_blank" rel="noopener">Buka SiRUP (Print resmi)</a></div></details></div>';
}
/* PDF dibuat di HP, tanpa library: teks A4 dengan huruf Helvetica bawaan PDF. */
var ukur = document.createElement('canvas').getContext('2d');
function bersih(s) { return String(s == null ? '' : s).replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, '-').replace(/\s+/g, ' ').replace(/[^\x20-\x7e\xa0-\xff]/g, '?').trim() }
function lipat(s, ukuran, tebal, lebar) {
  ukur.font = (tebal ? 'bold ' : '') + ukuran + 'px Helvetica, Arial, sans-serif';
  var out = [], baris = '';
  bersih(s).split(' ').forEach(function (kata) {
    while (ukur.measureText(kata).width > lebar * 0.95) {
      var n = kata.length; while (n > 1 && ukur.measureText(kata.slice(0, n)).width > lebar * 0.95) n--;
      if (baris) { out.push(baris); baris = '' } out.push(kata.slice(0, n)); kata = kata.slice(n);
    }
    var coba = baris ? baris + ' ' + kata : kata;
    if (ukur.measureText(coba).width > lebar * 0.95) { out.push(baris); baris = kata } else baris = coba;
  });
  if (baris) out.push(baris);
  return out;
}
function buatPdf(rows, judul) {
  var hal = [], isiHal, y;
  function halaman() { isiHal = []; hal.push(isiHal); y = 800 }
  function tulis(t, x, ukuran, tebal) { isiHal.push('BT /F' + (tebal ? 2 : 1) + ' ' + ukuran + ' Tf ' + x + ' ' + y + ' Td (' + t.replace(/[\\()]/g, '\\$&') + ') Tj ET') }
  halaman();
  lipat(judul, 14, true, 515).forEach(function (l) { tulis(l, 40, 14, true); y -= 18 });
  tulis('Salinan isi halaman SiRUP (sirup.inaproc.id), disusun AWI - BYD Haka Karebosi Makassar.', 40, 9, false); y -= 24;
  rows.forEach(function (r) {
    var isi = r.detail || [['Kode RUP', r.id_rup], ['Nama Paket', r.nama_paket], ['Volume Pekerjaan', r.volume], ['Spesifikasi Pekerjaan', r.spesifikasi], ['Total Pagu', rp(r.pagu_juta)], ['Jadwal Pemilihan Penyedia', r.jadwal_pemilihan]];
    var data = isi.concat([['Data diambil', r.ditemukan], ['Tautan resmi', LINK + r.id_rup]]).map(function (d) {
      var nilai = String(d[1] || '-').split('\n').reduce(function (a, l) { return a.concat(lipat(l, 9, false, 395)) }, []);
      return { k: lipat(d[0], 9, true, 105), v: nilai };
    });
    var kepala = lipat(r.instansi, 12, true, 515);
    var tinggi = kepala.length * 15 + data.reduce(function (a, d) { return a + Math.max(d.k.length, d.v.length) * 12 }, 0) + 8;
    if (y - tinggi < 40 && y < 740) halaman();
    kepala.forEach(function (l) { tulis(l, 40, 12, true); y -= 15 });
    data.forEach(function (d) { for (var i = 0; i < Math.max(d.k.length, d.v.length); i++) { if (y < 40) halaman(); if (d.k[i]) tulis(d.k[i], 40, 9, true); if (d.v[i]) tulis(d.v[i], 160, 9, false); y -= 12 } });
    y -= 8; isiHal.push('0.8 G 40 ' + (y + 8) + ' m 555 ' + (y + 8) + ' l S 0 G'); y -= 12;
  });
  var obj = ['<< /Type /Catalog /Pages 2 0 R >>', '', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'], kids = [];
  hal.forEach(function (h) {
    var c = h.join('\n'), n = obj.length + 1;
    kids.push(n + ' 0 R');
    obj.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ' + (n + 1) + ' 0 R >>', '<< /Length ' + c.length + ' >>\nstream\n' + c + '\nendstream');
  });
  obj[1] = '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + kids.length + ' >>';
  var out = '%PDF-1.4\n', off = [];
  obj.forEach(function (o, i) { off.push(out.length); out += (i + 1) + ' 0 obj\n' + o + '\nendobj\n' });
  var x = out.length;
  out += 'xref\n0 ' + (obj.length + 1) + '\n0000000000 65535 f \n' + off.map(function (o) { return ('000000000' + o).slice(-10) + ' 00000 n \n' }).join('') + 'trailer\n<< /Size ' + (obj.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + x + '\n%%EOF';
  var u = new Uint8Array(out.length); for (var i = 0; i < out.length; i++) u[i] = out.charCodeAt(i) & 255;
  return new Blob([u], { type: 'application/pdf' });
}
function unduh(rows, judul, nama) {
  var url = URL.createObjectURL(buatPdf(rows, judul)), a = document.createElement('a');
  a.href = url; a.download = nama.replace(/[^A-Za-z0-9 ._-]/g, ' ').replace(/ +/g, ' ') + '.pdf'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(url) }, 30000);
}
function tersaring() {
  var j = $('srJenis').value, b = $('srBulan').value, k = $('srKab').value, q = $('srCari').value.trim().toLowerCase();
  var f = data.filter(function (r) {
    return (!j || (j === 'p' ? r.pantau_detail : r.jenis === j)) && (!b || r.jadwal_pemilihan === b) && (!k || r.kab_kota === k)
      && (!q || (r.instansi + ' ' + r.id_rup + ' ' + (r.nama_paket || '')).toLowerCase().indexOf(q) > -1);
  });
  return f;
}
function gambar() {
  var f = tersaring();
  var tot = f.reduce(function (a, r) { return a + (Number(r.pagu_juta) || 0) }, 0);
  $('srInfo').textContent = f.length + ' paket, total pagu ' + rp(Math.round(tot)) + (disembunyikan ? '. ' + disembunyikan + ' paket lewat jadwal disembunyikan.' : '');
  $('srList').innerHTML = f.length ? f.slice(0, batas).map(kartu).join('') : '<div class="empty">Tidak ada paket yang cocok.</div>';
  $('srPdf').textContent = 'Unduh PDF (' + f.length + ' paket)'; $('srPdf').disabled = !f.length;
  $('srLagi').style.display = f.length > batas ? '' : 'none';
}
function opsi(el, semua, arr) { var v = el.value; el.innerHTML = '<option value="">' + semua + '</option>' + arr.map(function (x) { return '<option>' + esc(x) + '</option>' }).join(''); el.value = v }
function unik(k) { return data.map(function (r) { return r[k] }).filter(function (v, i, a) { return v && a.indexOf(v) === i }) }
/* Kedaluwarsa = bulan akhir Jadwal Pemilihan Penyedia sudah lewat. Tanpa salinan detail, pakai jadwal_pemilihan. */
function lewat(r) {
  var d = (r.detail || []).filter(function (x) { return x[0] === 'Jadwal Pemilihan Penyedia' })[0];
  var akhir = d ? String(d[1]).split('\n').pop().split('|').pop().trim() : r.jadwal_pemilihan;
  var kini = new Date();
  return urut(akhir) < kini.getFullYear() * 100 + kini.getMonth();
}
var disembunyikan = 0;
function muat() {
  $('srInfo').textContent = 'Memuat data...';
  kirim({ action: 'sirup' }).then(function (j) {
    var semua = j.data || []; data = semua.filter(function (r) { return !lewat(r) }); disembunyikan = semua.length - data.length;
    opsi($('srBulan'), 'Semua bulan', unik('jadwal_pemilihan').sort(function (a, b) { return urut(a) - urut(b) }));
    opsi($('srKab'), 'Semua daerah', unik('kab_kota').sort());
    gambar();
  }).catch(function (e) { $('srInfo').textContent = 'Gagal memuat: ' + e.message + '. Tekan tombol menu lagi.' });
}
['srJenis', 'srBulan', 'srKab', 'srCari'].forEach(function (i) { $(i).oninput = function () { batas = 20; gambar() } });
$('srLagi').onclick = function () { batas += 20; gambar() };
$('srPdf').onclick = function () { var f = tersaring(); unduh(f, 'Pengadaan Kendaraan Pemerintah Sulawesi Selatan (' + f.length + ' paket)', 'Pengadaan SiRUP Sulsel ' + f.length + ' paket') };
$('srList').addEventListener('click', function (e) {
  var p = e.target.closest('[data-pdf]');
  if (p) { var idp = p.closest('.sr-item').dataset.id, rr = data.filter(function (x) { return x.id_rup === idp })[0]; unduh([rr], 'Detail Paket Pengadaan', 'SiRUP ' + rr.id_rup + ' ' + rr.instansi); return }
  var b = e.target.closest('[data-c]'); if (!b) return;
  var id = b.closest('.sr-item').dataset.id, r = data.filter(function (x) { return x.id_rup === id })[0];
  var awal = b.textContent, t = pesan(r)[+b.dataset.c];
  var ok = function () { b.textContent = 'Tersalin ✓'; setTimeout(function () { b.textContent = awal }, 1500) };
  if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, function () { prompt('Salin pesan ini', t) }); else prompt('Salin pesan ini', t);
});
$('srList').addEventListener('change', function (e) {
  var s = e.target.closest('[data-st]'); if (!s) return;
  var id = s.closest('.sr-item').dataset.id, r = data.filter(function (x) { return x.id_rup === id })[0];
  s.disabled = true;
  kirim({ action: 'sirup_status', id_rup: id, status: s.value }).then(function () { r.status_follow_up = s.value; s.disabled = false; $('srInfo').textContent = 'Status ' + r.instansi + ' disimpan.' })
    .catch(function (er) { s.value = r.status_follow_up || ''; s.disabled = false; $('srInfo').textContent = 'Gagal simpan: ' + er.message });
});

function buka() {
  document.querySelectorAll('#app .view').forEach(function (s) { s.classList.toggle('on', s.id === 'v-sirup') });
  $('hdrTitle').textContent = 'Pengadaan'; $('hdrSub').textContent = 'SiRUP Sulawesi Selatan'; $('btnRefresh').style.visibility = 'hidden';
  muat(); window.scrollTo(0, 0);
}
var balik = document.createElement('button'); balik.type = 'button'; balik.className = 'cta alt'; balik.textContent = '‹ Semua menu';
balik.style.cssText = 'margin:0 0 12px';
balik.onclick = function () { var n = document.querySelector('#nav button[data-v="more"]'); if (n) n.click() };
sec.insertBefore(balik, sec.firstChild);

/* Jadwal prioritas kunjungan B2B pengadaan di Dashboard. */
var jadwal = document.createElement('div'); jadwal.className = 'card'; jadwal.id = 'srJadwal'; jadwal.style.display = 'none';
if (dash) dash.insertBefore(jadwal, dash.firstChild);
function muatJadwal() {
  var t; try { t = localStorage.getItem('awi_t') } catch (e) {}
  if (!dash || !t) return;
  kirim({ action: 'sirup_jadwal' }).then(function (j) {
    var list = (j.data || []).filter(function (r) { return !lewat(r) && ['SPK', 'Batal'].indexOf(r.status_follow_up) < 0 });
    jadwal.style.display = list.length ? '' : 'none';
    var n = new Date(), kini = n.getFullYear() + '-' + ('0' + (n.getMonth() + 1)).slice(-2) + '-' + ('0' + n.getDate()).slice(-2);
    jadwal.innerHTML = '<h2>Prioritas kunjungan B2B</h2><p class="hint">Paket pengadaan dari SiRUP</p>' + list.map(function (r) {
      var telat = r.jadwal_kunjungan < kini && !r.status_follow_up;
      return '<div class="sr-item"><h3>' + (r.jadwal_kunjungan === kini ? 'Hari ini' : tgl(r.jadwal_kunjungan)) + (telat ? ' (terlewat)' : '') + ' · ' + esc(r.cara_kontak) + '</h3><p><b>' + esc(r.instansi) + '</b> · ' + rp(r.pagu_juta) + ' · ' + esc(r.jenis)
        + (r.status_follow_up ? ' · ' + esc(r.status_follow_up) : '') + '</p><p>' + esc(r.lokasi) + '</p><div class="sr-btn"><button type="button" data-buka="' + esc(r.id_rup) + '">Buka paket</button>'
        + (r.cara_kontak === 'Kunjungan' ? '<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(r.instansi.replace(/ \(.*\)/, '') + ' ' + (r.lokasi || '')) + '">Maps</a>' : '') + '</div></div>';
    }).join('');
  }).catch(function () {});
}
jadwal.addEventListener('click', function (e) {
  var b = e.target.closest('[data-buka]'); if (!b) return;
  $('srCari').value = b.dataset.buka; $('srJenis').value = ''; $('srBulan').value = ''; $('srKab').value = ''; batas = 20; buka();
});
var tombolDash = document.querySelector('#nav button[data-v="dash"]'); if (tombolDash) tombolDash.addEventListener('click', muatJadwal);
muatJadwal();

/* Kotak menu di "Lainnya". Modul menu itu dimuat dari server dan menggambar ulang isinya, jadi dipantau. */
function pasang() {
  var grid = document.querySelector('#v-more .mgrid');
  if (!grid || document.getElementById('srTile')) return;
  var t = document.createElement('button'); t.type = 'button'; t.className = 'mt'; t.id = 'srTile';
  t.innerHTML = '<i aria-hidden="true">🏛️</i><b>Pengadaan Pemerintah</b><span>Paket kendaraan di SiRUP Sulsel</span>';
  t.onclick = buka;
  grid.insertBefore(t, grid.firstChild);
}
new MutationObserver(pasang).observe(document.getElementById('app'), { childList: true, subtree: true });
pasang();
})();
