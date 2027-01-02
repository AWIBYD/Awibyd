/* Frame Hand Over: pilih foto, pilih unit, unduh. Semua diproses di HP, foto tidak dikirim ke server. */
(function () {
var app = document.querySelector('#app main'), dash = document.getElementById('v-dash');
if (!app || !dash) return;
var UNIT = ['BYD ATTO 1', 'BYD ATTO 2', 'BYD ATTO 3', 'BYD DOLPHIN', 'BYD M6 EV', 'BYD M6 DM', 'BYD SEAL', 'BYD SEALION 7', 'BYD TITAN 7 DM', 'DANZA D9', 'DANZA Z9 GT'];
var B = { x: 44, y: 472, w: 992, h: 874 };
var sec = document.createElement('section'); sec.className = 'view'; sec.id = 'v-frame';
sec.innerHTML = '<div class="card"><h2>Frame Hand Over</h2><p class="hint">Pilih foto dan unit, lalu unduh. Foto tetap di HP ini.</p>'
  + '<label for="fhFoto">Foto serah terima</label><input type="file" id="fhFoto" accept="image/*">'
  + '<label for="fhDesain">Desain frame</label><select id="fhDesain"><option value="penuh">Foto Penuh (saran saya)</option><option value="putih">Putih Elegan</option><option value="navy">Navy Energi</option><option value="klasik">Hijau Klasik (yang tadi)</option></select>'
  + '<div id="fhOrangBox"><label for="fhOrang">Nama customer (boleh kosong)</label><input id="fhOrang" maxlength="40" placeholder="Contoh: Dr. Harsinen Sanusi"></div>'
  + '<label for="fhUnit">Unit</label><select id="fhUnit"><option value="">Pilih unit</option>' + UNIT.map(function (u) { return '<option>' + u + '</option>' }).join('') + '<option value="lain">Ketik sendiri</option></select>'
  + '<div id="fhLainBox" style="display:none"><label for="fhLain">Nama unit</label><input id="fhLain" maxlength="30"></div>'
  + '<label for="fhZoom">Perbesar foto (geser foto di gambar untuk mengatur posisi)</label><input type="range" id="fhZoom" min="1" max="2.5" step="0.01" value="1">'
  + '<canvas id="fhC" width="1080" height="1350" style="width:100%;display:block;margin-top:12px;border-radius:10px;touch-action:none"></canvas>'
  + '<button class="cta" id="fhUnduh">Unduh gambar</button><button class="cta alt" id="fhBagi">Bagikan ke WA / IG</button><div class="out" id="fhOut" role="status"></div></div>';
app.appendChild(sec);
var $ = function (i) { return document.getElementById(i) };
var c = $('fhC'), g = c.getContext('2d'), frame = new Image(), photo = null, ox = 0, oy = 0, siap = false;

function nama() { var v = $('fhUnit').value; return (v === 'lain' ? $('fhLain').value : v).trim().toUpperCase() }
var logo = new Image();
var DESAIN = {
  penuh: { h: 1350, B: { x: 0, y: 0, w: 1080, h: 1350 } },
  putih: { h: 1350, B: { x: 56, y: 210, w: 968, h: 800 } },
  navy: { h: 1350, B: { x: 40, y: 290, w: 1000, h: 760 } },
  klasik: { h: 1620, B: B }
};
function desain() { return $('fhDesain').value }
function fotoDi(K, radius) {
  g.save(); g.beginPath(); g.roundRect(K.x, K.y, K.w, K.h, radius); g.clip();
  if (photo) {
    var s = Math.max(K.w / photo.width, K.h / photo.height) * +$('fhZoom').value, w = photo.width * s, h = photo.height * s, mx = (w - K.w) / 2, my = (h - K.h) / 2;
    ox = Math.max(-mx, Math.min(mx, ox)); oy = Math.max(-my, Math.min(my, oy));
    g.drawImage(photo, K.x - mx + ox, K.y - my + oy, w, h);
  } else { g.fillStyle = '#9aa5ad'; g.fillRect(K.x, K.y, K.w, K.h); g.fillStyle = '#fff'; g.font = '60px FrameHO, sans-serif'; g.fillText('FOTO DI SINI', K.x + K.w / 2, K.y + K.h / 2) }
  g.restore();
}
function teks(t, x, y, ukuran, huruf, warna, lebar, jarak) {
  var f = ukuran; g.fillStyle = warna; g.letterSpacing = (jarak || 0) + 'px';
  do { g.font = f + 'px ' + huruf + ', sans-serif'; f -= 2 } while (g.measureText(t).width > lebar && f > 18);
  g.fillText(t, x, y); g.letterSpacing = '0px';
}
function lambang(y, lebar, warna) {
  var t = document.createElement('canvas'); t.width = logo.width; t.height = logo.height;
  var q = t.getContext('2d'); q.drawImage(logo, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = warna; q.fillRect(0, 0, t.width, t.height);
  g.drawImage(t, 540 - lebar / 2, y, lebar, lebar * logo.height / logo.width);
}
function pil(x, y, w, h, warna) { g.fillStyle = warna; g.beginPath(); g.roundRect(x, y, w, h, h / 2); g.fill() }
function gradasi(y0, y1, a0, a1) { var gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, a0); gr.addColorStop(1, a1); g.fillStyle = gr; g.fillRect(0, Math.min(y0, y1), 1080, Math.abs(y1 - y0)) }
var KONTAK = 'AWI  •  082259452349', SITUS = 'www.byd-makassar.id';
function gambarBaru(d, K) {
  var unit = nama() || 'NAMA UNIT', orang = $('fhOrang').value.trim();
  if (d === 'penuh') {
    fotoDi(K, 0);
    gradasi(0, 300, 'rgba(4,14,26,.75)', 'rgba(4,14,26,0)');
    gradasi(820, 1350, 'rgba(4,14,26,0)', 'rgba(4,14,26,.96)');
    lambang(48, 470, '#fff');
    teks(unit, 540, orang ? 1122 : 1166, 104, 'FrameHO', '#fff', 980, 2);
    if (orang) teks(orang, 540, 1194, 40, 'RLTipis', '#fff', 960);
    pil(230, 1236, 620, 66, '#fff'); teks(KONTAK, 540, 1271, 34, 'FrameHO', '#0e2038', 560);
    teks(SITUS, 540, 1325, 26, 'FrameHO', 'rgba(255,255,255,.8)', 900, 2);
  } else if (d === 'putih') {
    g.fillStyle = '#f7f4ee'; g.fillRect(0, 0, 1080, 1350);
    lambang(46, 500, '#0e2038');
    g.fillStyle = '#b8934a'; g.fillRect(470, 184, 140, 4);
    g.save(); g.shadowColor = 'rgba(14,32,56,.28)'; g.shadowBlur = 36; g.shadowOffsetY = 14; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(K.x - 10, K.y - 10, K.w + 20, K.h + 20, 26); g.fill(); g.restore();
    fotoDi(K, 18);
    teks('Welcome to the EV Family', 540, 1076, 54, 'RLSerif', '#b8934a', 940);
    teks(unit, 540, 1154, 80, 'FrameHO', '#0e2038', 940, 6);
    if (orang) teks(orang, 540, 1220, 38, 'RLTipis', '#3f4e62', 900);
    g.fillStyle = '#0e2038'; g.fillRect(0, 1260, 1080, 90);
    teks(KONTAK + '   |   ' + SITUS, 540, 1306, 30, 'FrameHO', '#fff', 1000);
  } else {
    gradasi(0, 1350, '#123a6b', '#050d1c');
    g.save(); g.globalAlpha = .16; g.fillStyle = '#2fe0e6';
    [[760, 60], [880, 26]].forEach(function (a) { g.beginPath(); g.moveTo(a[0], 0); g.lineTo(a[0] + a[1], 0); g.lineTo(a[0] + a[1] - 620, 1350); g.lineTo(a[0] - 620, 1350); g.fill() });
    g.restore();
    lambang(40, 420, '#fff');
    teks('NEW OWNER', 540, 214, 118, 'FrameHO', '#fff', 980, 4);
    g.fillStyle = '#2fe0e6'; g.beginPath(); g.roundRect(K.x - 6, K.y - 6, K.w + 12, K.h + 12, 34); g.fill();
    fotoDi(K, 28);
    pil(140, 1010, 800, 104, '#2fe0e6'); teks(unit, 540, 1065, 60, 'FrameHO', '#06182e', 720, 4);
    teks(orang ? 'Selamat, ' + orang : 'Satu keluarga lagi beralih ke listrik', 540, 1170, 46, 'RLSerif', '#fff', 960);
    teks(KONTAK, 540, 1250, 40, 'FrameHO', '#fff', 900);
    teks(SITUS, 540, 1305, 28, 'RLTipis', '#9fc3e8', 900);
  }
}
function gambar() {
  if (!siap) return;
  var d = desain(), K = DESAIN[d].B;
  if (c.height !== DESAIN[d].h) c.height = DESAIN[d].h;
  if (d !== 'klasik') { g.textAlign = 'center'; g.textBaseline = 'middle'; return gambarBaru(d, K) }
  g.fillStyle = '#bec4c2'; g.fillRect(0, 0, 1080, 1620);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (photo) {
    var s = Math.max(B.w / photo.width, B.h / photo.height) * +$('fhZoom').value, w = photo.width * s, h = photo.height * s, mx = (w - B.w) / 2, my = (h - B.h) / 2;
    ox = Math.max(-mx, Math.min(mx, ox)); oy = Math.max(-my, Math.min(my, oy));
    g.save(); g.beginPath(); g.rect(B.x, B.y, B.w, B.h); g.clip(); g.drawImage(photo, B.x - mx + ox, B.y - my + oy, w, h); g.restore();
  } else { g.fillStyle = '#6e7874'; g.font = '60px FrameHO, sans-serif'; g.fillText('FOTO DI SINI', 540, 900) }
  g.drawImage(frame, 0, 0);
  var t = nama();
  if (t) {
    var f = 58; g.fillStyle = '#fff'; g.letterSpacing = '8px';
    do { g.font = f + 'px FrameHO, sans-serif'; f -= 2 } while (g.measureText(t).width > 730 && f > 20);
    g.fillText(t, 544, 1433); g.letterSpacing = '0px';
  }
}
var dimuat = false;
function muat() {
  if (dimuat) return; dimuat = true;
  var font = new FontFace('FrameHO', 'url(frame-font.ttf)');
  var huruf = Promise.all([font, new FontFace('RLSerif', 'url(reels-serif.ttf)'), new FontFace('RLTipis', 'url(reels-tipis.otf)')].map(function (x) {
    return x.load().then(function (f) { document.fonts.add(f) }).catch(function () {});
  }));
  var adaLogo = new Promise(function (ok) { logo.onload = logo.onerror = ok; logo.src = 'frame-logo.png' });
  frame.onload = function () { Promise.all([huruf, adaLogo]).then(function () { siap = true; gambar() }) };
  frame.onerror = function () { dimuat = false; pesan('Frame gagal dimuat. Cek sinyal lalu buka lagi menu ini.', 1) };
  frame.src = 'frame-handover.png';
}
function pesan(m, err) { var o = $('fhOut'); o.textContent = m; o.className = 'out on' + (err ? ' err' : '') }

$('fhFoto').onchange = function () {
  var file = this.files && this.files[0]; if (!file) return;
  var im = new Image(), url = URL.createObjectURL(file);
  im.onload = function () { photo = im; ox = oy = 0; $('fhZoom').value = 1; gambar(); URL.revokeObjectURL(url) };
  im.onerror = function () { pesan('Foto tidak bisa dibuka. Coba pakai JPG.', 1) };
  im.src = url;
};
$('fhUnit').onchange = function () { $('fhLainBox').style.display = this.value === 'lain' ? 'block' : 'none'; gambar() };
$('fhLain').oninput = gambar; $('fhOrang').oninput = gambar;
$('fhDesain').onchange = function () { ox = oy = 0; $('fhOrangBox').style.display = this.value === 'klasik' ? 'none' : 'block'; gambar() }; $('fhZoom').oninput = gambar;
var last = null;
c.onpointerdown = function (e) { last = e; c.setPointerCapture(e.pointerId) };
c.onpointermove = function (e) { if (!last) return; var k = 1080 / c.clientWidth; ox += (e.clientX - last.clientX) * k; oy += (e.clientY - last.clientY) * k; last = e; gambar() };
c.onpointerup = c.onpointercancel = function () { last = null };

function hasil(cb) {
  if (!siap) return pesan('Frame belum selesai dimuat, tunggu sebentar.', 1);
  if (!photo) return pesan('Pilih foto dulu.', 1);
  if (!nama()) return pesan('Pilih unit dulu.', 1);
  c.toBlob(function (b) { cb(b, 'HandOver ' + nama().replace(/[^A-Z0-9 ._-]/g, ' ') + '.jpg') }, 'image/jpeg', 0.93);
}
$('fhUnduh').onclick = function () {
  hasil(function (b, n) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = n; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href) }, 30000);
    pesan('Diunduh: ' + n + '. Cek folder Download di HP.');
  });
};
/* Berbagi harus dipanggil langsung dari ketukan, jadi file disiapkan tanpa toBlob. */
$('fhBagi').onclick = function () {
  if (!siap || !photo || !nama()) return hasil(function () {});
  var bin = atob(c.toDataURL('image/jpeg', 0.93).split(',')[1]), u = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  var file = new File([u], 'HandOver.jpg', { type: 'image/jpeg' });
  if (!navigator.canShare || !navigator.canShare({ files: [file] })) return pesan('HP ini belum bisa berbagi langsung. Pakai tombol Unduh.', 1);
  navigator.share({ files: [file] }).catch(function () {});
};

