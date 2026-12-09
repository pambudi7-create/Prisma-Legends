/* =========================================================================
   PRISMA LEGENDS • MESIN MISI DIGITAL (PENEMUAN TERBIMBING)
   -------------------------------------------------------------------------
   Dipakai bersama oleh Studio 3D & scan marker (index.html) dan Meja AR
   (meja-stabil.html). Tidak ada penilaian dan tidak ada pengiriman data:
   misi hanya membimbing siswa menemukan V = luas alas × tinggi.

   Animasi: tiap langkah "anim" memutar klip bernama di GLB misi itu
   (dibuat di Blender). Bila klip belum ada, animasi bawaan model tetap
   berputar dan misi langsung lanjut ke langkah berikutnya.
   ========================================================================= */
(function () {
  "use strict";

  // ---------- Isi 4 misi ----------
  const ANGKA = ["7", "8", "9", "×", "4", "5", "6", "+", "1", "2", "3", "0"];
  const SIMBOL = ["p", "l", "t", "×", "La", "½", "+"];
  const SEGILIMA = ["V1", "V2", "V3", "+", "La1", "La2", "La3", "×", "La", "t"];

  const MISI = [
    {
      judul: "Misi 1 • Kubus Satuan",
      langkah: [
        { anim: "amati" },
        { info: "Amati kubus ini. Panjang, lebar, dan tingginya masing-masing <b>1 satuan</b>. Kubus seperti ini disebut <b>kubus satuan</b>, dan volumenya <b>1 satuan volume</b>." },
        { anim: "dua_kubus" },
        { tanya: "Jika 1 kubus satuan volumenya 1 satuan volume, berapa volume <b>2 kubus satuan</b> ini?",
          terima: ["2"], cukupNilai: true, tombol: ANGKA,
          petunjuk: ["Hitung ada berapa kubus satuan di layar.", "Ada 2 kubus, masing-masing bervolume 1."] },
        { anim: "empat_kubus" },
        { tanya: "Sekarang <b>4 kubus satuan</b> saling menumpuk. Berapa volumenya?",
          terima: ["4"], cukupNilai: true, tombol: ANGKA,
          petunjuk: ["Volume = banyaknya kubus satuan.", "Ada 4 kubus, masing-masing bervolume 1."] },
        { info: "<b>Temuanmu:</b> volume sebuah bangun ruang adalah <b>banyaknya kubus satuan</b> yang mengisinya. Bawa temuan ini ke Misi 2!" }
      ]
    },
    {
      judul: "Misi 2 • Balok 3 × 4 × 3",
      langkah: [
        { eksplorasi: true, labelLanjut: "Mulai Misi ➜",
          info: "<b>Eksplorasi bebas.</b> Putar, perbesar, dan amati balok ini beserta animasinya. Perhatikan bagaimana kubus-kubus satuan tersusun <b>lapis demi lapis</b>. Tombol kecil di atas kotak ini: <b>⏮</b> mengulang animasi dari awal, <b>⏸</b> menjeda, dan <b>▶</b> memutarnya lagi. Kalau sudah puas mengamati, mulai misinya." },
        { anim: "lapis1" },
        { tanya: "Ini <b>lapisan pertama</b> balok. Tanpa menghitung satu per satu, bagaimana cara menghitung banyak kubus satuan pada lapisan ini? Tulis perhitungannya.",
          terima: ["3×4"], nilai: 12, tombol: ANGKA,
          petunjuk: ["Lihat sisi depan: ada berapa kubus berjajar? Lalu ada berapa baris ke belakang?", "Ada 3 kubus berjajar dan 4 baris ke belakang."] },
        { anim: "lapis2_3" },
        { tanya: "Lapisan pertama dihitung dengan 3 × 4, dan ternyata ada <b>3 lapisan</b>. Bagaimana cara menghitung banyak kubus satuan dalam seluruh balok?",
          terima: ["3×4×3"], nilai: 36, tombol: ANGKA,
          petunjuk: ["Satu lapisan = 3 × 4 kubus. Berapa lapisan yang bertumpuk?", "Kalikan isi satu lapisan dengan banyak lapisan: 3 × 4 × 3."] },
        { tanya: "Jika panjang balok = <b>p</b>, lebar = <b>l</b>, dan tinggi = <b>t</b>, tuliskan rumus volume balok.",
          terima: ["p×l×t"], tombol: SIMBOL,
          petunjuk: ["Tadi kamu menghitung 3 × 4 × 3. Angka 3, 4, dan 3 itu panjang, lebar, dan tinggi.", "Ganti 3 × 4 × 3 dengan p × l × t."] },
        { tanya: "Lapisan pertama (p × l) adalah <b>luas alas</b> balok, kita tulis <b>La</b>. Tuliskan volume balok memakai La dan t.",
          terima: ["La×t"], tombol: SIMBOL,
          petunjuk: ["p × l × t = (p × l) × t.", "Ganti p × l dengan La."] },
        { info: "<b>Temuanmu:</b> volume balok = p × l × t = <b>luas alas × tinggi</b>." }
      ]
    },
    {
      judul: "Misi 3 • Prisma Segitiga",
      langkah: [
        { eksplorasi: true, labelLanjut: "Mulai Misi ➜",
          info: "<b>Eksplorasi bebas.</b> Putar, perbesar, dan amati objek ini beserta animasinya. Perhatikan apa yang terjadi pada <b>balok</b> dan bentuk apa yang muncul. Tombol kecil di atas kotak ini: <b>⏮</b> mengulang animasi dari awal, <b>⏸</b> menjeda, dan <b>▶</b> memutarnya lagi. Kalau sudah puas mengamati, mulai misinya." },
        { anim: "belah" },
        { info: "Balok 3 × 4 × 3 dibelah diagonal menjadi <b>2 prisma segitiga</b> yang sama besar." },
        { tanya: "Volume balok tadi 36 satuan volume. Berapa volume <b>satu</b> prisma segitiga?",
          terima: ["18"], cukupNilai: true, tombol: ANGKA.concat(["½"]),
          petunjuk: ["Balok terbelah menjadi 2 bagian yang sama besar.", "36 dibagi 2."] },
        { tanya: "Tuliskan volume prisma segitiga memakai <b>p</b>, <b>l</b>, dan <b>t</b>.",
          terima: ["½×p×l×t"], tombol: SIMBOL,
          petunjuk: ["Prisma segitiga = setengah balok.", "Volume balok p × l × t, lalu kalikan dengan ½."] },
        { tanya: "Alas prisma ini segitiga siku-siku dengan luas ½ × p × l, kita tulis <b>La</b>. Tuliskan volume prisma segitiga memakai La dan t.",
          terima: ["La×t"], tombol: SIMBOL,
          petunjuk: ["½ × p × l × t = (½ × p × l) × t.", "Ganti ½ × p × l dengan La."] },
        { info: "<b>Temuanmu:</b> volume prisma segitiga juga <b>luas alas × tinggi</b>, sama seperti balok!" }
      ]
    },
    {
      judul: "Misi 4 • Prisma Segilima",
      langkah: [
        { eksplorasi: true, labelLanjut: "Mulai Misi ➜",
          info: "<b>Eksplorasi bebas.</b> Putar, perbesar, dan amati prisma segilima ini beserta animasinya. Perhatikan bagian-bagian yang <b>menyusunnya</b>. Tombol kecil di atas kotak ini: <b>⏮</b> mengulang animasi dari awal, <b>⏸</b> menjeda, dan <b>▶</b> memutarnya lagi. Kalau sudah puas mengamati, mulai misinya." },
        { anim: "pecah" },
        { info: "Prisma segilima ini terurai menjadi <b>3 prisma segitiga</b> yang tingginya sama, yaitu t." },
        { tanya: "Volume ketiga prisma segitiga itu V₁, V₂, dan V₃. Bagaimana menghitung volume prisma segilima?",
          terima: ["V1+V2+V3"], tombol: SEGILIMA,
          petunjuk: ["Prisma segilima tersusun dari ketiga prisma segitiga itu.", "Jumlahkan: V₁ + V₂ + V₃."] },
        { tanya: "Dari Misi 3, tiap prisma segitiga bervolume luas alas × tinggi, misalnya V₁ = La₁ × t. Tuliskan volume prisma segilima memakai La₁, La₂, La₃, dan t.",
          terima: ["La1×t+La2×t+La3×t"], tombol: SEGILIMA,
          petunjuk: ["Ganti V₁ dengan La₁ × t, begitu juga V₂ dan V₃.", "La₁ × t + La₂ × t + La₃ × t."] },
        { anim: "gabung" },
        { info: "La₁ × t + La₂ × t + La₃ × t = (La₁ + La₂ + La₃) × t. Ketiga alas segitiga itu menyusun alas segilima, jadi <b>La₁ + La₂ + La₃ = La</b>." },
        { tanya: "Tuliskan volume prisma segilima memakai <b>La</b> dan <b>t</b>.",
          terima: ["La×t"], tombol: SEGILIMA,
          petunjuk: ["(La₁ + La₂ + La₃) × t, dengan La₁ + La₂ + La₃ = La.", "La × t."] },
        { info: "<b>Kesimpulan besar:</b> untuk prisma apa pun, <b>Volume = Luas alas × tinggi</b>. Siap membuktikannya di Push Rank?", akhir: true }
      ]
    }
  ];

  // ---------- Misi 1 (Studio 3D / Meja AR) ----------
  // Eksplorasi bebas dulu, lalu 3 pertanyaan.
  // Objek 3D ikut berubah tiap pertanyaan lewat player.adegan(nama).
  // Jawaban salah cukup diberi tahu, siswa boleh mencoba lagi (tanpa petunjuk bertahap).
  const MISI1_TANPA_LKPD = {
    judul: "Misi 1 • Kubus Satuan",
    langkah: [
      { adegan: "asli", eksplorasi: true,
        info: "<b>Eksplorasi bebas.</b> Putar, perbesar, dan amati kubus ini beserta animasinya. Panjang, lebar, dan tingginya masing-masing <b>1 satuan</b>. Kubus seperti ini disebut <b>kubus satuan</b>. Tombol kecil di atas kotak ini: <b>⏮</b> mengulang animasi dari awal, <b>⏸</b> menjeda, dan <b>▶</b> memutarnya lagi. Kalau sudah puas mengamati, mulai misinya.",
        labelLanjut: "Mulai Misi ➜" },
      { adegan: "satu", ulang: true,
        tanya: "<b>Pertanyaan 1 dari 3.</b> Kubus satuan ini rusuknya 1 satuan. Berapa <b>volumenya</b>? (dalam satuan volume)",
        terima: ["1"], cukupNilai: true, tombol: ANGKA,
        benarTeks: "✅ Tepat! Volume 1 kubus satuan = <b>1 satuan volume</b>." },
      { adegan: "dua", ulang: true,
        tanya: "<b>Pertanyaan 2 dari 3.</b> Sekarang ada <b>2 kubus satuan</b>. Berapa volumenya?",
        terima: ["2"], cukupNilai: true, tombol: ANGKA,
        benarTeks: "✅ Tepat! 2 kubus satuan = <b>2 satuan volume</b>." },
      { adegan: "delapan", ulang: true,
        tanya: "<b>Pertanyaan 3 dari 3.</b> <b>8 kubus satuan</b> disusun menjadi 1 kubus besar. Berapa volume kubus besar ini?",
        terima: ["8"], cukupNilai: true, tombol: ANGKA,
        benarTeks: "✅ Tepat! Kubus besar ini volumenya <b>8 satuan volume</b>." },
      { adegan: "delapan",
        info: "<b>Temuanmu:</b> volume sebuah bangun ruang adalah <b>banyaknya kubus satuan</b> yang mengisinya. Bawa temuan ini ke Misi 2!" }
    ]
  };

  // ---------- Pemeriksa jawaban ----------
  const TAMPIL = { V1: "V₁", V2: "V₂", V3: "V₃", La1: "La₁", La2: "La₂", La3: "La₃" };
  const tampilToken = (t) => TAMPIL[t] || t;

  // Ubah teks jawaban kunci ("3×4", "La1×t+...") menjadi token
  function tokenDariTeks(s) {
    return s.match(/La\d?|V\d|\d+|½|[pltx×+]/g).map((t) => (t === "x" ? "×" : t));
  }

  // Bentuk kanonik: jumlah dari perkalian, urutan faktor & suku tidak dipersoalkan.
  // Mengembalikan null bila susunan token tidak sah (mis. "×" di awal).
  function kanonik(tokens) {
    if (!tokens.length) return null;
    const suku = [[]];
    let harusOperand = true;
    for (const t of tokens) {
      const op = t === "×" || t === "+";
      if (op === harusOperand) return null;
      if (t === "+") suku.push([]);
      else if (!op) suku[suku.length - 1].push(t);
      harusOperand = op;
    }
    if (harusOperand) return null;
    return suku.map((f) => f.slice().sort().join("×")).sort().join("+");
  }

  function nilaiAngka(tokens) {
    const k = kanonik(tokens);
    if (!k) return null;
    let total = 0;
    for (const suku of k.split("+")) {
      let hasil = 1;
      for (const f of suku.split("×")) {
        if (f === "½") hasil *= 0.5;
        else if (/^\d+$/.test(f)) hasil *= +f;
        else return null;
      }
      total += hasil;
    }
    return total;
  }

  function periksa(langkah, tokens) {
    const k = kanonik(tokens);
    if (!k) return { status: "format" };
    const kunci = langkah.terima.map((s) => kanonik(tokenDariTeks(s)));
    if (kunci.includes(k)) return { status: "benar" };
    const v = nilaiAngka(tokens);
    const target = langkah.cukupNilai ? nilaiAngka(tokenDariTeks(langkah.terima[0])) : langkah.nilai;
    if (v !== null && target !== undefined && Math.abs(v - target) < 1e-9) {
      return { status: langkah.cukupNilai ? "benar" : "nilaiSaja" };
    }
    return { status: "salah" };
  }

  // ---------- Tampilan ----------
  const CSS = `
  .misi-sheet{font-family:Urbanist,system-ui,sans-serif;position:fixed;left:0;right:0;bottom:0;z-index:2147483000;margin:0 auto;max-width:560px;
    background:var(--card,#13224d);color:var(--text,#f1f5ff);border:1px solid var(--border,#263c7c);border-bottom:0;border-radius:28px 28px 0 0;
    padding:12px 14px calc(14px + env(safe-area-inset-bottom));font-family:inherit;box-shadow:0 -10px 30px rgba(0,0,0,.35);
    max-height:62vh;overflow-y:auto;-webkit-tap-highlight-color:transparent}
  .misi-sheet *{box-sizing:border-box}
  .misi-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px}
  .misi-tag{font-size:11px;font-weight:800;letter-spacing:.6px;color:var(--gold-text,#22d3ee);text-transform:uppercase}
  .misi-mini{background:var(--surface-elevated,#1d3170);color:var(--muted,#9fb3e0);border:0;border-radius:999px;padding:5px 10px;font-size:11.5px;font-weight:800}
  .misi-bar{height:6px;border-radius:6px;background:var(--surface,#0e1a3f);margin-bottom:10px;overflow:hidden}
  .misi-bar>i{display:block;height:100%;background:var(--accent,#22d3ee);transition:width .3s}
  .misi-teks{font-size:14.5px;line-height:1.5;margin:0 0 10px}
  .misi-teks b{color:var(--gold-text,#22d3ee)}
  .misi-layar{min-height:40px;border:1px solid var(--border,#263c7c);border-radius:12px;background:var(--surface,#0e1a3f);padding:6px 12px;
    font-size:19px;font-weight:800;letter-spacing:.5px;display:flex;align-items:center;flex-wrap:wrap;gap:4px;margin-bottom:8px}
  .misi-layar.kosong{color:var(--muted,#9fb3e0);font-size:13px;font-weight:700}
  .misi-pad{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px}
  .misi-pad button{border:0;border-radius:10px;padding:6px 0;min-height:36px;font-size:16px;font-weight:900;background:var(--surface-elevated,#1d3170);color:var(--text,#f1f5ff)}
  .misi-pad button.op{background:var(--surface,#0e1a3f);color:var(--gold-text,#22d3ee);border:1px solid var(--border,#263c7c)}
  .misi-pad button.hapus{background:var(--surface,#0e1a3f);color:var(--danger,#fb7185);border:1px solid var(--border,#263c7c)}
  .misi-pad button:active{transform:scale(.96)}
  .misi-aksi{display:flex;gap:8px}
  .misi-aksi button{flex:1;border:0;border-radius:999px;padding:12px;font-size:15px;font-weight:900}
  .misi-btn-utama{background:var(--accent,#22d3ee);color:var(--accent-ink,#061026)}
  .misi-btn-dua{background:var(--surface-elevated,#1d3170);color:var(--text,#f1f5ff)}
  .misi-umpan{font-size:13px;line-height:1.45;margin-top:8px;padding:8px 10px;border-radius:10px;display:none}
  .misi-umpan.tampil{display:block}
  .misi-umpan.ok{background:rgba(95,211,141,.14);color:var(--success,#34d399)}
  .misi-umpan.no{background:rgba(248,113,113,.13);color:var(--danger,#fb7185)}
  .misi-umpan.info{background:var(--surface,#0e1a3f);color:var(--score-text,#67e8f9)}
  .misi-sheet.mini .misi-isi{display:none}
  .misi-amati{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--score-text,#67e8f9)}
  .misi-amati .dot{width:10px;height:10px;border-radius:50%;background:var(--accent,#22d3ee);animation:misiDenyut 1s infinite}
  @keyframes misiDenyut{50%{opacity:.25}}
  .misi-media{position:fixed;left:0;right:0;margin:0 auto;max-width:560px;z-index:2147483001;display:flex;justify-content:flex-end;gap:6px;
    padding:0 12px;pointer-events:none;transition:bottom .2s ease}
  .misi-media button{pointer-events:auto;width:36px;height:36px;border-radius:50%;border:1px solid var(--border,#263c7c);padding:0;
    display:flex;align-items:center;justify-content:center;font-size:14px;line-height:1;background:var(--card,#13224d);color:var(--text,#f1f5ff);
    box-shadow:0 4px 12px rgba(0,0,0,.35);-webkit-tap-highlight-color:transparent}
  .misi-media button.utama{color:var(--gold-text,#22d3ee);border-color:var(--gold-text,#22d3ee)}
  .misi-media button:active{transform:scale(.92)}
  `;

  function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  let aktif = null;

  /**
   * Mulai misi.
   * @param {object} opsi
   *   idx: 0..3
   *   root: elemen tempat lembar misi dipasang (default document.body; di WebXR pakai root dom-overlay)
   *   player: { putar(namaKlip) => Promise<boolean> }  true bila klip ada dan selesai diputar
   *   onSelesai(idx): dipanggil saat misi tuntas
   *   onKeluar(): dipanggil saat siswa menutup misi
   *   onPushRank(): dipanggil dari tombol di akhir Misi 4
   *   media: { ulang(), setJeda(jeda:boolean), dijeda() => boolean }  opsional; bila ada, tombol kecil
   *          ⏮ dan ⏸/▶ tampil tepat di atas lembar misi dan ikut naik-turun bersamanya
   */
  function mulai(opsi) {
    tutup();
    if (!document.getElementById("misi-css")) {
      const st = el("style"); st.id = "misi-css"; st.textContent = CSS; document.head.appendChild(st);
    }
    const misi = opsi.misi || MISI[opsi.idx];
    const sheet = el("div", "misi-sheet");
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-label", misi.judul);
    // Di WebXR: ketukan pada lembar misi tidak boleh dianggap "taruh objek"
    sheet.addEventListener("beforexrselect", (e) => e.preventDefault());
    (opsi.root || document.body).appendChild(sheet);
    document.body.classList.add("misi-aktif");

    const st = { opsi, misi, sheet, i: -1, salah: 0, tokens: [], hidup: true, media: null };
    if (opsi.media) st.media = buatMedia(st, opsi.root || document.body);
    aktif = st;
    lanjut(st);
  }

  function tutup() {
    if (!aktif) return;
    aktif.hidup = false;
    aktif.sheet.remove();
    if (aktif.media) aktif.media.hapus();
    aktif = null;
    document.body.classList.remove("misi-aktif");
  }

  // Tombol ⏮ ulang & ⏸/▶ jeda-putar animasi, menempel di atas lembar misi
  function buatMedia(st, root) {
    const m = st.opsi.media;
    const bar = el("div", "misi-media");
    const ulang = el("button", "", "⏮");
    ulang.type = "button"; ulang.title = "Ulang animasi"; ulang.setAttribute("aria-label", "Ulang animasi dari awal");
    const pp = el("button", "utama", "⏸");
    pp.type = "button";
    bar.append(ulang, pp);
    [bar, ulang, pp].forEach((b) => b.addEventListener("beforexrselect", (e) => e.preventDefault()));
    const segarkan = () => {
      let j = false;
      try { j = !!m.dijeda(); } catch (e) {}
      pp.textContent = j ? "▶" : "⏸";
      pp.title = j ? "Putar animasi" : "Jeda animasi";
      pp.setAttribute("aria-label", pp.title);
    };
    ulang.onclick = () => { try { m.ulang(); } catch (e) {} segarkan(); };
    pp.onclick = () => { try { m.setJeda(!m.dijeda()); } catch (e) {} segarkan(); };
    root.appendChild(bar);
    const posisi = () => { bar.style.bottom = `${st.sheet.offsetHeight + 8}px`; };
    let ro = null;
    if (window.ResizeObserver) { ro = new ResizeObserver(posisi); ro.observe(st.sheet); }
    posisi();
    segarkan();
    return { segarkan, posisi, hapus() { if (ro) ro.disconnect(); bar.remove(); } };
  }

  function kerangka(st) {
    const { sheet, misi, i } = st;
    sheet.classList.remove("mini");
    sheet.innerHTML = "";
    const head = el("div", "misi-head");
    head.appendChild(el("div", "misi-tag", `${misi.judul} • ${i + 1}/${misi.langkah.length}`));
    const kanan = el("div");
    const mini = el("button", "misi-mini", "Sembunyikan ▾");
    mini.type = "button";
    mini.onclick = () => {
      const m = sheet.classList.toggle("mini");
      mini.textContent = m ? "Tampilkan ▴" : "Sembunyikan ▾";
    };
    // Tidak ada tombol ✕ di lembar misi: siswa keluar lewat tombol di bilah atas layar
    kanan.append(mini);
    head.appendChild(kanan);
    sheet.appendChild(head);
    const bar = el("div", "misi-bar");
    const isi = el("i");
    isi.style.width = `${Math.round(((i + 1) / misi.langkah.length) * 100)}%`;
    bar.appendChild(isi);
    sheet.appendChild(bar);
    const wadah = el("div", "misi-isi");
    sheet.appendChild(wadah);
    return wadah;
  }

  async function lanjut(st) {
    if (!st.hidup) return;
    st.i += 1;
    st.salah = 0;
    st.tokens = [];
    const l = st.misi.langkah[st.i];
    if (!l) {
      simpanTuntas(st.opsi.idx);
      const cb = st.opsi.onSelesai, idx = st.opsi.idx;
      tutup();
      if (cb) cb(idx);
      return;
    }
    if (l.adegan && st.opsi.player && st.opsi.player.adegan) {
      try { st.opsi.player.adegan(l.adegan); } catch (e) {}
    }
    if (st.media) setTimeout(() => { if (st.media) { st.media.segarkan(); st.media.posisi(); } }, 0);
    if (l.anim) return langkahAnim(st, l);
    if (l.tanya) return langkahTanya(st, l);
    return langkahInfo(st, l);
  }

  async function langkahAnim(st, l) {
    const w = kerangka(st);
    const baris = el("div", "misi-amati", '<span class="dot"></span><span>Amati animasinya...</span>');
    w.appendChild(baris);
    const aksi = el("div", "misi-aksi");
    aksi.style.marginTop = "10px";
    const lewat = el("button", "misi-btn-dua", "Lewati ➜");
    lewat.type = "button";
    aksi.appendChild(lewat);
    w.appendChild(aksi);
    // Sembunyikan lembar agar objek terlihat penuh selama animasi
    st.sheet.classList.add("mini");
    const idxSaatIni = st.i;
    const selesai = () => { if (st.hidup && st.i === idxSaatIni) lanjut(st); };
    lewat.onclick = selesai;
    let ada = false;
    try { ada = await st.opsi.player.putar(l.anim); } catch (e) { ada = false; }
    selesai();
    return ada;
  }

  function langkahInfo(st, l) {
    const w = kerangka(st);
    w.appendChild(el("p", "misi-teks", l.info));
    const aksi = el("div", "misi-aksi");
    if (l.akhir && st.opsi.onPushRank) {
      const pr = el("button", "misi-btn-utama", "⚔️ Ke Push Rank");
      pr.type = "button";
      pr.onclick = () => { simpanTuntas(st.opsi.idx); const cb = st.opsi.onPushRank; tutup(); cb(); };
      aksi.appendChild(pr);
    }
    const b = el("button", l.akhir && st.opsi.onPushRank ? "misi-btn-dua" : "misi-btn-utama",
      l.labelLanjut || (st.i === st.misi.langkah.length - 1 ? "Selesai ✓" : "Lanjut ➜"));
    b.type = "button";
    b.onclick = () => lanjut(st);
    aksi.appendChild(b);
    w.appendChild(aksi);
  }

  function langkahTanya(st, l) {
    const w = kerangka(st);
    w.appendChild(el("p", "misi-teks", l.tanya));
    const layar = el("div", "misi-layar");
    w.appendChild(layar);
    const pad = el("div", "misi-pad");
    const tombol = l.tombol.concat(["⌫"]);
    tombol.forEach((t) => {
      const b = el("button", t === "⌫" ? "hapus" : (t === "×" || t === "+") ? "op" : "", tampilToken(t));
      b.type = "button";
      b.onclick = () => ketik(t);
      if (t === "⌫") b.style.gridColumn = `span ${4 - (l.tombol.length % 4)}`;
      pad.appendChild(b);
    });
    w.appendChild(pad);
    const aksi = el("div", "misi-aksi");
    const cek = el("button", "misi-btn-utama", "Cek Jawaban");
    cek.type = "button";
    aksi.appendChild(cek);
    w.appendChild(aksi);
    const umpan = el("div", "misi-umpan");
    w.appendChild(umpan);

    function gambar() {
      layar.classList.toggle("kosong", !st.tokens.length);
      layar.textContent = st.tokens.length ? st.tokens.map(tampilToken).join(" ") : "Ketuk tombol di bawah untuk menulis jawaban";
    }
    function ketik(t) {
      if (t === "⌫") st.tokens.pop();
      else {
        const akhir = st.tokens[st.tokens.length - 1];
        if (/^\d$/.test(t) && akhir && /^\d+$/.test(akhir) && akhir.length < 3) st.tokens[st.tokens.length - 1] = akhir + t;
        else if (st.tokens.length < 16) st.tokens.push(t);
      }
      gambar();
    }
    function pesan(kelas, html) {
      umpan.className = `misi-umpan tampil ${kelas}`;
      umpan.innerHTML = html;
      // Pastikan umpan balik terlihat walau lembar misi bergulir
      try { umpan.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
    }
    cek.onclick = () => {
      const h = periksa(l, st.tokens);
      if (h.status === "benar") {
        pesan("ok", l.benarTeks || "✅ Tepat sekali!");
        pad.querySelectorAll("button").forEach((b) => (b.disabled = true));
        cek.textContent = "Lanjut ➜";
        cek.onclick = () => lanjut(st);
        if (navigator.vibrate) { try { navigator.vibrate(30); } catch (e) {} }
        return;
      }
      if (h.status === "format") { pesan("info", "Jawabanmu belum lengkap. Pastikan tidak diawali atau diakhiri tanda × atau +."); return; }
      if (h.status === "nilaiSaja") { pesan("info", `Hasilnya memang ${l.nilai}! Sekarang tuliskan <b>cara menghitungnya</b> memakai tanda ×, tanpa membilang satu per satu.`); return; }
      st.salah += 1;
      if (l.ulang) {
        pesan("no", "❌ Belum tepat. Amati lagi objeknya, lalu coba lagi.");
        st.tokens = []; gambar();
        return;
      }
      const p = l.petunjuk || [];
      if (st.salah <= p.length) {
        pesan("no", `Belum tepat. 💡 Petunjuk: ${p[st.salah - 1]}`);
      } else {
        const kunci = tokenDariTeks(l.terima[0]).map(tampilToken).join(" ");
        pesan("info", `Jawaban yang diharapkan: <b>${kunci}</b>. Pahami alasannya, lalu lanjutkan.`);
        cek.textContent = "Lanjut ➜";
        cek.onclick = () => lanjut(st);
      }
    };
    gambar();
  }

  // ---------- Kemajuan (hanya di perangkat ini, tanpa nilai) ----------
  const KEY = "PRISMA_LEGENDS_MISI_TUNTAS";
  function bacaTuntas() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  // Misi berurutan: misi ke-idx terbuka bila misi sebelumnya sudah tuntas
  function terbuka(idx) { return idx <= 0 || bacaTuntas().includes(idx - 1); }
  function simpanTuntas(idx) {
    const t = bacaTuntas();
    if (!t.includes(idx)) { t.push(idx); try { localStorage.setItem(KEY, JSON.stringify(t)); } catch (e) {} }
  }

  // ---------- Pemutar animasi siap pakai ----------
  // Untuk three.js AnimationMixer (Meja AR & A-Frame/MindAR).
  // opsi: { mixer, clips, onMode(misi:boolean) }  onMode dipanggil saat beralih dari putar-bawaan ke putar-per-klip
  function pemutarMixer(getMixer, getClips) {
    return {
      putar(nama) {
        const mixer = getMixer(), clips = getClips() || [];
        const clip = clips.find((c) => c.name === nama);
        if (!mixer || !clip) return Promise.resolve(false);
        mixer.stopAllAction();
        const a = mixer.clipAction(clip);
        a.reset();
        a.setLoop(2200 /* THREE.LoopOnce */, 1);
        a.clampWhenFinished = true;
        a.play();
        return new Promise((res) => {
          const f = (e) => { if (e.action === a) { mixer.removeEventListener("finished", f); res(true); } };
          mixer.addEventListener("finished", f);
        });
      }
    };
  }

  // Untuk <model-viewer>
  function pemutarModelViewer(viewer) {
    return {
      putar(nama) {
        const daftar = viewer.availableAnimations || [];
        if (!daftar.includes(nama)) return Promise.resolve(false);
        return new Promise((res) => {
          const f = () => { viewer.removeEventListener("finished", f); res(true); };
          viewer.addEventListener("finished", f);
          viewer.animationName = nama;
          viewer.currentTime = 0;
          viewer.play({ repetitions: 1, pingpong: false });
        });
      }
    };
  }

  window.Misi = {
    DATA: MISI, MISI1_TANPA_LKPD, mulai, tutup, bacaTuntas, terbuka,
    aktif: () => !!aktif,
    pemutarMixer, pemutarModelViewer,
    _uji: { kanonik, periksa, tokenDariTeks, nilaiAngka }
  };
})();
