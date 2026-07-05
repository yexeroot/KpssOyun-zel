import {
  CONFIG, DEKORLAR, bugunStr, gerekliXP, gridSizeForLevel,
  bosPlot, makePlots, tohumBul, dekorBul,
} from "./config.js";

export const STORAGE_KEY = "kpss-ciftligi-v2";

export function initialState() {
  const size = gridSizeForLevel(1);
  return {
    altin: 80,
    xp: 0,
    seviye: 1,
    plots: makePlots(size),
    gridSize: size,
    gunlukSoru: { tarih: bugunStr(), sayi: 0 },
    streak: 0,
    sonAktifGun: null,
    dersSayac: { matematik: 0, turkce: 0, tarih: 0, cografya: 0, genelkultur: 0 },
    toplamSoru: 0,
    dekorEnvanter: {}, // satın alınmış ama yerleştirilmemiş: { dekorId: adet }
    sonSeviyeAtlama: null,
  };
}

function seviyeAtla(state) {
  let { xp, seviye, gridSize, plots } = state;
  let atlanan = 0;
  while (xp >= gerekliXP(seviye)) {
    xp -= gerekliXP(seviye);
    seviye += 1;
    atlanan += 1;
  }
  if (atlanan > 0) {
    const yeniSize = gridSizeForLevel(seviye);
    if (yeniSize !== gridSize) {
      plots = makePlots(yeniSize, plots);
      gridSize = yeniSize;
    }
  }
  return {
    ...state, xp, seviye, gridSize, plots,
    sonSeviyeAtlama: atlanan > 0 ? seviye : state.sonSeviyeAtlama,
  };
}

export function reducer(state, action) {
  switch (action.type) {
    case "LOAD":
      return { ...initialState(), ...action.payload };

    case "COZDUM": {
      const { dersId, adet } = action;
      const carpan = CONFIG.dersCarpani[dersId] ?? 1;
      const altinKazanc = Math.round(CONFIG.baseAltin * carpan) * adet;
      const xpKazanc = CONFIG.baseXP * adet;

      const bugun = bugunStr();
      let gunlukSoru = state.gunlukSoru;
      let streak = state.streak;
      let sonAktifGun = state.sonAktifGun;

      if (gunlukSoru.tarih !== bugun) gunlukSoru = { tarih: bugun, sayi: 0 };
      gunlukSoru = { ...gunlukSoru, sayi: gunlukSoru.sayi + adet };

      if (sonAktifGun !== bugun) {
        const dun = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        streak = sonAktifGun === dun ? streak + 1 : 1;
        sonAktifGun = bugun;
      }

      let ns = {
        ...state,
        altin: state.altin + altinKazanc,
        xp: state.xp + xpKazanc,
        gunlukSoru, streak, sonAktifGun,
        dersSayac: { ...state.dersSayac, [dersId]: state.dersSayac[dersId] + adet },
        toplamSoru: state.toplamSoru + adet,
      };
      return seviyeAtla(ns);
    }

    case "SUR": {
      const plots = state.plots.slice();
      if (plots[action.index].durum !== "bos") return state;
      plots[action.index] = { durum: "surulmus", tohum: null, ekimZamani: null, dekor: null };
      return { ...state, plots };
    }

    case "BOZ": { // sürülmüş kareyi tekrar çimene çevir
      const plots = state.plots.slice();
      if (plots[action.index].durum !== "surulmus") return state;
      plots[action.index] = bosPlot();
      return { ...state, plots };
    }

    case "EK": {
      const tohum = tohumBul(action.tohumId);
      if (!tohum || state.altin < tohum.maliyet) return state;
      if (state.seviye < tohum.unlockLevel) return state;
      const plots = state.plots.slice();
      if (plots[action.index].durum !== "surulmus") return state;
      plots[action.index] = { durum: "ekili", tohum: tohum.id, ekimZamani: Date.now(), dekor: null };
      return { ...state, altin: state.altin - tohum.maliyet, plots };
    }

    case "HASAT": {
      const plot = state.plots[action.index];
      if (plot.durum !== "ekili") return state;
      const tohum = tohumBul(plot.tohum);
      const gecen = (Date.now() - plot.ekimZamani) / 60000;
      if (gecen < tohum.sureDk) return state;
      const plots = state.plots.slice();
      plots[action.index] = bosPlot();
      return { ...state, altin: state.altin + tohum.gelir, plots };
    }

    case "DEKOR_SATINAL": {
      const dekor = dekorBul(action.dekorId);
      if (!dekor || state.altin < dekor.maliyet) return state;
      if (state.seviye < dekor.unlockLevel) return state;
      return {
        ...state,
        altin: state.altin - dekor.maliyet,
        dekorEnvanter: {
          ...state.dekorEnvanter,
          [dekor.id]: (state.dekorEnvanter[dekor.id] || 0) + 1,
        },
      };
    }

    case "DEKOR_YERLESTIR": {
      const { index, dekorId } = action;
      const adet = state.dekorEnvanter[dekorId] || 0;
      if (adet <= 0) return state;
      if (state.plots[index].durum !== "bos") return state;
      const plots = state.plots.slice();
      plots[index] = { durum: "dekor", tohum: null, ekimZamani: null, dekor: dekorId };
      const env = { ...state.dekorEnvanter, [dekorId]: adet - 1 };
      if (env[dekorId] <= 0) delete env[dekorId];
      return { ...state, plots, dekorEnvanter: env };
    }

    case "DEKOR_KALDIR": { // tarladan al, envantere geri koy
      const plot = state.plots[action.index];
      if (plot.durum !== "dekor") return state;
      const plots = state.plots.slice();
      plots[action.index] = bosPlot();
      return {
        ...state, plots,
        dekorEnvanter: {
          ...state.dekorEnvanter,
          [plot.dekor]: (state.dekorEnvanter[plot.dekor] || 0) + 1,
        },
      };
    }

    case "DEKOR_SAT": { // envanterdeki fazlalığı yarı fiyata sat
      const adet = state.dekorEnvanter[action.dekorId] || 0;
      if (adet <= 0) return state;
      const dekor = dekorBul(action.dekorId);
      const env = { ...state.dekorEnvanter, [action.dekorId]: adet - 1 };
      if (env[action.dekorId] <= 0) delete env[action.dekorId];
      return { ...state, altin: state.altin + Math.floor(dekor.maliyet / 2), dekorEnvanter: env };
    }

    case "SEVIYE_ATLAMA_TEMIZLE":
      return { ...state, sonSeviyeAtlama: null };

    case "SIFIRLA":
      return initialState();

    default:
      return state;
  }
}
