/* =========================================================================
   PRISMA LEGENDS • ADEGAN 3D MISI 1
   -------------------------------------------------------------------------
   Alas arena (models/alas.glb, buatan Blender) + kubus satuan yang dibuat
   lewat kode. Satuan dunia: 1 = rusuk kubus satuan. Permukaan atas alas di
   y = 0, pelat tengah selebar ±2,05 sehingga muat kubus 2 × 2 × 2.

   Dipakai bersama oleh Studio 3D (index.html) dan Meja AR (meja-stabil.html).
   Tahap: "asli" (objek Misi 1 asli + animasinya, untuk eksplorasi bebas),
   "satu" (1 kubus), "dua" (2 kubus), "delapan" (kubus besar 2×2×2).
   ========================================================================= */
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const ALAS_SRC = "./models/alas.glb?v=1";
// Objek asli Misi 1 buatan Puguh (Blender) untuk tahap eksplorasi bebas
const ASLI_SRC = "./models/m1_kubus.glb?v=3";
const SKALA_ASLI = 0.9;         // objek asli sedikit diperkecil agar muat di layar bersama lembar misi
// Node papan di m1_kubus.glb yang tidak ditampilkan saat eksplorasi (anak-anaknya ikut tersembunyi)
const PAPAN_DISEMBUNYIKAN = ["Banner_Judul_Group"];
const SISI = 0.96;              // sedikit lebih kecil dari 1 agar tiap kubus tetap terlihat terpisah
const DURASI_GESER = 0.45;      // detik
const DURASI_JATUH = 0.55;
const JEDA_ANTAR = 0.16;

// Posisi tiap kubus per tahap (pusat kubus). Kubus lama tetap di tempatnya
// saat tahap berganti, kubus baru jatuh dari atas satu per satu.
const SUSUNAN = {
  satu: [[0, 0.5, 0]],
  dua: [[-0.5, 0.5, 0], [0.5, 0.5, 0]],
  delapan: [
    [-0.5, 0.5, 0.5], [0.5, 0.5, 0.5],
    [-0.5, 0.5, -0.5], [0.5, 0.5, -0.5],
    [-0.5, 1.5, 0.5], [0.5, 1.5, 0.5],
    [-0.5, 1.5, -0.5], [0.5, 1.5, -0.5]
  ]
};

const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeBounce = (t) => {
  const n = 7.5625, d = 2.75;
  if (t < 1 / d) return n * t * t;
  if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
  if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
  return n * (t -= 2.625 / d) * t + 0.984375;
};

function teksSprite(teks, warna = "#ffffff") {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 128;
  const g = c.getContext("2d");
  g.font = "800 64px Urbanist, Arial, sans-serif";
  g.textAlign = "center"; g.textBaseline = "middle";
  const w = g.measureText(teks).width + 48;
  g.fillStyle = "rgba(20, 10, 50, 0.82)";
  const x = (256 - w) / 2, r = 30;
  g.beginPath(); g.roundRect(x, 24, w, 80, r); g.fill();
  g.lineWidth = 4; g.strokeStyle = "rgba(245, 196, 81, 0.95)"; g.stroke();
  g.fillStyle = warna; g.fillText(teks, 128, 66);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  s.scale.set(0.7, 0.35, 1);
  s.renderOrder = 10;
  return s;
}

// Alas cadangan bila alas.glb belum ada / gagal dimuat
function alasCadangan() {
  const g = new THREE.Group();
  const bawah = new THREE.Mesh(
    new THREE.CylinderGeometry(1.9, 2.05, 0.28, 8),
    new THREE.MeshStandardMaterial({ color: 0x2a1a5e, metalness: 0.3, roughness: 0.55 })
  );
  bawah.position.y = -0.14;
  bawah.rotation.y = Math.PI / 8;
  const pelat = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.06, 2.1),
    new THREE.MeshStandardMaterial({ color: 0x4a22b8, metalness: 0.2, roughness: 0.6 })
  );
  pelat.position.y = -0.03;
  const bingkai = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(2.1, 0.06, 2.1)),
    new THREE.LineBasicMaterial({ color: 0xf5c451 })
  );
  bingkai.position.y = -0.03;
  // Grid 2 × 2 di pelat: membantu siswa melihat ukuran 1 satuan
  const grid = new THREE.GridHelper(2, 2, 0xf5c451, 0xf5c451);
  grid.position.y = 0.002;
  grid.material.transparent = true; grid.material.opacity = 0.55;
  g.add(bawah, pelat, bingkai, grid);
  g.traverse((o) => { if (o.isMesh) o.receiveShadow = true; });
  return g;
}

function buatKubus() {
  const g = new THREE.Group();
  const geo = new THREE.BoxGeometry(SISI, SISI, SISI);
  const mat = new THREE.MeshStandardMaterial({ color: 0xf5c451, metalness: 0.15, roughness: 0.45 });
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true; m.receiveShadow = true;
  const tepi = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x3e2a00 }));
  g.add(m, tepi);
  return g;
}

/**
 * Buat adegan Misi 1.
 * @returns {{ group: THREE.Group, siap: Promise<void>, setTahap(nama: string, langsung?: boolean): Promise<void>, update(dt: number): void, ulang(): Promise<void>, tahap(): string }}
 */