function buka() {
  document.querySelectorAll('#app .view').forEach(function (s) { s.classList.toggle('on', s.id === 'v-frame') });
  document.querySelectorAll('#nav button').forEach(function (b) { b.classList.remove('on'); b.removeAttribute('aria-current') });
  $('hdrTitle').textContent = 'Frame Hand Over'; $('hdrSub').textContent = 'BYD Haka Karebosi'; $('btnRefresh').style.visibility = 'hidden';
  muat(); window.scrollTo(0, 0);
}
/* Pintu masuk ada di menu "Lainnya". Menu itu digambar ulang dari server, jadi dipantau. */
var balik = document.createElement('button'); balik.type = 'button'; balik.className = 'cta alt'; balik.textContent = '‹ Semua menu';
balik.style.cssText = 'margin:0 0 12px';
balik.onclick = function () { var n = document.querySelector('#nav button[data-v="more"]'); if (n) n.click() };
var layar = document.getElementById('v-frame'); layar.insertBefore(balik, layar.firstChild);
function pasang() {
  var grid = document.querySelector('#v-more .mgrid');
  if (!grid || document.getElementById('fhTile')) return;
  var t = document.createElement('button'); t.type = 'button'; t.className = 'mt'; t.id = 'fhTile';
  t.innerHTML = '<i aria-hidden="true">🖼️</i><b>Buat Frame Hand Over</b><span>Foto serah terima berbingkai</span>';
  t.onclick = buka;
  grid.insertBefore(t, grid.firstChild);
}
new MutationObserver(pasang).observe(document.getElementById('app'), { childList: true, subtree: true });
pasang();
})();
