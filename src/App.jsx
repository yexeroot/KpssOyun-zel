import React, { useReducer, useEffect, useRef, useState, useCallback, useLayoutEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CONFIG, DEKORLAR, DEKOR_KATEGORI,
  bugunStr, gerekliXP, tohumBul, dekorBul,
  gridSizeForLevel, makePlots,
} from "./config.js";
import { reducer, initialState, STORAGE_KEY } from "./game.js";
import { Sprite, Homestead, ekinSpriteId } from "./Sprites.jsx";

/* İzometrik karo ölçüleri */
const TW = 64;          // karo genişliği
const TH = 32;          // karo yüksekliği (2:1)
const TOP_PAD = 64;     // sprite başlık boşluğu
const BOTTOM_PAD = 28;

/* ============================================================================
   İZOMETRİK TARLA
   ========================================================================== */
const MIN_ZOOM = 0.6, MAX_ZOOM = 5;

function IsoBoard({ state, now, onTile, seciliIndex, mod }) {
  const gridSize = state.gridSize;
  const boardW = gridSize * TW;
  const boardH = gridSize * TH + TOP_PAD + BOTTOM_PAD;

  const viewRef = useRef(null);
  const [fitScale, setFitScale] = useState(1); // tarlayı ekrana sığdıran taban ölçek
  const [zoom, setZoom] = useState(1);         // kullanıcı yakınlaştırması
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const effScale = fitScale * zoom;
  const viewportH = boardH * fitScale;

  // güncel değerleri closure'lardan bağımsız oku
  const R = useRef({});
  R.current = { fitScale, zoom, pan, effScale, viewportH, boardW, boardH };

  // ekrana sığdır
  useLayoutEffect(() => {
    const olcekle = () => {
      if (!viewRef.current) return;
      const w = viewRef.current.clientWidth;
      setFitScale(Math.min(1.15, w / boardW));
    };
    olcekle();
    window.addEventListener("resize", olcekle);
    return () => window.removeEventListener("resize", olcekle);
  }, [boardW]);

  const clampZoom = (z) => Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, z));

  // pan'ı tarla ekrandan tamamen kaçmayacak şekilde sınırla / ortala
  const clampPan = (p, eff) => {
    const vw = viewRef.current?.clientWidth ?? boardW * eff;
    const vh = R.current.viewportH;
    const bw = boardW * eff, bh = boardH * eff;
    let x = p.x, y = p.y;
    x = bw <= vw ? (vw - bw) / 2 : Math.max(vw - bw, Math.min(0, x));
    y = bh <= vh ? (vh - bh) / 2 : Math.max(vh - bh, Math.min(0, y));
    return { x, y };
  };

  // bir noktaya (viewport pikseli) doğru yakınlaştır
  const zoomTo = (yeniZoom, ox, oy) => {
    const { zoom: z, pan: p, fitScale: fs } = R.current;
    const nz = clampZoom(yeniZoom);
    if (nz === z) return;
    const oran = nz / z;
    const np = { x: ox - (ox - p.x) * oran, y: oy - (oy - p.y) * oran };
    setZoom(nz);
    setPan(clampPan(np, fs * nz));
  };

  // butonlar: viewport merkezine göre
  const zoomButon = (factor) => {
    const vw = viewRef.current?.clientWidth ?? 0;
    zoomTo(R.current.zoom * factor, vw / 2, R.current.viewportH / 2);
  };
  const zoomSifirla = () => { setZoom(1); setPan({ x: 0, y: 0 }); };

  // fare tekerleği ile zoom (native, passive:false — sayfayı kaydırmasın)
  useLayoutEffect(() => {
    const el = viewRef.current;
    if (!el) return;
    const onWheel = (e) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      zoomTo(R.current.zoom * factor, e.clientX - rect.left, e.clientY - rect.top);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  // sürükle-kaydır (pan)
  const dragRef = useRef(null);
  const movedRef = useRef(false);
  const onPointerDown = (e) => {
    dragRef.current = { sx: e.clientX, sy: e.clientY, px: R.current.pan.x, py: R.current.pan.y };
    movedRef.current = false;
  };
  const onPointerMove = (e) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
    if (!movedRef.current && Math.hypot(dx, dy) > 5) { movedRef.current = true; setDragging(true); }
    if (movedRef.current) setPan(clampPan({ x: d.px + dx, y: d.py + dy }, R.current.effScale));
  };
  const onPointerUp = () => { dragRef.current = null; setDragging(false); };

  // tıklama: sürüklendiyse yut
  const tileGuard = (i) => {
    if (movedRef.current) { movedRef.current = false; return; }
    onTile(i);
  };

  const merkez = (r, c) => {
    const cx = (c - r) * (TW / 2) + boardW / 2;
    const cy = (c + r) * (TH / 2) + TOP_PAD;
    return { cx, cy };
  };

  return (
    <div className="relative w-full select-none">
      {/* Zoom kontrolleri */}
      <div className="absolute right-2 top-2 z-[60] flex flex-col gap-1.5">
        <button onClick={() => zoomButon(1.25)} className="w-9 h-9 rounded-full bg-white/95 shadow-lg ring-1 ring-black/10 text-emerald-800 text-xl font-black active:scale-95 flex items-center justify-center">＋</button>
        <button onClick={() => zoomButon(0.8)} className="w-9 h-9 rounded-full bg-white/95 shadow-lg ring-1 ring-black/10 text-emerald-800 text-xl font-black active:scale-95 flex items-center justify-center">－</button>
        <button onClick={zoomSifirla} title="Sığdır" className="w-9 h-9 rounded-full bg-white/95 shadow-lg ring-1 ring-black/10 text-emerald-800 text-base active:scale-95 flex items-center justify-center">⤢</button>
      </div>

      <div
        ref={viewRef}
        className="relative overflow-hidden rounded-2xl touch-none"
        style={{ width: "100%", height: viewportH, cursor: dragging ? "grabbing" : "grab" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <div
          className="absolute top-0 left-0"
          style={{ width: boardW, height: boardH, transform: `translate(${pan.x}px, ${pan.y}px) scale(${effScale})`, transformOrigin: "top left" }}
        >
          {/* Zemin karoları (elmas) */}
          {state.plots.map((plot, i) => {
            const r = Math.floor(i / gridSize);
            const c = i % gridSize;
            const { cx, cy } = merkez(r, c);
            const toprak = plot.durum === "surulmus" || plot.durum === "ekili";
            const secili = seciliIndex === i;
            return (
              <button
                key={"g" + i}
                onClick={() => tileGuard(i)}
                className="absolute transition-[filter] hover:brightness-105 focus:outline-none"
                style={{
                  left: cx - TW / 2,
                  top: cy - TH / 2,
                  width: TW,
                  height: TH,
                  zIndex: r + c,
                  clipPath: "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)",
                  background: toprak
                    ? "linear-gradient(180deg,#a9702f 0%,#8a5a22 60%,#6f4718 100%)"
                    : ((r + c) % 2 === 0
                        ? "linear-gradient(180deg,#8fd35a 0%,#6cbf3f 100%)"
                        : "linear-gradient(180deg,#84cc50 0%,#63b537 100%)"),
                  boxShadow: secili
                    ? "inset 0 0 0 2px #fde047, 0 0 10px 2px rgba(253,224,71,.7)"
                    : "inset 0 -2px 4px rgba(0,0,0,.18), inset 0 1px 2px rgba(255,255,255,.25)",
                }}
              >
                {/* sürülmüş toprak çizgileri */}
                {toprak && (
                  <span
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(90deg, rgba(0,0,0,.12) 0 2px, transparent 2px 8px)",
                      clipPath: "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)",
                    }}
                  />
                )}
              </button>
            );
          })}

          {/* Sprite katmanı — ekin + sabit dekor (hayvanlar hariç), pointer-events yok */}
          {state.plots.map((plot, i) => {
            const r = Math.floor(i / gridSize);
            const c = i % gridSize;
            const { cx, cy } = merkez(r, c);
            let spriteId = null;
            let olcek = 1;
            let hasat = false;

            if (plot.durum === "ekili") {
              const t = tohumBul(plot.tohum);
              const oran = (now - plot.ekimZamani) / 60000 / t.sureDk;
              if (oran >= 1) { spriteId = ekinSpriteId(t.id, "olgun"); hasat = true; olcek = 1; }
              else if (oran >= 0.5) { spriteId = ekinSpriteId(t.id, "filiz"); olcek = 0.8; }
              else { spriteId = ekinSpriteId(t.id, "fide"); olcek = 0.6; }
            } else if (plot.durum === "dekor") {
              const d = dekorBul(plot.dekor);
              if (d?.kategori === "hayvan") return null; // hayvanlar gezinme katmanında
              spriteId = plot.dekor;
              olcek = d?.olcek ?? 1;
            }

            if (!spriteId) return null;
            const box = TW * 0.92 * olcek;
            return (
              <div
                key={"s" + i}
                className="absolute pointer-events-none select-none"
                style={{
                  left: cx,
                  top: cy + 6,
                  width: box,
                  height: box,
                  transform: "translate(-50%, -88%)",
                  zIndex: 500 + r + c,
                  filter: "drop-shadow(0 4px 3px rgba(0,0,0,.3))",
                }}
              >
                <motion.div
                  className={hasat ? "animate-[cropBounce_1.1s_ease-in-out_infinite]" : ""}
                  style={{ width: "100%", height: "100%" }}
                  initial={{ scale: 0, y: -8 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 16 }}
                >
                  <Sprite id={spriteId} />
                </motion.div>
                {hasat && (
                  <span
                    className="absolute -top-1 left-1/2 -translate-x-1/2 animate-[cropBounce_.8s_ease-in-out_infinite]"
                    style={{ fontSize: box * 0.34 }}
                  >
                    ✨
                  </span>
                )}
                {plot.durum === "ekili" && !hasat && (
                  <span
                    className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-bold text-white bg-black/45 rounded px-1"
                    style={{ top: "100%", fontSize: 11 }}
                  >
                    {(() => {
                      const t = tohumBul(plot.tohum);
                      const kalan = Math.max(0, t.sureDk - (now - plot.ekimZamani) / 60000);
                      if (kalan >= 60) return `${Math.ceil(kalan / 60)}sa`;
                      if (kalan >= 1) return `${Math.ceil(kalan)}dk`;
                      return `${Math.ceil(kalan * 60)}sn`;
                    })()}
                  </span>
                )}
              </div>
            );
          })}

          {/* Gezinen hayvanlar — tarlada rastgele dolaşırlar */}
          <WanderingAnimals
            plots={state.plots}
            gridSize={gridSize}
            boardW={boardW}
            mod={mod}
          />

          {/* Homestead — çiftlik evi & çiftçi (dekoratif, tıklanamaz) */}
          <div
            className="absolute pointer-events-none select-none"
            style={{ left: boardW / 2, top: 0, width: 200, height: 90, transform: "translateX(-50%)", zIndex: 480, filter: "drop-shadow(0 5px 4px rgba(0,0,0,.28))" }}
          >
            <Homestead />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   GEZİNEN HAYVANLAR
   Canlılar bir kareye sabitlenmez; tarlada rastgele yürür.
   Düzenle modunda evlerine döner ki toplanabilsinler.
   ========================================================================== */
function WanderingAnimals({ plots, gridSize, boardW, mod }) {
  const boardWRef = useRef(boardW);
  boardWRef.current = boardW;
  const gridRef = useRef(gridSize);
  gridRef.current = gridSize;
  const modRef = useRef(mod);
  modRef.current = mod;

  // karo merkezini piksel olarak verir
  const merkez = useCallback((r, c) => ({
    cx: (c - r) * (TW / 2) + boardWRef.current / 2,
    cy: (c + r) * (TH / 2) + TOP_PAD,
  }), []);

  // aktif hayvan listesi (kare index'ine bağlı)
  const animals = [];
  plots.forEach((plot, i) => {
    if (plot.durum !== "dekor") return;
    const d = dekorBul(plot.dekor);
    if (d?.kategori !== "hayvan") return;
    animals.push({
      key: "a" + i,
      index: i,
      dekorId: plot.dekor,
      olcek: d.olcek ?? 1,
      r: Math.floor(i / gridSize),
      c: i % gridSize,
    });
  });

  const [roster, setRoster] = useState([]);
  const stateRef = useRef(new Map()); // key -> {x,y,tx,ty,dir,bekle,el}
  const rafRef = useRef(0);

  // roster senkronu (yeni hayvan ekle / gideni sil)
  const imza = animals.map((a) => a.key + ":" + a.dekorId + ":" + a.r + "," + a.c).join("|");
  useEffect(() => {
    const m = stateRef.current;
    const gorulen = new Set();
    animals.forEach((a) => {
      gorulen.add(a.key);
      const ev = merkez(a.r, a.c);
      if (!m.has(a.key)) {
        m.set(a.key, {
          x: ev.cx, y: ev.cy, tx: ev.cx, ty: ev.cy,
          dir: Math.random() > 0.5 ? 1 : -1, bekle: Math.random() * 1500,
          hx: ev.cx, hy: ev.cy, el: null,
        });
      } else {
        const s = m.get(a.key);
        s.hx = ev.cx; s.hy = ev.cy; // ev karesi güncel
      }
    });
    for (const k of [...m.keys()]) if (!gorulen.has(k)) m.delete(k);
    setRoster(animals.map((a) => {
      const ev = merkez(a.r, a.c);
      return { key: a.key, dekorId: a.dekorId, olcek: a.olcek, x: ev.cx, y: ev.cy };
    }));
  }, [imza, merkez]);

  // yeni rastgele hedef seç (çim/diamond içinde)
  const yeniHedef = useCallback((s) => {
    const g = gridRef.current;
    const rr = Math.floor(Math.random() * g);
    const cc = Math.floor(Math.random() * g);
    const p = merkez(rr, cc);
    s.tx = p.cx; s.ty = p.cy;
  }, [merkez]);

  // animasyon döngüsü
  useEffect(() => {
    let onceki = performance.now();
    const tik = (t) => {
      const dt = Math.min(50, t - onceki) / 1000;
      onceki = t;
      const duzenle = modRef.current === "duzenle";
      stateRef.current.forEach((s) => {
        // düzenle modunda eve dön ve dur
        const hedefX = duzenle ? s.hx : s.tx;
        const hedefY = duzenle ? s.hy : s.ty;
        const dx = hedefX - s.x;
        const dy = hedefY - s.y;
        const mesafe = Math.hypot(dx, dy);

        if (mesafe < 1.5) {
          if (!duzenle) {
            if (s.bekle > 0) s.bekle -= dt * 1000;
            else { yeniHedef(s); s.bekle = 600 + Math.random() * 2600; }
          }
        } else {
          const hiz = 26 * dt; // px/s
          const adim = Math.min(hiz, mesafe);
          s.x += (dx / mesafe) * adim;
          s.y += (dy / mesafe) * adim;
          if (Math.abs(dx) > 0.5) s.dir = dx > 0 ? 1 : -1;
        }

        if (s.el) {
          s.el.style.transform =
            `translate3d(${s.x}px, ${s.y}px, 0) translate(-50%, -90%)`;
          s.el.style.zIndex = String(500 + Math.round(s.y));
          const ic = s.el.firstChild;
          if (ic) ic.style.transform = `scaleX(${s.dir})`;
        }
      });
      rafRef.current = requestAnimationFrame(tik);
    };
    rafRef.current = requestAnimationFrame(tik);
    return () => cancelAnimationFrame(rafRef.current);
  }, [yeniHedef]);

  return (
    <>
      {roster.map((a) => {
        const box = TW * 0.82 * (a.olcek ?? 1);
        return (
          <div
            key={a.key}
            ref={(el) => { const s = stateRef.current.get(a.key); if (s) s.el = el; }}
            className="absolute pointer-events-none select-none"
            style={{
              left: 0, top: 0, width: box, height: box,
              transform: `translate3d(${a.x}px, ${a.y}px, 0) translate(-50%, -90%)`,
              zIndex: 500 + Math.round(a.y ?? 0),
              willChange: "transform",
              filter: "drop-shadow(0 4px 3px rgba(0,0,0,.3))",
            }}
          >
            {/* firstChild = yön (scaleX, JS ile) → içeride zıplama animasyonu */}
            <div style={{ width: "100%", height: "100%" }}>
              <div className="animate-[hayvanZipla_1.4s_ease-in-out_infinite]" style={{ width: "100%", height: "100%" }}>
                <Sprite id={a.dekorId} />
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

/* ============================================================================
   Yardımcı UI parçaları
   ========================================================================== */
function XPBar({ xp, seviye }) {
  const need = gerekliXP(seviye);
  const pct = Math.min(100, (xp / need) * 100);
  return (
    <div className="w-full">
      <div className="flex justify-between text-[11px] font-bold text-white/90 mb-0.5">
        <span>Seviye {seviye}</span>
        <span>{xp} / {need} XP</span>
      </div>
      <div className="h-3 rounded-full bg-black/25 overflow-hidden ring-1 ring-white/30">
        <div className="h-full bg-gradient-to-r from-yellow-300 to-amber-400 transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Sheet({ open, onClose, title, children }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 z-[70]"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-x-0 bottom-0 z-[71] bg-gradient-to-b from-white to-emerald-50 rounded-t-3xl shadow-2xl max-h-[78vh] flex flex-col"
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
          >
            <div className="p-3 border-b border-black/5 flex items-center justify-between shrink-0">
              <h3 className="font-black text-lg text-emerald-900">{title}</h3>
              <button onClick={onClose} className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-bold">✕</button>
            </div>
            <div className="overflow-y-auto p-3">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ============================================================================
   Ana bileşen
   ========================================================================== */
export default function App() {
  const [state, dispatch] = useReducer(reducer, undefined, () => {
    try {
      const kayit = localStorage.getItem(STORAGE_KEY);
      if (kayit) {
        const merged = { ...initialState(), ...JSON.parse(kayit) };
        // Tarla boyutu değiştiyse eski kareleri yeni ızgaraya taşı
        const hedef = gridSizeForLevel(merged.seviye);
        if (merged.gridSize !== hedef) {
          merged.plots = makePlots(hedef, merged.plots);
          merged.gridSize = hedef;
        }
        return merged;
      }
    } catch {}
    return initialState();
  });

  const [now, setNow] = useState(Date.now());
  const [floats, setFloats] = useState([]);
  const [toast, setToast] = useState(null);
  const [mod, setMod] = useState("oyna");            // oyna | duzenle
  const [seciliPlot, setSeciliPlot] = useState(null); // ekim için
  const [seciliDekor, setSeciliDekor] = useState(null); // yerleştirilecek dekor
  const [marketAcik, setMarketAcik] = useState(false);
  const [dukkanAcik, setDukkanAcik] = useState(false);
  const [dersAcik, setDersAcik] = useState(false);
  const [dukkanKat, setDukkanKat] = useState("hepsi");
  const [topluAdet, setTopluAdet] = useState({});
  const floatId = useRef(0);

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }, [state]);
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);

  useEffect(() => {
    if (state.sonSeviyeAtlama) {
      gosterToast(`🎉 Seviye ${state.sonSeviyeAtlama}! Yeni içerikler açıldı.`);
      const t = setTimeout(() => dispatch({ type: "SEVIYE_ATLAMA_TEMIZLE" }), 2600);
      return () => clearTimeout(t);
    }
  }, [state.sonSeviyeAtlama]);

  const gosterToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 1600); };

  const spawnFloat = useCallback((text, color) => {
    const id = ++floatId.current;
    const x = window.innerWidth / 2 + (Math.random() - 0.5) * 80;
    const y = window.innerHeight * 0.42;
    setFloats((f) => [...f, { id, text, color, x, y }]);
    setTimeout(() => setFloats((f) => f.filter((i) => i.id !== id)), 1100);
  }, []);

  const cozdum = (ders, adet) => {
    if (adet <= 0) return;
    const carpan = CONFIG.dersCarpani[ders.id] ?? 1;
    const altin = Math.round(CONFIG.baseAltin * carpan) * adet;
    dispatch({ type: "COZDUM", dersId: ders.id, adet });
    spawnFloat(`+${altin} 🪙  +${CONFIG.baseXP * adet} XP`, "#f59e0b");
  };

  /* Tarla karesine tıklama */
  const tileTikla = (i) => {
    const plot = state.plots[i];

    if (mod === "duzenle") {
      if (plot.durum === "dekor") {
        dispatch({ type: "DEKOR_KALDIR", index: i });
        gosterToast("↩️ Süs envantere geri alındı");
      } else if (plot.durum === "bos") {
        if (!seciliDekor) { gosterToast("👇 Önce aşağıdan bir süs seç"); return; }
        if ((state.dekorEnvanter[seciliDekor] || 0) <= 0) { setSeciliDekor(null); return; }
        dispatch({ type: "DEKOR_YERLESTIR", index: i, dekorId: seciliDekor });
      } else {
        gosterToast("🌱 Ekili/sürülmüş kareye süs konmaz");
      }
      return;
    }

    // Oyna modu
    if (plot.durum === "bos") {
      dispatch({ type: "SUR", index: i });
    } else if (plot.durum === "surulmus") {
      setSeciliPlot(i);
      setMarketAcik(true);
    } else if (plot.durum === "ekili") {
      const t = tohumBul(plot.tohum);
      const gecen = (Date.now() - plot.ekimZamani) / 60000;
      if (gecen >= t.sureDk) {
        dispatch({ type: "HASAT", index: i });
        spawnFloat(`+${t.gelir} 🪙`, "#22c55e");
      } else {
        gosterToast("⏳ Henüz olgunlaşmadı!");
      }
    } else if (plot.durum === "dekor") {
      gosterToast("🎨 Süsü taşımak için Düzenle moduna geç");
    }
  };

  const ekTohum = (tohumId) => {
    if (seciliPlot == null) return;
    const t = tohumBul(tohumId);
    if (state.altin < t.maliyet) { gosterToast("💸 Yeterli altın yok!"); return; }
    dispatch({ type: "EK", index: seciliPlot, tohumId });
    setSeciliPlot(null);
    setMarketAcik(false);
  };

  const dukkanListe = dukkanKat === "hepsi" ? DEKORLAR : DEKORLAR.filter((d) => d.kategori === dukkanKat);
  const envanterListe = Object.entries(state.dekorEnvanter).filter(([, n]) => n > 0);

  return (
    <div className="min-h-full flex flex-col bg-gradient-to-b from-sky-300 via-sky-200 to-emerald-300 text-slate-800">
      {/* Yükselen yazılar */}
      <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
        <AnimatePresence>
          {floats.map((it) => (
            <motion.div
              key={it.id}
              className="absolute font-extrabold text-xl drop-shadow-lg whitespace-nowrap"
              style={{ left: it.x, top: it.y, color: it.color }}
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: -46, scale: 1.1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              {it.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="fixed top-16 left-1/2 z-[85] bg-white/95 shadow-xl rounded-full px-5 py-2 font-bold text-sm ring-1 ring-black/5"
            initial={{ opacity: 0, y: -10, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={{ opacity: 0 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* HUD */}
      <header className="sticky top-0 z-40 bg-gradient-to-r from-emerald-600 to-green-600 shadow-lg">
        <div className="max-w-3xl mx-auto px-3 py-2.5 flex items-center gap-3">
          <div className="text-2xl">🚜</div>
          <div className="flex items-center gap-1.5 bg-amber-400 text-amber-950 font-extrabold rounded-full px-3 py-1 shadow ring-2 ring-amber-300">
            <span>🪙</span><span>{state.altin.toLocaleString("tr-TR")}</span>
          </div>
          <div className="flex-1 min-w-0"><XPBar xp={state.xp} seviye={state.seviye} /></div>
          <div className="flex items-center gap-1 bg-orange-500 text-white font-extrabold rounded-full px-3 py-1 shadow ring-2 ring-orange-300">
            <span>🔥</span><span>{state.streak}</span>
          </div>
        </div>
      </header>

      {/* TARLA — çit çerçeveli yeşil saha */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-2 pt-3 pb-2">
        <div
          className="relative rounded-3xl p-3 shadow-inner"
          style={{
            background:
              "repeating-linear-gradient(45deg,#5cae3a 0 18px,#54a534 18px 36px)",
            boxShadow: "inset 0 0 0 6px #ffffff, inset 0 0 0 9px #cfe8b8, 0 10px 30px rgba(0,0,0,.15)",
          }}
        >
          <IsoBoard
            state={state}
            now={now}
            onTile={tileTikla}
            seciliIndex={mod === "oyna" ? seciliPlot : null}
            mod={mod}
          />
        </div>

        {/* Mod bilgi şeridi */}
        <div className="mt-2 text-center text-[12px] font-semibold text-emerald-900/80">
          {mod === "oyna"
            ? "🌱 Boş kareye dokun → sür · sürülmüşe dokun → tohum ek · olgun ekine dokun → hasat"
            : seciliDekor
              ? `🎨 Yerleştirmek için boş kareye dokun · dolu süse dokun → geri al`
              : "🎨 Düzenle modu — aşağıdan bir süs seç, sonra boş kareye dokun"}
        </div>

        {/* Düzenle modu — envanter paleti */}
        {mod === "duzenle" && (
          <div className="mt-2 bg-white/85 rounded-2xl p-2 shadow-md">
            {envanterListe.length === 0 ? (
              <div className="text-center text-sm text-slate-500 py-3">
                Envanterin boş. <button onClick={() => setDukkanAcik(true)} className="text-emerald-600 font-bold underline">Dükkândan süs al →</button>
              </div>
            ) : (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {envanterListe.map(([id, n]) => {
                  const d = dekorBul(id);
                  const secili = seciliDekor === id;
                  return (
                    <button
                      key={id}
                      onClick={() => setSeciliDekor(secili ? null : id)}
                      className={`shrink-0 w-16 rounded-xl p-1.5 flex flex-col items-center transition ${secili ? "bg-emerald-500 text-white ring-2 ring-emerald-300 scale-105" : "bg-emerald-50 hover:bg-emerald-100"}`}
                    >
                      <span className="w-9 h-9 flex items-end justify-center"><Sprite id={id} /></span>
                      <span className="text-[10px] font-bold truncate w-full text-center">{d.ad}</span>
                      <span className={`text-[10px] font-black ${secili ? "text-white" : "text-emerald-700"}`}>×{n}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* ALT ARAÇ ÇUBUĞU */}
      <nav className="sticky bottom-0 z-40 bg-white/95 backdrop-blur border-t border-black/5 shadow-[0_-4px_20px_rgba(0,0,0,.08)]">
        <div className="max-w-3xl mx-auto px-3 py-2 grid grid-cols-4 gap-2">
          <TabBtn active={dersAcik} onClick={() => setDersAcik(true)} emoji="📚" label="Çalış" />
          <TabBtn active={marketAcik} onClick={() => { setSeciliPlot(null); setMarketAcik(true); }} emoji="🌱" label="Tohum" />
          <TabBtn active={dukkanAcik} onClick={() => setDukkanAcik(true)} emoji="🛒" label="Dükkân" />
          <TabBtn
            active={mod === "duzenle"}
            onClick={() => { setMod(mod === "duzenle" ? "oyna" : "duzenle"); setSeciliDekor(null); setSeciliPlot(null); }}
            emoji={mod === "duzenle" ? "✅" : "🎨"}
            label={mod === "duzenle" ? "Bitir" : "Düzenle"}
          />
        </div>
      </nav>

      {/* ---- ÇALIŞMA GİRİŞİ (sheet) ---- */}
      <Sheet open={dersAcik} onClose={() => setDersAcik(false)} title="📚 Çalışma Girişi">
        <div className="text-xs text-slate-500 mb-3 font-semibold">
          Bugün: {state.gunlukSoru.tarih === bugunStr() ? state.gunlukSoru.sayi : 0} soru · Toplam: {state.toplamSoru} · Seri 🔥{state.streak}
        </div>
        <div className="space-y-2.5">
          {CONFIG.dersler.map((ders) => {
            const carpan = CONFIG.dersCarpani[ders.id];
            const altin = Math.round(CONFIG.baseAltin * carpan);
            const adet = topluAdet[ders.id] || "";
            return (
              <div key={ders.id} className="bg-white rounded-2xl p-3 shadow ring-1 ring-black/5 flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl shadow-inner shrink-0" style={{ background: ders.renk + "22" }}>{ders.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold leading-tight truncate">{ders.ad}</div>
                  <div className="text-[11px] text-slate-500 leading-tight">×{carpan} → +{altin}🪙 {ders.not && `· ${ders.not}`}</div>
                </div>
                <input
                  type="number" inputMode="numeric" min="1" placeholder="20" value={adet}
                  onChange={(e) => setTopluAdet((s) => ({ ...s, [ders.id]: e.target.value.replace(/\D/g, "") }))}
                  className="w-12 text-center rounded-lg border border-slate-300 py-1 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
                <button
                  onClick={() => { cozdum(ders, parseInt(adet || "0", 10)); setTopluAdet((s) => ({ ...s, [ders.id]: "" })); }}
                  disabled={!adet}
                  className="rounded-lg bg-emerald-500 text-white text-xs font-bold px-2 py-1.5 shadow active:scale-95 disabled:opacity-40 transition"
                >Ekle</button>
                <button onClick={() => cozdum(ders, 1)} className="rounded-lg bg-amber-400 text-amber-950 text-xs font-black px-2.5 py-1.5 shadow active:scale-95 transition">+1</button>
              </div>
            );
          })}
        </div>
        <button
          onClick={() => { if (confirm("Tüm ilerleme sıfırlansın mı?")) dispatch({ type: "SIFIRLA" }); }}
          className="mt-5 mx-auto block text-xs text-slate-400 underline hover:text-red-500"
        >İlerlemeyi sıfırla</button>
      </Sheet>

      {/* ---- TOHUM MARKETİ (sheet) ---- */}
      <Sheet open={marketAcik} onClose={() => { setMarketAcik(false); setSeciliPlot(null); }} title="🌱 Tohum Marketi">
        {seciliPlot != null && (
          <div className="bg-emerald-100 border border-emerald-300 rounded-xl p-2 text-sm font-semibold text-emerald-900 mb-3">
            🌱 Seçili sürülmüş kareye ekmek için tohum seç
          </div>
        )}
        <div className="space-y-2.5">
          {CONFIG.tohumlar.map((t) => {
            const kilitli = state.seviye < t.unlockLevel;
            const parasiYok = state.altin < t.maliyet;
            const sureStr = t.sureDk >= 60 ? `~${(t.sureDk / 60).toFixed(t.sureDk % 60 ? 1 : 0)} saat` : `~${t.sureDk} dk`;
            return (
              <div key={t.id} className={`bg-white rounded-2xl p-3 shadow ring-1 ring-black/5 flex items-center gap-3 ${kilitli ? "opacity-60" : ""}`}>
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0 text-2xl">{kilitli ? "🔒" : <span className="w-10 h-10 flex items-end justify-center"><Sprite id={ekinSpriteId(t.id, "olgun")} /></span>}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold">{t.ad}</div>
                  <div className="text-[11px] text-slate-500">{sureStr} bekleme · Hasat +{t.gelir}🪙</div>
                </div>
                {kilitli ? (
                  <span className="text-xs font-bold text-slate-500 bg-slate-100 rounded-full px-3 py-1.5">Seviye {t.unlockLevel}'te açılır</span>
                ) : seciliPlot != null ? (
                  <button onClick={() => ekTohum(t.id)} disabled={parasiYok} className="rounded-xl bg-amber-400 text-amber-950 font-black px-3 py-2 shadow active:scale-95 disabled:opacity-40 transition text-sm whitespace-nowrap">{t.maliyet}🪙 Ek</button>
                ) : (
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 rounded-full px-3 py-1.5">{t.maliyet}🪙</span>
                )}
              </div>
            );
          })}
        </div>
        {seciliPlot == null && (
          <div className="mt-3 text-center text-xs text-slate-500">Ekmek için tarlada <b>sürülmüş</b> bir kareye dokun.</div>
        )}
      </Sheet>

      {/* ---- SÜS DÜKKANI (sheet) ---- */}
      <Sheet open={dukkanAcik} onClose={() => setDukkanAcik(false)} title="🛒 Süs Dükkânı (50 öğe)">
        <div className="flex gap-1.5 overflow-x-auto pb-2 mb-2 -mx-1 px-1 sticky top-0">
          {DEKOR_KATEGORI.map((k) => (
            <button
              key={k.id}
              onClick={() => setDukkanKat(k.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition ${dukkanKat === k.id ? "bg-emerald-600 text-white" : "bg-emerald-50 text-emerald-800"}`}
            >{k.emoji} {k.ad}</button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {dukkanListe.map((d) => {
            const kilitli = state.seviye < d.unlockLevel;
            const parasiYok = state.altin < d.maliyet;
            const sahip = state.dekorEnvanter[d.id] || 0;
            return (
              <div key={d.id} className={`bg-white rounded-2xl p-2.5 shadow ring-1 ring-black/5 flex flex-col items-center text-center ${kilitli ? "opacity-60" : ""}`}>
                <div className="h-11 flex items-end justify-center text-3xl">{kilitli ? "🔒" : <span className="w-11 h-11 flex items-end justify-center"><Sprite id={d.id} /></span>}</div>
                <div className="font-bold text-xs leading-tight mt-0.5">{d.ad}{sahip > 0 && <span className="text-emerald-500"> ×{sahip}</span>}</div>
                {kilitli ? (
                  <span className="mt-1 text-[10px] font-bold text-slate-500 bg-slate-100 rounded-full px-2 py-1">Seviye {d.unlockLevel}</span>
                ) : (
                  <button
                    onClick={() => dispatch({ type: "DEKOR_SATINAL", dekorId: d.id })}
                    disabled={parasiYok}
                    className="mt-1.5 w-full rounded-lg bg-amber-400 text-amber-950 font-black px-2 py-1.5 shadow active:scale-95 disabled:opacity-40 transition text-xs"
                  >{d.maliyet}🪙</button>
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-3 text-center text-xs text-slate-500">Aldığın süsleri <b>🎨 Düzenle</b> modunda tarlaya yerleştir.</div>
      </Sheet>

      <style>{`
        @keyframes cropBounce {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-14%); }
        }
        @keyframes hayvanZipla {
          0%,100% { transform: translateY(0) scaleY(1); }
          50% { transform: translateY(-8%) scaleY(1.04); }
        }
      `}</style>
    </div>
  );
}

function TabBtn({ active, onClick, emoji, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 font-bold text-xs transition ${active ? "bg-emerald-600 text-white shadow" : "text-emerald-800 hover:bg-emerald-50"}`}
    >
      <span className="text-xl">{emoji}</span>
      {label}
    </button>
  );
}
