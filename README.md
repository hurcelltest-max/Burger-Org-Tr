# 🍔 Burger Club | burger.org.tr

Premium ve profesyonel müşteri sadakat platformu. Bu uygulama, tek bir işletmeye özel, iştah açıcı tasarımı ve güçlü PWA desteği ile gerçek bir restoran marka deneyimi sunar.

## 🚀 Hızlı Başlangıç (Geliştirme)

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Production build al
npm run build
```

## 🌍 Canlıya Alma (Deployment)

Bu proje **Vercel** üzerinde en iyi performansı verecek şekilde yapılandırılmıştır.

### GitHub & Vercel Adımları:

1. Proje klasöründe yeni bir GitHub repository'si başlatın:
   ```bash
   git init
   git add .
   git commit -m "feat: production ready"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
2. [Vercel Dashboard](https://vercel.com/dashboard)'a girin.
3. **Add New > Project** butonuna tıklayın.
4. GitHub repository'nizi import edin.
5. **Framework Preset** olarak "Vite" seçildiğinden emin olun.
6. **Deploy** butonuna basın.

---

## 🔗 burger.org.tr Domain Bağlama

Domaininizi projenize bağlamak için şu adımları izleyin:

1. Vercel projenizde **Settings > Domains** sekmesine gidin.
2. `burger.org.tr` yazıp ekleyin. (Yönlendirme için `www.burger.org.tr` adresini de eklemeniz önerilir).
3. Domain firmanızın (örneğin Google Domains, GoDaddy) DNS ayarlarına şu kayıtları girin:

### Apex Domain (burger.org.tr)
- **Type**: A
- **Name**: @
- **Value**: 76.76.21.21

### Subdomain (www.burger.org.tr)
- **Type**: CNAME
- **Name**: www
- **Value**: cname.vercel-dns.com

---

## 📱 PWA & Mobil Kullanım

- **Yüklenebilir Uygulama**: burger.org.tr üzerinden uygulamayı telefonunuza "Ana Ekrana Ekle" diyerek yükleyebilirsiniz.
- **Offline Destek**: Service worker sayesinde temel özellikler internet olmadan da çalışır.
- **Tam Ekran**: PWA olarak açıldığında tarayıcı çubukları gizlenir, gerçek uygulama hissi verir.

## 🛠️ Teknik Altyapı

- **React + Vite + TS**: Modern ve hızlı frontend mimarisi.
- **Tailwind CSS**: Premium restoran estetiği için özelleştirilmiş tasarım sistemi.
- **Zustand**: Kalıcı (persistent) ve hızlı state yönetimi.
- **Framer Motion**: Akıcı VIP kulübü geçişleri ve mikro animasyonlar.

---
Geliştiren: **Antigravity AI** | Domain: **burger.org.tr**
