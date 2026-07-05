/* ============================================================================
   KPSS ÇİFTLİĞİ — Tüm oyun dengesi ve veri katmanı
   ========================================================================== */

export const CONFIG = {
  baseAltin: 10,
  baseXP: 15,
  xpKatsayi: 100, // gerekliXP = seviye * xpKatsayi

  dersCarpani: {
    matematik: 2,
    turkce: 1.5,
    tarih: 1.5,
    cografya: 1.5,
    genelkultur: 1.5,
  },

  dersler: [
    { id: "matematik", ad: "Matematik", emoji: "➗", not: "Geometri dahil", renk: "#ef4444" },
    { id: "turkce", ad: "Türkçe", emoji: "📖", not: "", renk: "#3b82f6" },
    { id: "tarih", ad: "Tarih", emoji: "🏛️", not: "", renk: "#a16207" },
    { id: "cografya", ad: "Coğrafya", emoji: "🗺️", not: "", renk: "#059669" },
    { id: "genelkultur", ad: "Genel Kültür", emoji: "🌍", not: "Vatandaşlık, Güncel", renk: "#7c3aed" },
  ],

  // Tohumlar — süreler DAKİKA cinsinden
  tohumlar: [
    { id: "havuc", ad: "Havuç", emoji: "🥕", maliyet: 20, sureDk: 15, gelir: 40, unlockLevel: 1, fide: "🌱", filiz: "🌿", olgun: "🥕" },
    { id: "misir", ad: "Mısır", emoji: "🌽", maliyet: 60, sureDk: 60, gelir: 130, unlockLevel: 2, fide: "🌱", filiz: "🌿", olgun: "🌽" },
    { id: "cilek", ad: "Çilek", emoji: "🍓", maliyet: 100, sureDk: 120, gelir: 240, unlockLevel: 4, fide: "🌱", filiz: "🌿", olgun: "🍓" },
    { id: "domates", ad: "Domates", emoji: "🍅", maliyet: 150, sureDk: 150, gelir: 360, unlockLevel: 5, fide: "🌱", filiz: "🌿", olgun: "🍅" },
    { id: "karpuz", ad: "Karpuz", emoji: "🍉", maliyet: 200, sureDk: 180, gelir: 520, unlockLevel: 6, fide: "🌱", filiz: "🌿", olgun: "🍉" },
    { id: "gul", ad: "Gül / Ağaç", emoji: "🌳", maliyet: 250, sureDk: 210, gelir: 600, unlockLevel: 7, fide: "🌱", filiz: "🌲", olgun: "🌳" },
  ],

  // Tarla boyutu (sabit 30×30)
  gridSeviye: [
    { minSeviye: 1, size: 30 },
  ],
};

/* ---------------------------------------------------------------------------
   50 SATIN ALINABİLİR SÜS ÖĞESİ
   kategori: hayvan | agac | cicek | yapi | doga
   olcek: sprite büyüklük çarpanı (yapılar daha büyük)
   ------------------------------------------------------------------------- */
