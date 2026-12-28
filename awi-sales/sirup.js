/* Pengadaan Pemerintah (SiRUP Sulsel): data dari API, tidak disimpan di halaman ini. */
(function () {
var app = document.querySelector('#app main');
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
css.textContent = '.sr-item{border-top:1px solid var(--line);padding:14px 0}.sr-item h3{margin:0;font-size:15px}.sr-item p{margin:4px 0 0;font-size:13.5px;color:var(--mut)}.sr-item dl{display:grid;grid-template-columns:auto 1fr;gap:3px 12px;margin:10px 0 0;font-size:13.5px}.sr-item dt{color:var(--mut)}.sr-item dd{margin:0;overflow-wrap:anywhere}.sr-item summary{margin-top:8px;font-weight:700;font-size:13.5px;min-height:32px}.sr-btn{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.sr-btn button,.sr-btn a{min-height:40px;display:inline-flex;align-items:center;padding:0 12px;border-radius:var(--r-s);border:1px solid var(--line2);background:var(--card);color:var(--ink);font:700 13px "Plus Jakarta Sans",sans-serif;text-decoration:none}';
document.head.appendChild(css);

var sec = document.createElement('section'); sec.className = 'view'; sec.id = 'v-sirup';
sec.innerHTML = '<div class="card"><h2>Pengadaan Pemerintah</h2><p class="hint" id="srInfo" role="status">Memuat data...</p>'
  + '<label for="srJenis">Tampilkan</label><select id="srJenis"><option value="">Semua paket</option><option value="p">Prioritas</option><option value="Beli">Beli unit</option><option value="Sewa">Sewa</option></select>'
  + '<div class="two"><div><label for="srBulan">Bulan pemilihan</label><select id="srBulan"></select></div><div><label for="srKab">Kab/Kota</label><select id="srKab"></select></div></div>'
  + '<label for="srCari">Cari instansi atau kode RUP</label><input id="srCari" type="search">'
  + '<div id="srList"></div><button class="cta alt" id="srLagi" style="display:none">Tampilkan lebih banyak</button></div>';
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
function kartu(r) {
  return '<div class="sr-item" data-id="' + esc(r.id_rup) + '"><h3>' + esc(r.instansi) + '</h3>'
    + '<p><b>' + rp(r.pagu_juta) + '</b> · ' + esc(r.jenis) + ' · ' + esc(r.jadwal_pemilihan) + ' · ' + esc(r.kab_kota) + (r.pantau_detail ? ' · Prioritas' : '') + (r.status_follow_up ? ' · ' + esc(r.status_follow_up) : '') + '</p>'
    + '<details><summary>Detail dan follow-up</summary><dl>'
    + baris('Paket', r.nama_paket) + baris('Kode RUP', r.id_rup) + baris('Sumber dana', r.sumber_dana) + baris('Volume', r.volume) + baris('Spesifikasi', r.spesifikasi)
    + baris('Metode', r.metode) + baris('Usaha kecil', r.usaha_kecil) + baris('Masa pakai', r.masa_pakai) + baris('Lokasi', r.lokasi) + baris('Data per', r.ditemukan) + '</dl>'
    + '<label>Status follow-up</label><select data-st>' + STATUS.map(function (s) { return '<option value="' + s + '"' + (s === (r.status_follow_up || '') ? ' selected' : '') + '>' + (s || 'Belum') + '</option>' }).join('') + '</select>'
    + '<div class="sr-btn"><button type="button" data-c="0">Salin chat A (KAK)</button><button type="button" data-c="1">Salin chat B (EV)</button><button type="button" data-c="2">Salin chat C (unit)</button>'
    + '<a href="' + LINK + encodeURIComponent(r.id_rup) + '" target="_blank" rel="noopener">Buka SiRUP</a></div></details></div>';
}
function gambar() {
  var j = $('srJenis').value, b = $('srBulan').value, k = $('srKab').value, q = $('srCari').value.trim().toLowerCase();
  var f = data.filter(function (r) {
    return (!j || (j === 'p' ? r.pantau_detail : r.jenis === j)) && (!b || r.jadwal_pemilihan === b) && (!k || r.kab_kota === k)
      && (!q || (r.instansi + ' ' + r.id_rup + ' ' + (r.nama_paket || '')).toLowerCase().indexOf(q) > -1);
  });
  var tot = f.reduce(function (a, r) { return a + (Number(r.pagu_juta) || 0) }, 0);
  $('srInfo').textContent = f.length + ' paket, total pagu ' + rp(Math.round(tot));
  $('srList').innerHTML = f.length ? f.slice(0, batas).map(kartu).join('') : '<div class="empty">Tidak ada paket yang cocok.</div>';
  $('srLagi').style.display = f.length > batas ? '' : 'none';
}
function opsi(el, semua, arr) { var v = el.value; el.innerHTML = '<option value="">' + semua + '</option>' + arr.map(function (x) { return '<option>' + esc(x) + '</option>' }).join(''); el.value = v }
function unik(k) { return data.map(function (r) { return r[k] }).filter(function (v, i, a) { return v && a.indexOf(v) === i }) }
function muat() {
  $('srInfo').textContent = 'Memuat data...';
  kirim({ action: 'sirup' }).then(function (j) {
    data = j.data || [];
    opsi($('srBulan'), 'Semua bulan', unik('jadwal_pemilihan').sort(function (a, b) { return urut(a) - urut(b) }));
    opsi($('srKab'), 'Semua daerah', unik('kab_kota').sort());
    gambar();
  }).catch(function (e) { $('srInfo').textContent = 'Gagal memuat: ' + e.message + '. Tekan tombol menu lagi.' });
}
['srJenis', 'srBulan', 'srKab', 'srCari'].forEach(function (i) { $(i).oninput = function () { batas = 20; gambar() } });
$('srLagi').onclick = function () { batas += 20; gambar() };
$('srList').addEventListener('click', function (e) {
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
