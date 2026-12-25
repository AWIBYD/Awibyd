/* Frame Hand Over: pilih foto, pilih unit, unduh. Semua diproses di HP, foto tidak dikirim ke server. */
(function () {
var app = document.querySelector('#app main'), dash = document.getElementById('v-dash');
if (!app || !dash) return;
var UNIT = ['BYD ATTO 1', 'BYD ATTO 2', 'BYD ATTO 3', 'BYD DOLPHIN', 'BYD M6 EV', 'BYD M6 DM', 'BYD SEAL', 'BYD SEALION 7', 'BYD TITAN 7 DM', 'DANZA D9', 'DANZA Z9 GT'];
var B = { x: 44, y: 472, w: 992, h: 874 };
var sec = document.createElement('section'); sec.className = 'view'; sec.id = 'v-frame';
sec.innerHTML = '<div class="card"><h2>Frame Hand Over</h2><p class="hint">Pilih foto dan unit, lalu unduh. Foto tetap di HP ini.</p>'
  + '<label for="fhFoto">Foto serah terima</label><input type="file" id="fhFoto" accept="image/*">'
  + '<label for="fhUnit">Unit</label><select id="fhUnit"><option value="">Pilih unit</option>' + UNIT.map(function (u) { return '<option>' + u + '</option>' }).join('') + '<option value="lain">Ketik sendiri</option></select>'
  + '<div id="fhLainBox" style="display:none"><label for="fhLain">Nama unit</label><input id="fhLain" maxlength="30"></div>'
  + '<label for="fhZoom">Perbesar foto (geser foto di gambar untuk mengatur posisi)</label><input type="range" id="fhZoom" min="1" max="2.5" step="0.01" value="1">'
  + '<canvas id="fhC" width="1080" height="1620" style="width:100%;display:block;margin-top:12px;border-radius:10px;touch-action:none"></canvas>'
  + '<button class="cta" id="fhUnduh">Unduh gambar</button><button class="cta alt" id="fhBagi">Bagikan ke WA / IG</button><div class="out" id="fhOut" role="status"></div></div>';
app.appendChild(sec);
var $ = function (i) { return document.getElementById(i) };
var c = $('fhC'), g = c.getContext('2d'), frame = new Image(), photo = null, ox = 0, oy = 0, siap = false;

function nama() { var v = $('fhUnit').value; return (v === 'lain' ? $('fhLain').value : v).trim().toUpperCase() }
function gambar() {
  if (!siap) return;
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
  var huruf = font.load().then(function (f) { document.fonts.add(f) }).catch(function () {});
  frame.onload = function () { huruf.then(function () { siap = true; gambar() }) };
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
$('fhLain').oninput = gambar; $('fhZoom').oninput = gambar;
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
var tombol = document.createElement('button'); tombol.className = 'cta'; tombol.id = 'fhBuka'; tombol.textContent = 'Buat Frame Hand Over';
tombol.style.cssText = 'margin:0 0 12px'; tombol.onclick = buka;
dash.insertBefore(tombol, dash.querySelector('.today'));
})();