export function buatAdeganMisi1() {
  const group = new THREE.Group();
  group.name = "adegan-misi1";
  const kubus = [];
  const animasi = []; // { obj, dari, ke, mulai, durasi, ease }
  let waktu = 0;
  let tahapIni = "";

  // Label rusuk "1" untuk kubus satuan (tahap satu)
  const label = new THREE.Group();
  const lp = teksSprite("1"), ll = teksSprite("1"), lt = teksSprite("1");
  lp.position.set(0, 0.02, 0.5 + 0.32);
  ll.position.set(0.5 + 0.32, 0.02, 0);
  lt.position.set(0.5 + 0.28, 0.5, 0.5 + 0.28);
  label.add(lp, ll, lt);
  group.add(label);

  const wadahAlas = new THREE.Group();
  group.add(wadahAlas);
  const wadahAsli = new THREE.Group();
  wadahAsli.visible = false;
  group.add(wadahAsli);
  let mixerAsli = null;

  const loader = new GLTFLoader();
  const siapAlas = loader.loadAsync(ALAS_SRC).then((gltf) => {
    const alas = gltf.scene;
    let jumlahMesh = 0;
    alas.traverse((o) => { if (o.isMesh) { jumlahMesh++; o.receiveShadow = true; } });
    wadahAlas.add(jumlahMesh ? alas : alasCadangan());
  }).catch(() => { wadahAlas.add(alasCadangan()); });
  const siapAsli = loader.loadAsync(ASLI_SRC).then((gltf) => {
    gltf.scene.scale.setScalar(SKALA_ASLI);
    gltf.scene.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    // Eksplorasi bebas: papan judul/perhitungan di atas kubus disembunyikan agar siswa
    // menemukan sendiri. Papan tetap ada di berkas GLB dan tampil di menu Studio 3D.
    PAPAN_DISEMBUNYIKAN.forEach((nama) => {
      const papan = gltf.scene.getObjectByName(nama);
      if (papan) papan.visible = false;
    });
    wadahAsli.add(gltf.scene);
    mixerAsli = new THREE.AnimationMixer(gltf.scene);
    gltf.animations.forEach((c) => mixerAsli.clipAction(c).play());
  }).catch(() => {});
  const siap = Promise.all([siapAlas, siapAsli]).then(() => {});

  function tambahKubus() {
    const k = buatKubus();
    k.visible = false;
    group.add(k);
    kubus.push(k);
    return k;
  }

  function gerak(obj, ke, mulai, durasi, ease) {
    return new Promise((res) => animasi.push({ obj, dari: null, ke: new THREE.Vector3(...ke), mulai, durasi, ease, res }));
  }

  function setTahap(nama, langsung = false) {
    const asli = nama === "asli" && wadahAsli.children.length > 0;
    wadahAsli.visible = asli;
    wadahAlas.visible = !asli;
    if (asli) {
      tahapIni = nama;
      label.visible = false;
      kubus.forEach((k) => { k.visible = false; });
      animasi.splice(0).forEach((a) => a.res());
      if (mixerAsli) mixerAsli.setTime(0);
      return Promise.resolve();
    }
    if (nama === "asli") nama = "satu"; // objek asli gagal dimuat: pakai kubus satuan
    const susunan = SUSUNAN[nama];
    if (!susunan) return Promise.resolve();
    tahapIni = nama;
    label.visible = nama === "satu";
    while (kubus.length < susunan.length) tambahKubus();
    const janji = [];
    let urutanBaru = 0;
    kubus.forEach((k, i) => {
      const pos = susunan[i];
      if (!pos) { k.visible = false; return; }
      if (langsung) { k.visible = true; k.position.set(...pos); return; }
      if (k.visible) {
        janji.push(gerak(k, pos, waktu, DURASI_GESER, easeOut));
      } else {
        k.visible = true;
        k.position.set(pos[0], pos[1] + 2.6, pos[2]);
        janji.push(gerak(k, pos, waktu + DURASI_GESER * 0.6 + urutanBaru * JEDA_ANTAR, DURASI_JATUH, easeBounce));
        urutanBaru++;
      }
    });
    return Promise.all(janji).then(() => {});
  }

  function update(dt) {
    waktu += dt;
    if (mixerAsli && wadahAsli.visible) mixerAsli.update(dt);
    for (let i = animasi.length - 1; i >= 0; i--) {
      const a = animasi[i];
      if (waktu < a.mulai) continue;
      if (!a.dari) a.dari = a.obj.position.clone();
      const t = Math.min(1, (waktu - a.mulai) / a.durasi);
      a.obj.position.lerpVectors(a.dari, a.ke, a.ease(t));
      if (t >= 1) { animasi.splice(i, 1); a.res(); }
    }
  }

  // Ulang animasi tahap saat ini: objek asli kembali ke detik 0, kubus dijatuhkan lagi dari atas
  function ulang() {
    if (tahapIni === "asli" && wadahAsli.visible) {
      if (mixerAsli) mixerAsli.setTime(0);
      return Promise.resolve();
    }
    if (!SUSUNAN[tahapIni]) return Promise.resolve();
    animasi.splice(0).forEach((a) => a.res());
    kubus.forEach((k) => { k.visible = false; });
    return setTahap(tahapIni);
  }

  return { group, siap, setTahap, update, ulang, tahap: () => tahapIni };
}