export const DEKORLAR = [
  // — Hayvanlar (12)
  { id: "inek", ad: "İnek", emoji: "🐄", maliyet: 120, unlockLevel: 1, kategori: "hayvan", olcek: 1.05 },
  { id: "koyun", ad: "Koyun", emoji: "🐑", maliyet: 100, unlockLevel: 1, kategori: "hayvan", olcek: 1 },
  { id: "tavuk", ad: "Tavuk", emoji: "🐔", maliyet: 60, unlockLevel: 1, kategori: "hayvan", olcek: 0.85 },
  { id: "horoz", ad: "Horoz", emoji: "🐓", maliyet: 70, unlockLevel: 2, kategori: "hayvan", olcek: 0.9 },
  { id: "domuz", ad: "Domuz", emoji: "🐖", maliyet: 110, unlockLevel: 2, kategori: "hayvan", olcek: 1 },
  { id: "ordek", ad: "Ördek", emoji: "🦆", maliyet: 80, unlockLevel: 2, kategori: "hayvan", olcek: 0.85 },
  { id: "tavsan", ad: "Tavşan", emoji: "🐇", maliyet: 90, unlockLevel: 3, kategori: "hayvan", olcek: 0.85 },
  { id: "keci", ad: "Keçi", emoji: "🐐", maliyet: 130, unlockLevel: 3, kategori: "hayvan", olcek: 1 },
  { id: "hindi", ad: "Hindi", emoji: "🦃", maliyet: 140, unlockLevel: 4, kategori: "hayvan", olcek: 1 },
  { id: "at", ad: "At", emoji: "🐴", maliyet: 260, unlockLevel: 5, kategori: "hayvan", olcek: 1.1 },
  { id: "kaz", ad: "Kaz", emoji: "🦢", maliyet: 160, unlockLevel: 5, kategori: "hayvan", olcek: 1 },
  { id: "arikovani", ad: "Arı Kovanı", emoji: "🐝", maliyet: 200, unlockLevel: 6, kategori: "hayvan", olcek: 0.9 },

  // — Ağaç & Bitki (10)
  { id: "agac", ad: "Meşe Ağacı", emoji: "🌳", maliyet: 150, unlockLevel: 1, kategori: "agac", olcek: 1.3 },
  { id: "cam", ad: "Çam Ağacı", emoji: "🌲", maliyet: 150, unlockLevel: 2, kategori: "agac", olcek: 1.3 },
  { id: "cali", ad: "Çalı", emoji: "🌿", maliyet: 40, unlockLevel: 1, kategori: "agac", olcek: 0.9 },
  { id: "bugday", ad: "Buğday Demeti", emoji: "🌾", maliyet: 60, unlockLevel: 1, kategori: "agac", olcek: 1 },
  { id: "mantar", ad: "Mantar", emoji: "🍄", maliyet: 70, unlockLevel: 2, kategori: "agac", olcek: 0.8 },
  { id: "kaktus", ad: "Kaktüs", emoji: "🌵", maliyet: 90, unlockLevel: 3, kategori: "agac", olcek: 1.1 },
  { id: "yonca", ad: "Dört Yaprak", emoji: "🍀", maliyet: 50, unlockLevel: 2, kategori: "agac", olcek: 0.8 },
  { id: "bambu", ad: "Bambu", emoji: "🎋", maliyet: 180, unlockLevel: 4, kategori: "agac", olcek: 1.2 },
  { id: "palmiye", ad: "Palmiye", emoji: "🌴", maliyet: 220, unlockLevel: 4, kategori: "agac", olcek: 1.3 },
  { id: "elmaagaci", ad: "Elma Ağacı", emoji: "🍎", maliyet: 300, unlockLevel: 5, kategori: "agac", olcek: 1.2 },

  // — Çiçekler (8)
  { id: "aycicegi", ad: "Ayçiçeği", emoji: "🌻", maliyet: 60, unlockLevel: 1, kategori: "cicek", olcek: 1 },
  { id: "papatya", ad: "Papatya", emoji: "🌼", maliyet: 55, unlockLevel: 1, kategori: "cicek", olcek: 0.85 },
  { id: "gulcicek", ad: "Gül", emoji: "🌹", maliyet: 80, unlockLevel: 2, kategori: "cicek", olcek: 0.9 },
  { id: "lale", ad: "Lale", emoji: "🌷", maliyet: 70, unlockLevel: 2, kategori: "cicek", olcek: 0.85 },
  { id: "saksi", ad: "Saksı Çiçeği", emoji: "🪴", maliyet: 65, unlockLevel: 2, kategori: "cicek", olcek: 0.95 },
  { id: "sakura", ad: "Sakura", emoji: "🌸", maliyet: 120, unlockLevel: 3, kategori: "cicek", olcek: 0.9 },
  { id: "hibiskus", ad: "Hibiskus", emoji: "🌺", maliyet: 110, unlockLevel: 3, kategori: "cicek", olcek: 0.9 },
  { id: "buket", ad: "Çiçek Buketi", emoji: "💐", maliyet: 140, unlockLevel: 4, kategori: "cicek", olcek: 0.95 },

  // — Yapılar (12)
  { id: "cit", ad: "Beyaz Çit", emoji: "🚧", maliyet: 40, unlockLevel: 1, kategori: "yapi", olcek: 0.9 },
  { id: "tabela", ad: "Tabela", emoji: "🪧", maliyet: 50, unlockLevel: 2, kategori: "yapi", olcek: 0.9 },
  { id: "korkuluk", ad: "Korkuluk", emoji: "🎃", maliyet: 120, unlockLevel: 3, kategori: "yapi", olcek: 1 },
  { id: "postakutusu", ad: "Posta Kutusu", emoji: "📮", maliyet: 80, unlockLevel: 3, kategori: "yapi", olcek: 0.9 },
  { id: "traktor", ad: "Traktör", emoji: "🚜", maliyet: 250, unlockLevel: 3, kategori: "yapi", olcek: 1.2 },
  { id: "cadir", ad: "Çadır", emoji: "⛺", maliyet: 200, unlockLevel: 4, kategori: "yapi", olcek: 1.2 },
  { id: "fener", ad: "Fener", emoji: "🏮", maliyet: 150, unlockLevel: 4, kategori: "yapi", olcek: 1 },
  { id: "cesme", ad: "Çeşme", emoji: "⛲", maliyet: 300, unlockLevel: 5, kategori: "yapi", olcek: 1.25 },
  { id: "ahir", ad: "Küçük Ahır", emoji: "🛖", maliyet: 450, unlockLevel: 6, kategori: "yapi", olcek: 1.4 },
  { id: "kulube", ad: "Kulübe", emoji: "🏡", maliyet: 400, unlockLevel: 6, kategori: "yapi", olcek: 1.4 },
  { id: "ev", ad: "Çiftlik Evi", emoji: "🏠", maliyet: 550, unlockLevel: 7, kategori: "yapi", olcek: 1.45 },
  { id: "kule", ad: "Su Kulesi", emoji: "🗼", maliyet: 350, unlockLevel: 6, kategori: "yapi", olcek: 1.4 },

  // — Doğa & Süs (8)
  { id: "kaya", ad: "Kaya", emoji: "🪨", maliyet: 40, unlockLevel: 1, kategori: "doga", olcek: 0.95 },
  { id: "kutuk", ad: "Kütük", emoji: "🪵", maliyet: 45, unlockLevel: 2, kategori: "doga", olcek: 0.9 },
  { id: "nilufer", ad: "Nilüfer Göleti", emoji: "🪷", maliyet: 130, unlockLevel: 4, kategori: "doga", olcek: 1 },
  { id: "kampatesi", ad: "Kamp Ateşi", emoji: "🔥", maliyet: 90, unlockLevel: 3, kategori: "doga", olcek: 0.95 },
  { id: "flamingo", ad: "Flamingo", emoji: "🦩", maliyet: 170, unlockLevel: 5, kategori: "doga", olcek: 1.05 },
  { id: "karadam", ad: "Kardan Adam", emoji: "⛄", maliyet: 100, unlockLevel: 3, kategori: "doga", olcek: 1 },
  { id: "gokkusagi", ad: "Gökkuşağı", emoji: "🌈", maliyet: 250, unlockLevel: 6, kategori: "doga", olcek: 1.3 },
  { id: "yildiz", ad: "Dilek Yıldızı", emoji: "🌟", maliyet: 300, unlockLevel: 7, kategori: "doga", olcek: 1 },
];

