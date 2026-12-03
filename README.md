# Daga Taşa

Kısa hikayeler, yazılar, fotoğraflar ve arşiv görüntüleri için kişisel site.

- Site: [Astro](https://astro.build) ile yapılmış statik bir site
- Yönetim paneli: [Pages CMS](https://app.pagescms.org) (GitHub hesabıyla giriş)
- Diller: Türkçe (`/`), Arnavutça (`/sq/`), İngilizce (`/en/`)

## Siteyi yönetmek (her gün yapacağın şey)

1. https://app.pagescms.org adresine git, **GitHub ile giriş yap**.
2. `dagatasa` deposunu seç. Solda üç bölüm göreceksin:
   - **Yazılar ve hikayeler**: Başlık, tür (Yazı / Hikaye), yayın tarihi ve metin.
   - **Fotoğraf serileri**: Başlık (üç dilde), yayın tarihi ve fotoğraflar. İlk fotoğraf kapak olur.
   - **Arşiv**: Başlık, dönem, yer, kaynak ve görüntüler.
3. **Yeni ekle** de, alanları doldur, **Kaydet**'e bas.
4. Bir iki dakika içinde site kendiliğinden güncellenir.

İpuçları:
- Ana sayfada en yeni **yayın tarihli** içerik en üstte durur; görseller ve metinler kendiliğinden yan yana dizilir.
- Bir şeyi henüz yayınlamak istemiyorsan **Taslak** kutusunu işaretle.
- Şiir gibi satır satır yazılan metinlerde **Satır satır yazı** seçeneğini aç.
- Fotoğrafları istediğin boyutta yükleyebilirsin; site yayınlanırken web için küçültülür. JPG en uygun biçimdir.

## İlk kurulum (bir kere yapılır)

1. **GitHub**: https://github.com adresinde hesap aç, `dagatasa` adında boş bir depo (repository) oluştur. Bu klasördeki dosyalar oraya yüklenir.
2. **Yayın**: https://app.netlify.com (ya da Cloudflare Pages) hesabı aç, **Add new site → Import from GitHub** ile `dagatasa` deposunu seç.
   - Build command: `npm run build`
   - Publish directory: `dist`
3. **Panel**: https://app.pagescms.org adresinde GitHub ile giriş yap, Pages CMS'in depoya erişmesine izin ver.
4. **Alan adı**: Bir alan adı al (ör. `dagatasa.com`) ve Netlify'da **Domain settings** bölümünden siteye bağla. Sonra `astro.config.mjs` dosyasındaki `site:` satırını yeni adresle güncelle.

## Geliştirici notları

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ klasörüne derler, görselleri küçültür
```

- İçerik: `src/content/yazilar`, `src/content/fotograflar`, `src/content/arsiv` (Markdown)
- Görseller: `public/images/…`
- Arayüz metinleri (üç dil): `src/lib/i18n.ts`
- Panel ayarları: `.pages.yml`
