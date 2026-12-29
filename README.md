# Servis Website

Teknik servisler için ücretsiz ve açık kaynak web sitesi altyapısı. Aşağıdaki butonla sitenizi kendi Cloudflare hesabınıza kurabilirsiniz. Sunucu kiralamanız ya da bilgisayarınıza program yüklemeniz gerekmiyor.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/hepsiservis/servis-website)

> [!NOTE]
> Proje geliştirme aşamasında, servislere özel tasarım henüz eklenmedi. Şu an kurarsanız üzerinde yalnızca "Astro" yazan bir başlangıç sayfası göreceksiniz, bu sayfa açılıyorsa kurulum tamamlanmış demektir. Tasarım eklendiğinde önceden kurulmuş siteler kendiliğinden güncellenmeyecek.

## Kurulum

Başlamadan önce birer Cloudflare ve GitHub hesabı açın. İkisinin de ücretsiz planı yetiyor.

1. Yukarıdaki butona tıklayıp Cloudflare hesabınıza girin.
2. GitHub hesabınızı bağlayın.
3. Açılan sayfada projenize bir ad verin. Sitenizin ilk adresi bu adla başlıyor: `proje-adi.hesabiniz.workers.dev`
4. Kurulumu başlatın. Cloudflare projeyi GitHub hesabınıza kopyalayıp sitenizi yayına alıyor.

## Kurulumdan sonra

- **Kendi alan adınızı bağlayın.** `workers.dev` adresi deneme için yeterli, işletme siteniz için Cloudflare de kendi alan adınızı kullanmanızı öneriyor.
  1. Alan adınızı Cloudflare hesabınıza ekleyin.
  2. Alan adınızı aldığınız firmanın panelinde nameserver'ları Cloudflare'in verdikleriyle değiştirin. Böylece alan adınızın DNS'ini Cloudflare'den yönetiyorsunuz. Alan adını Cloudflare'den aldıysanız bu adımı atlayın.
  3. Worker'ınızın sayfasında **Settings > Domains & Routes > Add > Custom Domain** yolunu izleyin.

  Alan adınızla e-posta kullanıyorsanız nameserver'ları değiştirmeden önce e-posta kayıtlarınızın Cloudflare'e eksiksiz geçtiğini kontrol edin. Cloudflare mevcut kayıtları tarıyor ama hepsini bulamayabiliyor.
- **Siteyi düzenleyin.** Sitenin dosyaları artık sizin hesabınızda. Ana dala (`main`) kaydettiğiniz her değişikliği Cloudflare kendiliğinden yayına alıyor.
- **Yeni sürümleri takip edin.** Kurulum, projenin o günkü halini kopyalıyor. Bu repoya sonradan eklenenler sitenize kendiliğinden gelmiyor.

## Cloudflare'in ücretsiz planı neleri kapsıyor?

Site yalnızca statik dosyalardan oluşuyor, sunucuda çalışan kod yok. Statik dosya istekleri Cloudflare'de ücretsiz ve sınırsız, bu yüzden ziyaretçi sayınız artsa da sayfa görüntüleme başına ücret ödemiyorsunuz. İleride siteye sunucu kodu eklerseniz o istekler ayrı sayılıyor, ücretsiz planda bunun için günde 100.000 istek hakkınız var.

| | Ücretsiz planda |
| --- | --- |
| Statik sayfa ve dosya istekleri | Sınırsız |
| Siteyi yeniden yayınlama | Ayda 3.000 derleme dakikası |
| Dosya sayısı ve boyutu | 20.000 dosya, dosya başına en fazla 25 MiB |
| SSL sertifikası | Dahil, kendiliğinden yenileniyor |
| DDoS koruması | Dahil, kotasız |
| Ziyaretçi istatistikleri (Web Analytics) | Dahil |

Limitleri Aralık 2026'da Cloudflare'in dokümanlarından aldık, güncel hallerine [fiyatlandırma](https://developers.cloudflare.com/workers/platform/pricing/) ve [limitler](https://developers.cloudflare.com/workers/platform/limits/) sayfalarından bakabilirsiniz. Alan adı bu plana dahil değil, onu ayrıca satın almanız gerekiyor.

## Özel çözüm ve destek

Servisinize özel bir tasarım, ek bir özellik ya da kurulumda yardım istiyorsanız bize yazın: [Hepsi Servis iletişim sayfası](https://www.hepsiservis.com/iletisim/)

[Hepsi Servis](https://www.hepsiservis.com/) bu projeyi, teknik servislerin dijitalleşmesini kolaylaştırmak için geliştiriyor. Hepsi Servis, Türkiye'deki yetkili servislerin bağımsız dizini.

## Geliştiriciler için

Site [Astro](https://astro.build/) ile yazıldı ve Cloudflare Workers üzerinde statik olarak yayınlanıyor. Bilgisayarınızda Node.js 22.23.4 ya da üzeri bir sürüm bulunmalı.

```sh
git clone https://github.com/hepsiservis/servis-website.git
cd servis-website
npm install
npm run dev
```

Site `localhost:4321` adresinde açılıyor. Cloudflare'in kurulumda çalıştırdığı derlemeyi kendi bilgisayarınızda denemek için `npx cf build` komutunu kullanın.

## Lisans

[MIT](LICENSE). [LICENSE](LICENSE) dosyasındaki telif notunu koruyarak siteyi ticari amaçla da kullanabilir, istediğiniz gibi değiştirebilirsiniz.
