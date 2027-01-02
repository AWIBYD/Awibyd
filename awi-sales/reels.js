/* Buat Reels: pilih video/foto, teks kinetik + CTA dirakit dan direkam di HP. File tidak dikirim ke server. */
(function () {
var app = document.querySelector('#app main'), dash = document.getElementById('v-dash');
if (!app || !dash) return;
var WA = '082259452349', WEB = 'www.byd-makassar.id';
var UNIT = ['BYD ATTO 1', 'BYD ATTO 2', 'BYD ATTO 3', 'BYD DOLPHIN', 'BYD M6 EV', 'BYD M6 DM', 'BYD SEAL', 'BYD SEALION 7', 'BYD TITAN 7 DM', 'DENZA D9', 'DENZA Z9 GT'];
var TEMA = {
  serah: { n: 'Penyerahan unit', t: ['Alhamdulillah!', 'Unit sudah di tangan', '{unit}', 'Selamat {nama}', 'Semoga berkah'], c: 'Alhamdulillah, selamat {nama} atas {unit} barunya. Semoga berkah dan selalu selamat di jalan 🤲' },
  promo: { n: 'Promosi unit', t: ['Masih isi bensin?', 'Saatnya coba listrik', '{unit}', 'Cas bisa di rumah', 'Yuk test drive'], c: 'Penasaran rasanya bawa {unit}? Jangan cuma lihat di video, coba langsung di showroom.' },
  datang: { n: 'Welcome / unit datang', t: ['Welcome to', 'Makassar', '{unit}', 'Sudah hadir', 'Mau lihat langsung?'], c: 'Welcome to Makassar, {unit}! Mau lihat unitnya langsung? Kabari saya jamnya.' },
  testi: { n: 'Testimoni customer', t: ['Cerita customer kami', 'Kenapa pilih', '{unit}', 'Terima kasih {nama}'], c: 'Terima kasih {nama} sudah percaya pilih {unit}. Giliran Anda kapan?' },
  hemat: { n: 'Hemat tanpa antre BBM', t: ['Antre BBM lagi?', 'Mobil listrik', 'cas di rumah', '{unit}', 'Hitung hematnya'], c: 'Capek antre BBM? Kirim jarak harian Anda, saya bantu hitungkan perbandingannya dengan {unit}.' }
};
var sec = document.createElement('section'); sec.className = 'view'; sec.id = 'v-reels';
sec.innerHTML = '<div class="card"><h2>Buat Reels</h2><p class="hint">Pilih video dan foto, lalu tekan Buat video. Dirakit di HP ini.</p>'
  + '<label for="rlFile">Video &amp; foto (boleh banyak, urut sesuai pilihan)</label><input type="file" id="rlFile" accept="video/*,image/*" multiple>'
  + '<label for="rlTema">Jenis konten</label><select id="rlTema">' + Object.keys(TEMA).map(function (k) { return '<option value="' + k + '">' + TEMA[k].n + '</option>' }).join('') + '</select>'
  + '<div class="two"><div><label for="rlUnit">Unit</label><select id="rlUnit">' + UNIT.map(function (u) { return '<option>' + u + '</option>' }).join('') + '</select></div>'
  + '<div><label for="rlDur">Durasi</label><select id="rlDur"><option value="15">15 detik</option><option value="22" selected>22 detik</option><option value="30">30 detik</option><option value="60">60 detik</option></select></div></div>'
  + '<label for="rlNama">Nama customer (boleh kosong)</label><input id="rlNama" placeholder="Contoh: Pak Haji Ali">'
  + '<label for="rlMusik">Musik / lagu (boleh kosong)</label><input type="file" id="rlMusik" accept="audio/*">'
  + '<label for="rlSuara">Suara asli video</label><select id="rlSuara"><option value="1">Dipakai, musik mengecil</option><option value="0">Dimatikan</option></select>'
  + '<details><summary>Ubah teks dan kualitas (opsional)</summary><label for="rlTeks">Teks, satu baris satu tampilan</label><textarea id="rlTeks"></textarea>'
  + '<label for="rlRes">Kualitas</label><select id="rlRes"><option value="720">720p, lebih lancar</option><option value="1080">1080p, untuk HP kencang</option></select></details>'
  + '<button class="cta" id="rlBuat">Buat video</button><button class="cta alt" id="rlStop" style="display:none">Batalkan</button><div class="out" id="rlOut" role="status"></div>'
  + '<canvas id="rlC" width="720" height="1280" style="width:100%;display:none;margin-top:12px;border-radius:10px"></canvas></div>'
  + '<div class="card" id="rlHasil" style="display:none"><h2>Hasil</h2><video id="rlVid" controls playsinline style="width:100%;border-radius:10px"></video>'
  + '<button class="cta" id="rlUnduh">Unduh video</button><button class="cta alt" id="rlBagi">Bagikan ke IG / WA</button>'
  + '<label for="rlCap">Caption</label><textarea id="rlCap" rows="7"></textarea><button class="cta alt" id="rlSalin">Salin caption</button></div>';
app.appendChild(sec);
var $ = function (i) { return document.getElementById(i) };
var c = $('rlC'), g = c.getContext('2d'), jalan = null, hasilFile = null, hasilUrl = '';

function isi(s) {
  var nama = $('rlNama').value.trim();
  return s.replace('{unit}', $('rlUnit').value).replace('{nama}', nama || 'Kak');
}
function teksTema() { $('rlTeks').value = TEMA[$('rlTema').value].t.map(isi).join('\n') }
['rlTema', 'rlUnit'].forEach(function (i) { $(i).onchange = teksTema }); $('rlNama').oninput = teksTema; teksTema();
function caption() {
  var u = $('rlUnit').value;
  return isi(TEMA[$('rlTema').value].c) + '\n\n📲 Chat AWI: ' + WA + '\n🌐 ' + WEB + '\n📍 BYD Haka Karebosi, Jl. Ahmad Yani No. 15, Makassar\n\n#BYDMakassar #BYDHakaKarebosi #MobilListrikMakassar #' + u.replace(/[^A-Z0-9]/g, '');
}
function pesan(m, err) { var o = $('rlOut'); o.textContent = m; o.className = 'out on' + (err ? ' err' : '') }

function tunggu(el, ev, ms) {
  return new Promise(function (ok, no) {
    var t = setTimeout(function () { no(new Error('lama')) }, ms || 15000);
    el.addEventListener(ev, function () { clearTimeout(t); ok() }, { once: true });
    el.addEventListener('error', function () { clearTimeout(t); no(new Error('rusak')) }, { once: true });
  });
}
function muatMedia(file) {
  if (/^image\//.test(file.type)) return createImageBitmap(file, { imageOrientation: 'from-image' })
    .then(function (b) { return { foto: true, el: b, w: b.width, h: b.height } })
    .catch(function () { throw new Error('Foto "' + file.name + '" tidak bisa dibuka. Pakai JPG/PNG.') });
  var v = document.createElement('video'); v.preload = 'auto'; v.playsInline = true; v.muted = true; v.loop = true;
  return new Promise(function (ok, no) {
    var mulai = Date.now(), cek = setInterval(function () {
      if (v.readyState >= 2 && v.videoWidth) { clearInterval(cek); v.pause(); v.currentTime = 0; ok({ foto: false, el: v, w: v.videoWidth, h: v.videoHeight }) }
      else if (v.error || Date.now() - mulai > 40000) { clearInterval(cek); no(v.error ? v.error.code : 0) }
    }, 150);
    v.src = URL.createObjectURL(file); v.load();
    /* Android sering baru memuat gambar setelah video diputar, jadi dipancing tanpa suara. */
    var p = v.play(); if (p) p.catch(function () {});
  }).catch(function (kode) {
    return codec(file).then(function (k) {
      var sebab = k === 'HEVC' ? 'Formatnya HEVC dan HP/Chrome ini tidak bisa membukanya. Rekam dengan format H.264, atau kirim dulu ke WA lalu pilih hasil kirimannya.'
        : kode === 0 ? 'Terlalu lama dimuat. Pastikan videonya sudah tersimpan di HP (bukan hanya di cloud), lalu coba lagi.'
        : 'Kirim dulu ke WA lalu pilih hasil kirimannya.';
      throw new Error('Video "' + file.name + '" gagal dibuka (' + (k || 'format tidak dikenal') + ', kode ' + kode + '). ' + sebab);
    });
  });
}
/* Baca jenis kompresi dari awal dan akhir file, supaya pesan gagalnya tepat. */
function codec(file) {
  var n = 3e6, bagian = file.size > 2 * n ? new Blob([file.slice(0, n), file.slice(file.size - n)]) : file;
  return bagian.arrayBuffer().then(function (b) {
    var t = new TextDecoder('latin1').decode(b);
    return /hvc1|hev1/.test(t) ? 'HEVC' : /avc1/.test(t) ? 'H.264' : /av01/.test(t) ? 'AV1' : /vp09/.test(t) ? 'VP9' : '';
  }).catch(function () { return '' });
}
/* Cari jarak antar ketukan musik supaya zoom mengikuti irama. */
function ketukan(buf) {
  var d = buf.getChannelData(0), hop = 1024, rate = buf.sampleRate / hop, e = [], prev = 0;
  for (var i = 0; i + hop <= d.length && e.length < rate * 60; i += hop) {
    var s = 0; for (var j = i; j < i + hop; j += 4) s += d[j] * d[j];
    e.push(Math.max(0, s - prev)); prev = s;
  }
  var best = 0, lag = 0;
  for (var L = Math.round(rate * 60 / 150); L <= Math.round(rate * 60 / 80); L++) {
    var x = 0; for (var k = L; k < e.length; k++) x += e[k] * e[k - L];
    x /= Math.max(1, e.length - L); if (x > best) { best = x; lag = L }
  }
  return lag ? lag / rate : 0.55;
}

/* ---------- gambar, koordinat 1080x1920 ---------- */
var kecil = document.createElement('canvas'); kecil.width = 54; kecil.height = 96;
function cover(ctx, el, w, h, W, H, z) {
  var s = Math.max(W / w, H / h) * z; ctx.drawImage(el, (W - w * s) / 2, (H - h * s) / 2, w * s, h * s);
}
function gambarMedia(m, z) {
  if (m.w / m.h > 0.65) { /* foto/video lebar: latar buram, subjek tetap utuh */
    cover(kecil.getContext('2d'), m.el, m.w, m.h, 54, 96, 1.1);
    g.drawImage(kecil, 0, 0, 1080, 1920); g.fillStyle = 'rgba(5,15,25,.5)'; g.fillRect(0, 0, 1080, 1920);
    var s = 1080 / m.w * z, w = m.w * s, h = m.h * s; g.drawImage(m.el, (1080 - w) / 2, 850 - h / 2, w, h);
  } else cover(g, m.el, m.w, m.h, 1080, 1920, z);
}
var GAYA = [['900', 'RLTebal', '#fff', true], ['400', 'RLTipis', '#fff', false], ['800', 'RLSerif', '#ff8a1f', false], ['900', 'RLTebal', '#2fe0e6', true], ['800', 'RLSerif', '#ff5da2', false]];
function tulis(t, y, gaya, ukuran, umur, sisa) {
  var teks = gaya[3] ? t.toUpperCase() : t, f = ukuran;
  do { g.font = f + 'px ' + gaya[1] + ', sans-serif'; f -= 4 } while (g.measureText(teks).width > 940 && f > 56);
  var baris = [teks];
  if (g.measureText(teks).width > 940) { var k = teks.split(' '), h = Math.ceil(k.length / 2); baris = [k.slice(0, h).join(' '), k.slice(h).join(' ')] }
  var p = Math.max(0, Math.min(1, umur / 0.4)), keluar = sisa == null ? 1 : Math.max(0, Math.min(1, sisa / 0.25)), lembut = 1 - Math.pow(1 - p, 3);
  var skala = 1 + 0.12 * (1 - lembut);
  g.save(); g.translate(540, y + 60 * (1 - lembut) - 40 * (1 - keluar)); g.scale(skala, skala); g.globalAlpha = lembut * keluar;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = gaya[2]; g.shadowColor = 'rgba(0,0,0,.75)'; g.shadowBlur = 24; g.shadowOffsetY = 6;
  baris.forEach(function (b, i) { g.fillText(b, 0, (i - (baris.length - 1) / 2) * (f + 18), 980) });
  g.restore();
}
function kotak(x, y, w, h, r, warna) { g.fillStyle = warna; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill() }
var LAMA_T = 0.6;
function halus(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2 }
/* Zoom mengalir: pindah tingkat pelan-pelan, bukan meloncat. */
function zoomPada(t, beat) {
  var L = [1.02, 1.14, 1.07], P = beat * 6, i = Math.floor(t / P), u = t / P - i;
  var dari = L[(i + 2) % 3], ke = L[i % 3];
  if (i === 0) dari = ke;
  return dari + (ke - dari) * halus(Math.min(1, u * P / 1.1)) + 0.03 * u + 0.004 * Math.max(0, Math.cos(2 * Math.PI * t / beat));
}
function lapis(m, z, x, y, s, alpha) {
  g.save(); g.globalAlpha = alpha; g.translate(540 + x, 960 + y); g.scale(s, s); g.translate(-540, -960); gambarMedia(m, z); g.restore();
}
function gambar(t, R) {
  var i = Math.min(R.media.length - 1, Math.floor(t / R.seg)), m = R.media[i], z = zoomPada(t, R.beat);
  var T = Math.min(LAMA_T, R.seg * 0.4), q0 = (t - i * R.seg) / T;
  g.setTransform(c.width / 1080, 0, 0, c.height / 1920, 0, 0);
  g.fillStyle = '#000'; g.fillRect(0, 0, 1080, 1920);
  if (i > 0 && q0 < 1) {
    var lama = R.media[i - 1], p = halus(q0), laju = Math.sin(Math.PI * q0), jenis = (i - 1) % 3;
    if (jenis === 1) { /* geser ke atas, sedikit buram gerak */
      lapis(lama, z, 0, -p * 1920, 1, 1); lapis(m, z, 0, (1 - p) * 1920, 1, 1);
      lapis(m, z, 0, (1 - p) * 1920 + 70 * laju, 1, .3 * laju);
    } else if (jenis === 2) { /* geser ke samping */
      lapis(lama, z, -p * 1080, 0, 1, 1); lapis(m, z, (1 - p) * 1080, 0, 1, 1);
      lapis(m, z, (1 - p) * 1080 + 60 * laju, 0, 1, .3 * laju);
    } else { /* tembus zoom */
      lapis(lama, z, 0, 0, 1 + .35 * p, 1); lapis(m, z, 0, 0, 1.25 - .25 * p, p);
    }
  } else lapis(m, z, 0, 0, 1, 1);
  var gr = g.createLinearGradient(0, 1000, 0, 1920); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.65)');
  g.fillStyle = gr; g.fillRect(0, 1000, 1080, 920);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  kotak(270, 118, 540, 62, 31, 'rgba(10,32,56,.72)'); g.fillStyle = '#fff'; g.font = '30px RLTebal, sans-serif'; g.fillText('BYD HAKA KAREBOSI', 540, 151);
  g.font = '28px RLTebal, sans-serif'; g.fillStyle = 'rgba(255,255,255,.85)'; g.shadowColor = '#000'; g.shadowBlur = 8; g.fillText('AWI • ' + WA, 540, 222); g.shadowBlur = 0;
  var akhir = R.dur - R.cta;
  if (t < akhir) {
    var n = R.teks.length, lama = akhir / n, j = Math.min(n - 1, Math.floor(t / lama));
    if (n) tulis(R.teks[j], 1380, GAYA[j % GAYA.length], j === 0 ? 132 : 112, t - j * lama, (j + 1) * lama - t);
  } else {
    var q = t - akhir; g.fillStyle = 'rgba(4,16,28,' + Math.min(.72, q * 3) + ')'; g.fillRect(0, 0, 1080, 1920);
    tulis('MAU ' + R.unit.replace(/^(BYD|DENZA) /, '') + '?', 620, GAYA[0], 130, q);
    tulis('Chat saya sekarang', 790, GAYA[2], 92, q - 0.2);
    var y = 1010 + 260 * Math.pow(1 - Math.min(1, q / 0.6), 3);
    kotak(90, y, 900, 240, 48, '#fff');
    var d = 1 + 0.08 * Math.max(0, 1 - (t % R.beat) / 0.25);
    g.fillStyle = '#1fae54'; g.beginPath(); g.arc(230, y + 120, 72 * d, 0, 7); g.fill();
    g.font = '70px sans-serif'; g.fillStyle = '#fff'; g.fillText('📞', 230, y + 125);
    g.textAlign = 'left'; g.fillStyle = '#5e6b7c'; g.font = '38px RLTipis, sans-serif'; g.fillText('WhatsApp AWI', 345, y + 78);
    g.fillStyle = '#0e2038'; g.font = '62px RLTebal, sans-serif'; g.fillText(WA, 345, y + 152, 610); g.textAlign = 'center';
    g.fillStyle = '#fff'; g.font = '46px RLTebal, sans-serif'; g.fillText(WEB, 540, 1420);
  }
  return i;
}

var huruf;
function muatHuruf() {
  return huruf || (huruf = Promise.all([['RLTebal', 'frame-font.ttf'], ['RLTipis', 'reels-tipis.otf'], ['RLSerif', 'reels-serif.ttf']].map(function (f) {
    return new FontFace(f[0], 'url(' + f[1] + ')').load().then(function (x) { document.fonts.add(x) }).catch(function () {});
  })));
}
var TIPE = ['video/mp4;codecs=avc1.4D4028,mp4a.40.2', 'video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'];

function selesaiPakai(R) {
  (R.media || []).forEach(function (m) { if (!m.foto) { m.el.pause(); URL.revokeObjectURL(m.el.src); m.el.removeAttribute('src'); m.el.load() } else m.el.close() });
  if (R.ac) R.ac.close();
  if (R.kunci) R.kunci.release().catch(function () {});
  $('rlBuat').disabled = false; $('rlStop').style.display = 'none'; c.style.display = 'none';
  if (jalan === R) jalan = null;
}
function batal(alasan) {
  var R = jalan; if (!R) return; R.batal = true;
  if (R.rec && R.rec.state !== 'inactive') R.rec.stop(); else selesaiPakai(R);
  pesan(alasan, 1);
}
$('rlStop').onclick = function () { batal('Dibatalkan.') };

/* File disalin ke app begitu dipilih: di Android izin baca file dari galeri/cloud bisa hilang sebelum dipakai. */
var simpanan = { rlFile: null, rlMusik: null };
var EKS = { mp4: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm', '3gp': 'video/3gpp', mp3: 'audio/mpeg', m4a: 'audio/mp4', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
function salin(id) {
  var files = [].slice.call($(id).files || []).slice(0, 12), hasil = [], urut = Promise.resolve();
  files.forEach(function (f, i) {
    urut = urut.then(function () {
      pesan('Membaca file ' + (i + 1) + ' / ' + files.length + '...');
      return f.arrayBuffer().then(function (b) {
        if (!b.byteLength) throw 0;
        hasil.push(new File([b], f.name, { type: f.type || EKS[f.name.split('.').pop().toLowerCase()] || '' }));
      }).catch(function (e) {
        throw new Error('File "' + f.name + '" tidak bisa dibaca dari HP' + (e && e.name ? ' (' + e.name + ')' : '') + '. Simpan dulu ke HP, lalu pilih lewat Galeri atau folder Unduhan, jangan lewat Google Foto / Drive / Terbaru.');
      });
    });
  });
  var janji = simpanan[id] = urut.then(function () { return hasil });
  janji.then(function () { if (simpanan[id] === janji && !jalan && hasil.length) pesan(hasil.length + ' file siap.') }, function (e) { if (simpanan[id] === janji) pesan(e.message, 1) });
}
$('rlFile').onchange = function () { salin('rlFile') };
$('rlMusik').onchange = function () { salin('rlMusik') };
document.addEventListener('visibilitychange', function () { if (document.hidden && jalan) batal('Rekaman berhenti karena app ditutup atau layar mati. Tekan Buat video lagi.') });

$('rlBuat').onclick = function () {
  var dipilih = $('rlFile').files.length, musik = null, files = [];
  if (!dipilih) return pesan('Pilih video atau foto dulu.', 1);
  if (!simpanan.rlFile) salin('rlFile');
  if ($('rlMusik').files.length && !simpanan.rlMusik) salin('rlMusik');
  if (!window.MediaRecorder || !c.captureStream) return pesan('Browser ini belum bisa merekam video. Buka di Chrome terbaru.', 1);
  var teks = $('rlTeks').value.split('\n').map(function (s) { return s.trim() }).filter(Boolean);
  var res = +$('rlRes').value; c.width = res; c.height = res * 16 / 9;
  var R = jalan = { dur: +$('rlDur').value, cta: 4, teks: teks, unit: $('rlUnit').value, beat: 0.55, suara: $('rlSuara').value === '1', media: [] };
  R.ac = new (window.AudioContext || window.webkitAudioContext)(); R.ac.resume();
  $('rlBuat').disabled = true; $('rlStop').style.display = 'block'; $('rlHasil').style.display = 'none';
  pesan('Menyiapkan file...');
  var urut = Promise.all([muatHuruf(), simpanan.rlFile, $('rlMusik').files.length ? simpanan.rlMusik : null]).then(function (x) {
    files = x[1]; musik = x[2] && x[2][0];
    var antre = Promise.resolve();
    files.forEach(function (f) { antre = antre.then(function () { if (R.batal) return; pesan('Menyiapkan ' + f.name + '...'); return muatMedia(f).then(function (m) { R.media.push(m) }) }) });
    return antre;
  });
  urut.then(function () {
    if (!musik) return;
    return musik.arrayBuffer().then(function (b) { return R.ac.decodeAudioData(b) }).then(function (b) { R.lagu = b; R.beat = ketukan(b) })
      .catch(function () { throw new Error('Musik tidak bisa dibaca. Pakai MP3 atau M4A.') });
  }).then(function () {
    if (R.batal) return;
    R.seg = R.dur / R.media.length;
    var tujuan = R.ac.createMediaStreamDestination(), adaSuara = false;
    R.media.forEach(function (m) {
      if (m.foto || !R.suara) return;
      m.el.muted = false; m.gain = R.ac.createGain(); m.gain.gain.value = 0;
      R.ac.createMediaElementSource(m.el).connect(m.gain); m.gain.connect(tujuan); adaSuara = true;
    });
    if (R.lagu) { R.src = R.ac.createBufferSource(); R.src.buffer = R.lagu; R.src.loop = true; R.vol = R.ac.createGain(); R.src.connect(R.vol); R.vol.connect(tujuan) }
    var siap = R.media.map(function (m) {
      if (m.foto) return null;
      var d = m.el.duration, mulai = R.suara || !isFinite(d) ? 0 : Math.max(0, Math.min(d * 0.15, d - R.seg));
      if (!mulai) return null;
      var p = tunggu(m.el, 'seeked', 8000); m.el.currentTime = mulai; return p.catch(function () {});
    });
    return Promise.all(siap).then(function () {
      if (R.batal) return;
      var aliran = c.captureStream(30);
      if (adaSuara || R.lagu) tujuan.stream.getAudioTracks().forEach(function (t) { aliran.addTrack(t) });
      var tipe = TIPE.filter(function (t) { return MediaRecorder.isTypeSupported(t) })[0];
      var potong = [];
      c.style.display = 'block'; gambar(0, R);
      R.rec = new MediaRecorder(aliran, { mimeType: tipe, videoBitsPerSecond: res === 1080 ? 9e6 : 5e6 });
      R.rec.ondataavailable = function (e) { if (e.data.size) potong.push(e.data) };
      R.rec.onstop = function () {
        aliran.getTracks().forEach(function (t) { t.stop() });
        var gagal = R.batal; selesaiPakai(R); if (gagal) return;
        var mp4 = /mp4/.test(tipe), jenis = mp4 ? 'video/mp4' : 'video/webm';
        hasilFile = new File(potong, 'Reels ' + R.unit + ' ' + Date.now() + (mp4 ? '.mp4' : '.webm'), { type: jenis });
        if (hasilUrl) URL.revokeObjectURL(hasilUrl); hasilUrl = URL.createObjectURL(hasilFile);
        $('rlVid').src = hasilUrl; $('rlCap').value = caption(); $('rlHasil').style.display = 'block';
        pesan(mp4 ? 'Video jadi. Putar dulu, lalu unduh.' : 'Video jadi dalam format WEBM. Perbarui Chrome supaya hasilnya MP4 untuk Instagram.');
        $('rlHasil').scrollIntoView({ behavior: 'smooth' });
      };
      if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (k) { R.kunci = k }).catch(function () {});
      var tahan = null, aktif = -1, t0 = performance.now();
      R.rec.start(1000);
      if (R.src) { R.src.start(); R.vol.gain.setValueAtTime(.85, R.ac.currentTime + Math.max(0, R.dur - 1.5)); R.vol.gain.linearRampToValueAtTime(0, R.ac.currentTime + R.dur) }
      (function putar() {
        if (R.batal) return;
        var t = (performance.now() - t0) / 1000;
        if (t >= R.dur) { R.rec.stop(); return }
        if (tahan && t >= tahan.sampai) { tahan.m.el.pause(); tahan = null }
        var i = gambar(t, R);
        if (i !== aktif) {
          var lama = R.media[aktif], m = R.media[i]; aktif = i;
          if (lama && !lama.foto) { tahan = { m: lama, sampai: t + Math.min(LAMA_T, R.seg * 0.4) }; if (lama.gain) lama.gain.gain.setTargetAtTime(0, R.ac.currentTime, .12) }
          if (!m.foto) { m.el.play().catch(function () {}); if (m.gain) m.gain.gain.setTargetAtTime(1, R.ac.currentTime, .12) }
          if (R.vol && t < R.dur - 1.5) { R.vol.gain.cancelScheduledValues(R.ac.currentTime); R.vol.gain.setValueAtTime(!m.foto && R.suara ? .16 : .85, R.ac.currentTime); R.vol.gain.setValueAtTime(!m.foto && R.suara ? .16 : .85, R.ac.currentTime + R.dur - t - 1.5); R.vol.gain.linearRampToValueAtTime(0, R.ac.currentTime + R.dur - t) }
        }
        pesan('Merekam ' + Math.floor(t) + ' / ' + R.dur + ' detik. Jangan kunci layar atau pindah app.');
        requestAnimationFrame(putar);
      })();
    });
  }).catch(function (e) { var p = e && e.message || 'Gagal membuat video.'; if (jalan === R) batal(p) });
};
$('rlUnduh').onclick = function () {
  if (!hasilFile) return;
  var a = document.createElement('a'); a.href = hasilUrl; a.download = hasilFile.name; document.body.appendChild(a); a.click(); a.remove();
  pesan('Diunduh. Cek folder Download di HP.');
};
$('rlBagi').onclick = function () {
  if (!hasilFile) return;
  if (!navigator.canShare || !navigator.canShare({ files: [hasilFile] })) return pesan('HP ini belum bisa berbagi langsung. Pakai tombol Unduh.', 1);
  navigator.share({ files: [hasilFile] }).catch(function () {});
};
$('rlSalin').onclick = function () {
  var b = this; navigator.clipboard.writeText($('rlCap').value).then(function () { b.textContent = 'Tersalin ✓'; setTimeout(function () { b.textContent = 'Salin caption' }, 2000) }, function () { $('rlCap').select() });
};

function bukaReels() {
  document.querySelectorAll('#app .view').forEach(function (s) { s.classList.toggle('on', s.id === 'v-reels') });
  document.querySelectorAll('#nav button').forEach(function (b) { b.classList.remove('on'); b.removeAttribute('aria-current') });
  $('hdrTitle').textContent = 'Buat Reels'; $('hdrSub').textContent = 'BYD Haka Karebosi'; $('btnRefresh').style.visibility = 'hidden';
  muatHuruf(); window.scrollTo(0, 0);
}
/* Pintu masuk ada di menu "Lainnya". Menu itu digambar ulang dari server, jadi dipantau. */
var balik = document.createElement('button'); balik.type = 'button'; balik.className = 'cta alt'; balik.textContent = '‹ Semua menu';
balik.style.cssText = 'margin:0 0 12px';
balik.onclick = function () { var n = document.querySelector('#nav button[data-v="more"]'); if (n) n.click() };
var layar = document.getElementById('v-reels'); layar.insertBefore(balik, layar.firstChild);
function pasang() {
  var grid = document.querySelector('#v-more .mgrid');
  if (!grid || document.getElementById('rlTile')) return;
  var t = document.createElement('button'); t.type = 'button'; t.className = 'mt'; t.id = 'rlTile';
  t.innerHTML = '<i aria-hidden="true">🎬</i><b>Buat Reels</b><span>Video dan foto jadi reels</span>';
  t.onclick = bukaReels;
  grid.insertBefore(t, grid.firstChild);
}
new MutationObserver(pasang).observe(document.getElementById('app'), { childList: true, subtree: true });
pasang();
})();
