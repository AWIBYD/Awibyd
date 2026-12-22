/* Hasil kunjungan, laporan sampai SPK, dan penawaran 1 halaman. Data pelanggan tidak disimpan di halaman ini. */
(function () {
var API = 'https://n8n.srv1955808.hstgr.cloud/webhook/awi-app-api2';
/* Harga OTR Makassar + asumsi konsumsi (kWh/100 km). Semua bisa diubah di formulir. */
var MODEL = [['Atto 1 Standard', 213, 13], ['Atto 1 Dynamic', 224, 13], ['Atto 1 Premium', 260, 14], ['M6 EV Standard', 414, 18], ['M6 EV Superior', 454, 18], ['M6 EV Captain Seat', 464, 18], ['Atto 3 Advanced Plus', 435, 16]];
var HASIL = [['panas', '🔥 Panas'], ['nanti', '🕒 Nanti'], ['tidak', '❌ Tidak']];
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
function ambil() { try { return JSON.parse(localStorage.getItem('awi_kh')) || {} } catch (e) { return {} } }
function simpan(v) { try { localStorage.setItem('awi_kh', JSON.stringify(v)) } catch (e) {} }
function kirim(body) {
  try { body.token = localStorage.getItem('awi_t') } catch (e) {}
  return fetch(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    .then(function (r) { return r.json() }).then(function (j) { if (j.error) throw new Error(j.message || 'gagal'); return j });
}

var css = document.createElement('style');
css.textContent = '.raksi{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.raksi button{min-height:40px;padding:0 12px;border-radius:var(--r-s);border:1px solid var(--line2);background:var(--card);color:var(--ink);font:700 13px "Plus Jakarta Sans",sans-serif}.raksi button[aria-pressed="true"]{background:var(--acc);color:var(--acc-ink);border-color:var(--acc)}.raksi p{width:100%;margin:2px 0 0;font-size:13px;color:var(--mut)}'
  + '.lyr{position:fixed;inset:0;z-index:999;background:var(--bg,#fff);color:var(--ink);overflow:auto;padding:14px 16px 60px}.lyr h2{margin:6px 0 10px;font-size:19px}.lyr h3{margin:18px 0 8px;font-size:15px}.lyr label{display:block;font-size:12.5px;color:var(--mut);margin-top:8px}.lyr input,.lyr select{width:100%;min-height:44px;font-size:15px;padding:9px;box-sizing:border-box}.lyr .dua{display:grid;grid-template-columns:1fr 1fr;gap:8px}.lyr table{width:100%;border-collapse:collapse;font-size:13.5px}.lyr td,.lyr th{border-bottom:1px solid var(--line);padding:7px 4px;text-align:left}.lyr td+td,.lyr th+th{text-align:right}'
  + '.kertas{background:#fff;color:#111;border:1px solid #ddd;border-radius:10px;padding:18px;margin-top:14px;font-size:13.5px;line-height:1.5}.kertas h1{font-size:18px;margin:0 0 4px}.kertas td,.kertas th{border-bottom:1px solid #ddd}.kertas small{color:#555;display:block;margin-top:10px}'
  + '@media print{body>*:not(.lyr){display:none!important}.lyr{position:static;padding:0;overflow:visible;background:#fff}.lyr .layar{display:none!important}.kertas{border:0;padding:0;margin:0}}';
document.head.appendChild(css);

function lapis(isi) {
  tutup();
  var el = document.createElement('div'); el.className = 'lyr';
  el.innerHTML = '<button type="button" class="cta alt layar" style="margin:0 0 10px" data-tutup>← Kembali</button>' + isi;
  document.body.appendChild(el);
  return el;
}
function tutup() { var e = document.querySelector('.lyr'); if (e) e.remove() }

/* ---- Tombol hasil di kartu tujuan ---- */
function tombol(box) {
  var st = ambil()[box.dataset.pid] || {};
  box.innerHTML = HASIL.map(function (h) { return '<button type="button" data-aksi="h" data-v="' + h[0] + '" aria-pressed="' + (st.h === h[0]) + '">' + h[1] + '</button>' }).join('')
    + '<button type="button" data-aksi="td" aria-pressed="' + !!st.td + '">Test drive ✓</button><button type="button" data-aksi="spk" aria-pressed="' + !!st.spk + '">SPK ✓</button>'
    + '<button type="button" data-aksi="tawar">📄 Penawaran</button><p role="status"></p>';
}
function isiKartu(box, p) {
  var k = box.closest('.rst'), i = k && k.querySelector('[data-t="' + p + box.dataset.pid + '"]');
  return i ? i.value.trim() : box.dataset[p] || '';
}
function klikAksi(b) {
  var box = b.closest('.raksi'), pid = box.dataset.pid, a = b.dataset.aksi;
  if (a === 'tawar') return tawar({ nama: box.dataset.nama, pic: isiKartu(box, 'n'), unit: isiKartu(box, 'u') });
  var S = ambil(), st = S[pid] || {}, baru = {};
  Object.keys(st).forEach(function (x) { baru[x] = st[x] });
  if (a === 'h') baru.h = st.h === b.dataset.v ? '' : b.dataset.v; else baru[a] = !st[a];
  var kartu = box.closest('.rst'), cek = kartu && kartu.querySelector('[data-k="s' + pid + '"]');
  var body = { action: 'kunjungan', pid: pid, nama: box.dataset.nama, jenis: box.dataset.jenis, alamat: box.dataset.alamat, dikunjungi: true };
  if (cek) { body.pic_nama = isiKartu(box, 'n'); body.pic_wa = isiKartu(box, 'h'); body.jabatan = isiKartu(box, 'j'); body.unit = isiKartu(box, 'u') }
  if (a === 'h') body.hasil = baru.h; else body[a] = baru[a];
  var ps = box.querySelector('p'); ps.textContent = 'Menyimpan…';
  kirim(body).then(function () {
    S = ambil(); S[pid] = baru; simpan(S);
    if (cek && !cek.checked) { cek.checked = true; cek.dispatchEvent(new Event('change', { bubbles: true })) }
    tombol(box);
    var pesan = a === 'h' ? { panas: 'Besok dikirimi ajakan test drive dan penawaran.', nanti: 'Di-follow-up 2 minggu lagi.', tidak: 'Hanya ucapan terima kasih, follow-up berhenti.', '': 'Kembali ke follow-up biasa.' }[baru.h] : baru[a] ? 'Tercatat. Follow-up otomatis dihentikan, lanjutkan sendiri.' : 'Tanda dibatalkan.';
    box.querySelector('p').textContent = 'Tersimpan ✓ ' + pesan;
  }).catch(function () { ps.textContent = 'Belum tersimpan. Cek internet, lalu tekan lagi.' });
}
function aksiHtml(d) {
  return '<div class="raksi" data-pid="' + esc(d.pid) + '" data-nama="' + esc(d.nama) + '" data-jenis="' + esc(d.jenis) + '" data-n="' + esc(d.pic) + '" data-u="' + esc(d.unit) + '"></div>';
}
function lukis() { document.querySelectorAll('.raksi:empty').forEach(tombol) }
new MutationObserver(lukis).observe(document.body, { childList: true, subtree: true });

/* ---- Laporan: kunjungan sampai SPK ---- */
function laporan() {
  var el = lapis('<h2>Laporan kunjungan</h2><div id="lapIsi"><p class="hint">Memuat…</p></div>');
  var isi = el.querySelector('#lapIsi');
  kirim({ action: 'kunjungan_stat' }).then(function (j) {
    var r = (j.data && j.data.r) || {}, t = r.total || {}, D = r.daftar || [], S = ambil();
    D.forEach(function (d) { S[d.pid] = { h: d.h || '', td: d.td, spk: d.spk } }); simpan(S);
    var pct = function (a) { return t.kunjungan ? Math.round(a / t.kunjungan * 100) + '%' : '-' };
    isi.innerHTML = '<table><tr><th>Tahap</th><th>Jumlah</th><th>Dari kunjungan</th></tr>'
      + [['Kunjungan', t.kunjungan], ['Dapat nomor PIC', t.pic], ['WA terkirim', t.terkirim], ['Dibalas', t.balas], ['Panas', t.panas], ['Test drive', t.td], ['SPK', t.spk]].map(function (x) { return '<tr><td>' + x[0] + '</td><td>' + (x[1] || 0) + '</td><td>' + pct(x[1] || 0) + '</td></tr>' }).join('') + '</table>'
      + '<h3>A/B/C: mana yang dibalas</h3><table><tr><th>Versi</th><th>Terkirim</th><th>Dibalas</th></tr>' + ((r.versi || []).map(function (v) { return '<tr><td>' + esc(v.g) + '</td><td>' + v.kirim + '</td><td>' + v.balas + '</td></tr>' }).join('') || '<tr><td>Belum ada</td></tr>') + '</table><p class="hint">Baru layak dibandingkan kalau tiap versi sudah terkirim sekitar 30.</p>'
      + '<h3>Jenis target paling berminat</h3><table><tr><th>Jenis</th><th>Kunjungan</th><th>Minat</th><th>SPK</th></tr>' + ((r.jenis || []).map(function (v) { return '<tr><td>' + esc(v.k) + '</td><td>' + v.n + '</td><td>' + v.minat + '</td><td>' + v.spk + '</td></tr>' }).join('') || '<tr><td>Belum ada</td></tr>') + '</table>'
      + '<h3>Yang sudah dikunjungi</h3>' + (D.map(function (d) {
        var wa = String(d.wa || '').replace(/\D/g, '').replace(/^0/, '62');
        return '<div class="rst"><b>' + (d.balas ? '💬 ' : '') + esc(d.nama) + '</b><p style="margin-left:0">' + esc([d.tgl, d.pic, d.balas ? 'sudah membalas' : ''].filter(Boolean).join(' · ')) + '</p>' + (wa ? '<div class="rbtn"><a class="rb a" target="_blank" rel="noopener" href="https://wa.me/' + wa + '">WA</a></div>' : '') + aksiHtml(d) + '</div>';
      }).join('') || '<p class="hint">Belum ada kunjungan tercatat.</p>');
  }).catch(function () { isi.innerHTML = '<p class="hint">Gagal memuat. Masuk ulang dengan PIN atau cek internet.</p>' });
}

/* ---- Penawaran 1 halaman ---- */
function rp(n) { return 'Rp ' + Math.round(n).toLocaleString('id-ID') }
function tawar(d) {
  var inp = function (id, lbl, val, mode) { return '<label>' + lbl + '<input id="t_' + id + '" value="' + esc(val) + '"' + (mode === 'teks' ? '' : ' inputmode="decimal"') + '></label>' };
  var el = lapis('<div class="layar"><h2>Penawaran 1 halaman</h2>' + inp('nama', 'Perusahaan', d.nama || '', 'teks') + inp('pic', 'Untuk (nama PIC)', d.pic || '', 'teks')
    + '<label>Model<select id="t_model">' + MODEL.map(function (m, i) { return '<option value="' + i + '">' + m[0] + '</option>' }).join('') + '</select></label>'
    + '<div class="dua">' + inp('harga', 'Harga OTR per unit (juta)', MODEL[0][1]) + inp('unit', 'Jumlah unit', d.unit || 1) + inp('km', 'Km per hari per unit', 50) + inp('hari', 'Hari pakai per bulan', 26)
    + inp('kml', 'Mobil bensin: km per liter', 12) + inp('bbm', 'Harga Pertamax per liter', 16300) + inp('kwh', 'EV: kWh per 100 km', MODEL[0][2]) + inp('tarif', 'Tarif listrik per kWh', 1444.7)
    + inp('dp', 'DP % (opsional)', '') + inp('tenor', 'Tenor bulan (opsional)', '') + inp('bunga', 'Bunga flat % per tahun (dari leasing)', '') + '</div>'
    + '<button type="button" class="cta" id="t_cetak">Simpan PDF / Cetak</button><button type="button" class="cta alt" id="t_salin">Salin ringkasan WA</button></div><div class="kertas" id="t_kertas"></div>');
  var v = function (id) { return el.querySelector('#t_' + id).value.trim() };
  var n = function (id) { return parseFloat(v(id).replace(',', '.')) || 0 };
  var ringkas = '';
  function hitung() {
    var m = MODEL[+v('model')], unit = Math.max(1, Math.round(n('unit'))), harga = n('harga') * 1e6, jarak = n('km') * n('hari');
    var bensin = n('kml') ? jarak / n('kml') * n('bbm') : 0, listrik = jarak * n('kwh') / 100 * n('tarif'), hemat = bensin - listrik;
    var cicil = '';
    if (n('dp') && n('tenor') && v('bunga') !== '') {
      var pokok = harga * (1 - n('dp') / 100), per = pokok * (1 + n('bunga') / 100 * n('tenor') / 12) / n('tenor');
      cicil = '<tr><th colspan="2">Simulasi bayar per unit</th></tr><tr><td>DP ' + n('dp') + '%</td><td>' + rp(harga * n('dp') / 100) + '</td></tr><tr><td>Angsuran ' + n('tenor') + ' bulan (bunga flat ' + n('bunga') + '%/th)</td><td>' + rp(per) + '</td></tr>';
    }
    var tgl = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    el.querySelector('#t_kertas').innerHTML = '<h1>Penawaran kendaraan listrik BYD</h1><div>' + tgl + '<br>Kepada: <b>' + esc(v('nama')) + '</b>' + (v('pic') ? ' (u.p. ' + esc(v('pic')) + ')' : '') + '</div>'
      + '<table style="margin-top:12px"><tr><td>Unit</td><td>BYD ' + esc(m[0]) + ' × ' + unit + '</td></tr><tr><td>Harga OTR Makassar per unit</td><td>' + rp(harga) + '</td></tr><tr><td>Total</td><td><b>' + rp(harga * unit) + '</b></td></tr>'
      + '<tr><th colspan="2">Biaya energi per bulan (' + unit + ' unit, ' + n('km') + ' km/hari, ' + n('hari') + ' hari)</th></tr><tr><td>Mobil bensin</td><td>' + rp(bensin * unit) + '</td></tr><tr><td>BYD listrik</td><td>' + rp(listrik * unit) + '</td></tr><tr><td><b>Selisih per bulan</b></td><td><b>' + rp(hemat * unit) + '</b></td></tr><tr><td><b>Selisih per tahun</b></td><td><b>' + rp(hemat * unit * 12) + '</b></td></tr>' + cicil + '</table>'
      + '<small>Perkiraan dengan asumsi: bensin ' + n('kml') + ' km/liter, ' + rp(n('bbm')) + '/liter; listrik ' + n('kwh') + ' kWh/100 km, Rp ' + n('tarif').toLocaleString('id-ID') + '/kWh. Hasil nyata tergantung pemakaian; pengisian di SPKLU umum bertarif lain. Harga dan ketersediaan unit mengikuti pricelist saat pemesanan.' + (cicil ? ' Angsuran adalah simulasi, keputusan dan angka final dari leasing.' : '') + '</small>'
      + '<p><b>AWI, BYD Haka Karebosi</b><br>Jl. Ahmad Yani No. 15, Makassar<br>WA 082259452349 · www.byd-makassar.id</p>';
    ringkas = (v('pic') ? v('pic') + ', ' : '') + 'ini ringkasan untuk ' + v('nama') + ':\n• BYD ' + m[0] + ' × ' + unit + ': ' + rp(harga * unit) + ' (OTR Makassar)\n• Perkiraan selisih biaya energi: ' + rp(hemat * unit) + ' per bulan (' + n('km') + ' km/hari)\nPerhitungan lengkapnya saya kirim dalam 1 halaman. Kapan enaknya test drive?\nAWI, BYD Haka Karebosi 082259452349';
  }
  el.querySelector('#t_model').onchange = function () { var m = MODEL[+v('model')]; el.querySelector('#t_harga').value = m[1]; el.querySelector('#t_kwh').value = m[2]; hitung() };
  el.addEventListener('input', hitung);
  el.querySelector('#t_cetak').onclick = function () { window.print() };
  el.querySelector('#t_salin').onclick = function () { var b = this; navigator.clipboard.writeText(ringkas).then(function () { b.textContent = 'Tersalin ✓' }, function () { b.textContent = 'Gagal menyalin' }) };
  hitung();
}

/* ---- Klik notifikasi: tampilkan isinya (#k=<tempat> balasan kunjungan, #n=<id> notifikasi lain) ---- */
var tujuan = '';
function bukaIsi() {
  var m = /^#(k|n)=([\w-]+)$/.exec(tujuan); if (!m) return;
  var el = lapis('<h2>Notifikasi</h2><div id="ntIsi"><p class="hint">Memuat…</p></div>'), isi = el.querySelector('#ntIsi');
  var notif = kirim({ action: 'notif' }).then(function (j) { return j.data || [] });
  var stat = m[1] === 'k' ? kirim({ action: 'kunjungan_stat' }).then(function (j) { return (j.data && j.data.r && j.data.r.daftar) || [] }) : Promise.resolve([]);
  Promise.all([notif, stat]).then(function (x) {
    var d = x[1].filter(function (v) { return v.pid === m[2] })[0];
    var n = x[0].filter(function (v) { return m[1] === 'k' ? String(v.url || '').slice(-m[2].length - 3) === '#k=' + m[2] : String(v.id) === m[2] })[0] || (m[2] === 'terbaru' ? x[0][0] : null);
    var html = n ? '<div class="card"><h2>' + esc(n.judul) + '</h2><p style="white-space:pre-wrap">' + esc(n.isi) + '</p></div>' : '';
    if (d) {
      var S = ambil(); S[d.pid] = { h: d.h || '', td: d.td, spk: d.spk }; simpan(S);
      var wa = String(d.wa || '').replace(/\D/g, '').replace(/^0/, '62');
      html += '<div class="rst"><b>' + esc(d.nama) + '</b><p style="margin-left:0">' + esc([d.pic, d.jenis, d.tgl ? 'dikunjungi ' + d.tgl : ''].filter(Boolean).join(' · ')) + '</p>' + (wa ? '<a class="cta" style="display:block;text-align:center;text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/' + wa + '">Balas di WhatsApp</a>' : '') + aksiHtml(d) + '</div>';
    }
    isi.innerHTML = html || '<p class="hint">Isi notifikasi ini sudah tidak ada.</p>';
  }).catch(function () {
    isi.innerHTML = '<p class="hint">Belum bisa memuat. Masuk dengan PIN (tekan Kembali), lalu coba lagi.</p><button type="button" class="cta" data-ulang>Coba lagi</button>';
    var lagi = document.createElement('button'); lagi.type = 'button'; lagi.className = 'rbar'; lagi.textContent = 'Buka notifikasi tadi';
    lagi.onclick = function () { lagi.remove(); bukaIsi() };
    if (dash && !dash.querySelector('[data-nt]')) { lagi.setAttribute('data-nt', ''); dash.insertBefore(lagi, dash.firstChild) }
    isi.querySelector('[data-ulang]').onclick = bukaIsi;
  });
}
function cekHash() {
  if (!/^#(k|n)=/.test(location.hash)) return;
  tujuan = location.hash;
  history.replaceState(null, '', location.pathname + location.search);
  bukaIsi();
}
window.addEventListener('hashchange', cekHash);
if (navigator.serviceWorker) {
  navigator.serviceWorker.addEventListener('message', function (e) { if (e.data && e.data.buka) { tujuan = e.data.buka; bukaIsi() } });
  if (navigator.serviceWorker.startMessages) navigator.serviceWorker.startMessages();
}
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-tutup],[data-aksi],[data-laporan],#nav button');
  if (!b) return;
  if (b.dataset.aksi) klikAksi(b); else if (b.hasAttribute('data-laporan')) laporan(); else tutup();
});
var dash = document.getElementById('v-dash');
if (dash) {
  var w = document.createElement('div');
  w.innerHTML = '<button type="button" class="cta alt" style="margin:0 0 12px" data-laporan>📊 Laporan kunjungan sampai SPK</button>';
  dash.insertBefore(w, dash.firstChild ? dash.firstChild.nextSibling : null);
}
lukis();
cekHash();
})();
