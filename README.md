# Serminn Photography — Ankara Doğum Fotoğrafçısı

`serminn.com` WordPress yedeğindeki (ProPhoto) içerik, fotoğraflar ve iletişim
bilgilerinden yola çıkılarak hazırlanmış, derleme gerektirmeyen (build'siz) statik
tanıtım sitesi. Eski sitede hack sonucu oluşmuş spam metinler temizlenmiştir.

## İçerik

- **Hero** — marka logosu (yusufçuklu) ve eski siteden polaroid fotoğraflar
- **Ne İsterdiniz?** — Doğum / Yenidoğan / Bebek-Çocuk / Hamile hizmet kartları
- **Çekim detayları** — eski sitedeki paket içerikleri (Full/Standart paketler)
- **Albüm Örnekleri** — Deri kapaklı albüm ve fotokitap (yedekteki ürün görselleriyle)
- **Galeri** — yedekten seçilen 12 fotoğraf, lightbox ile tam ekran inceleme
- **Blogdan Hatıralar** — eski blog yazılarından temizlenmiş kısa alıntılar
- **Hakkımda** — eski "Hakkımda" sayfasının metni
- **İletişim** — telefon, e-posta, Facebook, konum

## İletişim Bilgileri (yedekten)

- **Telefon:** 0532 672 76 77 / 0532 788 77 40
- **E-posta:** ksermin@gmail.com (yedekteki yazar e-postası)
- **Facebook:** https://www.facebook.com/SerminnPhotography
- **Konum:** Ankara

## Yapı

```
index.html      # tek sayfa site
styles.css      # tema (krem #f6f6ec / aqua #67b7bc / kahve #3f3720)
script.js       # mobil menü, scroll reveal, lightbox
assets/         # yedekten optimize edilmiş fotoğraflar, logo ve favicon
vercel.json     # Vercel yapılandırması (statik yayın, cleanUrls, cache)
```

## Yerelde çalıştırma

```bash
npx serve .
# veya
python3 -m http.server 8000
```

## Vercel'e dağıtım

```bash
npx vercel deploy --prod
```

GitHub deposuna (`baykusgrup/serminn`) bağlanarak her push'ta otomatik dağıtım
yapılabilir.