export const DEKOR_KATEGORI = [
  { id: "hepsi", ad: "Tümü", emoji: "🛒" },
  { id: "hayvan", ad: "Hayvanlar", emoji: "🐄" },
  { id: "agac", ad: "Ağaçlar", emoji: "🌳" },
  { id: "cicek", ad: "Çiçekler", emoji: "🌻" },
  { id: "yapi", ad: "Yapılar", emoji: "🏠" },
  { id: "doga", ad: "Doğa", emoji: "🪨" },
];

/* ---------------------------------------------------------------------------
   Yardımcılar
   ------------------------------------------------------------------------- */
export const bugunStr = () => new Date().toISOString().slice(0, 10);
export const gerekliXP = (seviye) => seviye * CONFIG.xpKatsayi;

export const gridSizeForLevel = (seviye) => {
  let size = CONFIG.gridSeviye[0].size;
  for (const g of CONFIG.gridSeviye) if (seviye >= g.minSeviye) size = g.size;
  return size;
};

export const bosPlot = () => ({ durum: "bos", tohum: null, ekimZamani: null, dekor: null });

export const makePlots = (size, eski = []) => {
  const yeni = [];
  const eskiSize = Math.sqrt(eski.length) | 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (r < eskiSize && c < eskiSize) yeni.push(eski[r * eskiSize + c]);
      else yeni.push(bosPlot());
    }
  }
  return yeni;
};

export const tohumBul = (id) => CONFIG.tohumlar.find((t) => t.id === id);
export const dekorBul = (id) => DEKORLAR.find((d) => d.id === id);
