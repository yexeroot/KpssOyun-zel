# KPSS Çiftliği — Ders Çalıştıkça Gelişen Tarla (Detaylı Prompt)

> Bu metni bir yapay zeka kod asistanına olduğu gibi yapıştır. `[...]` yerlerini kendine göre değiştir.

---

## Ne istiyorum

**KPSS Lisans** çalışan biri için, **Farmville tarzı** bir "çalışma çiftliği" uygulaması yap. Kullanıcı çözdüğü soru sayısını girer, karşılığında altın (coin) ve XP kazanır; bu altınla tohum alıp ekim yapar, tarlasını büyütür. Kaynak **çözülen soru sayısına** bağlıdır — süreyle coin kazanılamaz.

Uygulama **tek dosyalık bir React bileşeni** olsun; tüm CSS/JS aynı dosyada, görseller emoji ve CSS ile. Oyun mantığını `useReducer` ile UI'dan ayrı tut. Denge değerlerini bir `CONFIG` objesinde topla.

---

## 1. Modül: Çalışma Girişi (Soru Sayacı)

> Uygulamanın içinde soru soran/cevap kontrol eden bir sınav sistemi **YOK**. Kullanıcı asıl soruları kendi kaynağından (kitap/deneme) çözer, burada sadece kaç soru çözdüğünü kaydeder ve altını alır. (Kayıt kullanıcının beyanına dayanır.)

- Ekranda KPSS Lisans **ders butonları** olsun: Matematik, Türkçe, Tarih, Coğrafya, Genel Kültür.
- Her derse ait bir **"+1 çözdüm"** butonu ve/veya toplu giriş alanı ("bugün 20 soru çözdüm") olsun.
- Her kaydedilen soru, dersin çarpanına göre altın + XP verir; ekranda "+20 🪙" gibi yükselen animasyon çıksın.
- Günlük çözülen soru sayısı ve seri (streak) takip edilsin.

### Altın kazancı (derse göre ağırlıklı)
- Temel: her çözülen soru = **10 altın + 15 XP**.
- **Ders çarpanı:**
  - **Matematik ×2** → 20 altın (Geometri de buraya dahil)
  - **Türkçe ×1.5** → 15 altın
  - **Tarih ×1.5** → 15 altın
  - **Coğrafya ×1.5** → 15 altın
  - **Genel Kültür ×1.5** → 15 altın (Vatandaşlık, Güncel Bilgiler dahil)
- Çarpanları `CONFIG.dersCarpani` içinde ayarlanabilir yap.

---

## 2. Modül: Farmville Tarzı Tarla (Ana Ekran)

- **Grid sistemi:** Başlangıçta **5×5** arazi matrisi (seviye ile 10×10'a kadar büyür). Her kare (plot): **boş**, **sürülmüş** veya **ekili**.
- Akış: boş kareyi **sür** → sürülmüş kareye **market'ten tohum ek** → **belli bir süre bekle** → olgunlaşınca **hasat et**.
- Ekili kare büyüme aşamasını gösterir (fide → filiz → olgun); olgunlaşınca parlayan "hasat" işareti çıkar. Hasatta parıltı/konfeti efekti.

### Tohum Dükkanı (Market)
Altınla tohum alınır. Ekimden sonra hasat için **kısa bir süre beklenir** (günlerce değil):

| Tohum | Maliyet | Bekleme süresi | Hasat geliri |
|---|---|---|---|
| 🥕 Havuç | ucuz (20) | ~15 dk | 40 |
| 🌽 Mısır | orta (60) | ~1 saat | 130 |
| 🍓 Çilek | orta-yüksek (100) | ~2 saat | 240 |
| 🌹 Gül / 🌳 Ağaç | pahalı (250) | ~3–4 saat | 600 |

- Ekimden sonra sayaç dolmadan hasat edilemez. En uzun bekleme birkaç saat olsun; hiçbir ekin günlerce sürmesin.
- Değerleri `CONFIG.tohumlar` içinde (dakika cinsinden) tut.

---

## 3. Ekonomi ve İlerleme (Gamification)

- **XP ve Seviyeler:** Belli XP'ye ulaşınca seviye atlanır (Level 1, 2, 3…). Eşik: `gerekliXP = seviye * 100`.
- **Kilit açma (Unlockables):** Seviye atladıkça açılır —
  - Yeni tohumlar (mısır, çilek, gül/ağaç kademeli açılır)
  - Dekoratif eşyalar: 🚜 traktör, 🚧 çit, 🎃 korkuluk, 🌻 çiçek, 🏡 kulübe (görsel + küçük XP bonusu)
  - Daha büyük tarla alanı (5×5 → 7×7 → 10×10)
- HUD (üst bar): Altın 🪙, seviye + XP çubuğu, günlük seri 🔥, açılan kilitler.
- Kilitli market ürünlerinde "Seviye X'te açılır" etiketi.

---

## Görsel tasarım (Farmville estetiği)

- Sıcak, neşeli, **çizgi film** tarzı; yumuşak yeşil çimen, ekilmiş toprak dokusu, yuvarlak köşeler.
- Palet: çimen yeşili, toprak kahvesi, gök mavisi, güneş sarısı — canlı ama göz yormayan.
- Ekin/dekor emoji + hafif "bounce" animasyonlu. Kabarık, gölgeli, oyunsu butonlar; yükselen "+altın" yazıları.
- Ders giriş ekranı ferah ve okunaklı olsun.
- Mobilde düzgün görünen **responsive** tasarım.

---

## Teknik notlar

- Tek `.jsx` dosyası, default export React bileşeni. Sadece Tailwind çekirdek utility sınıfları. İkon için emoji veya `lucide-react`.
- Ekin bekleme süreleri için gerçek `Date`/zaman damgası kullan.
- Tüm denge `CONFIG` üzerinden ayarlanabilir olsun.

---

## Online yayınlama (2 kişilik, ücretsiz)

İki kişinin (kendi hesabıyla, kendi tarlasıyla) girebileceği bir site için iki parça gerekir; ikisi de ücretsiz kademede fazlasıyla yeter:

- **Site barındırma (frontend):** Cloudflare Pages, Netlify veya Vercel'in ücretsiz kademesi. 2 kişilik kullanım hepsi için bedava. (Cloudflare Pages sınırsız bant genişliği verir; Netlify ücretsiz kademede ticari kullanıma da izin verir.)
- **Hesap + veri (backend):** Supabase ücretsiz kademesi — Postgres veritabanı + kullanıcı girişi (Auth) hazır gelir; 50.000 aktif kullanıcıya kadar bedava, yani 2 kişi için ziyadesiyle yeter. (Tek dikkat: ücretsiz proje 7 gün hiç istek almazsa duraklatılır; düzenli kullanınca sorun olmaz.)
- **En pratik kombinasyon:** Kodu GitHub'a koy → Cloudflare Pages (veya Netlify) otomatik yayınlasın → veriler Supabase'de dursun. Toplam maliyet: **0 TL**.