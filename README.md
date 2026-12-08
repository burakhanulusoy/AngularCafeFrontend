<div align="center">

# Kavra Kahve — Frontend

Bir kafenin web sitesi ve yönetim paneli

![Angular](https://img.shields.io/badge/Angular_22-DD0031?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=flat-square&logo=bootstrap&logoColor=white)

</div>

---

## Ekran Görüntüsü

<div align="center">
  <img width="440" height="1600" alt="screen" src="https://github.com/user-attachments/assets/6a8b58e0-f4d0-4820-b875-95a0ef6bac9c" />
</div>

---

## Proje Hakkında

Kavra Kahve, bir kafe için geliştirilmiş full-stack bir projedir. Bu repo, projenin frontend tarafını içerir ve iki bölümden oluşur:

- **Site:** Ziyaretçilerin kafeyi tanıdığı, menüyü incelediği ve iletişim formu üzerinden mesaj gönderdiği sayfa.
- **Admin Paneli:** Sitede yer alan tüm içeriğin yönetildiği panel.

Sitedeki tüm içerik (banner, ürünler, tarihçe ve iletişim bilgileri) admin paneli üzerinden yönetilir. İçerik güncellemeleri için kod değişikliği gerekmez.

Backend reposu: [Cafe API](https://github.com/KULLANICI_ADI/Cafe)

---

## Site

Tek sayfa olarak tasarlanmıştır. Navbar bağlantıları ilgili bölüme kaydırma yapar.

| Bölüm | İçerik |
|---|---|
| **Giriş** | Admin panelinden yönetilen banner görseli ve metinleri |
| **Ürünler** | Kategori sekmeleriyle filtrelenebilen ürün kartları |
| **Tarihimiz** | Kafenin hikâyesi, kuruluş yılı ve faaliyet süresi |
| **İletişim** | Adres, telefon, e-posta, çalışma saatleri, harita ve mesaj formu |

### Kullanıcı Deneyimi

- Veriler yüklenirken skeleton animasyonu gösterilir.
- Mesaj formunda tekrarlı gönderim engellenir.
- Doğrulama hataları backend'den gelen Türkçe mesajlarla form altında gösterilir.
- Tüm sayfa mobil uyumludur.

---

## Admin Paneli

| Modül | İşlemler |
|---|---|
| Kategoriler | Ekleme, listeleme, güncelleme, silme |
| Ürünler | Görselli ekleme, kategori seçimi, güncelleme, silme |
| Banner | Görsel ve metin yönetimi |
| Tarihçe | Hikâye, kuruluş yılı ve görsel yönetimi |
| İletişim | Adres, telefon, e-posta, çalışma saatleri ve harita bağlantısı |
| Mesajlar | Listeleme, detay görüntüleme, durum güncelleme, e-posta ile yanıtlama, silme |

Mesajlar sayfasında okunmamış mesajlar vurgulanır ve bekleyen mesaj sayısı gösterilir.

---

## Teknolojiler

| Teknoloji | Kullanım Amacı |
|---|---|
| Angular 22 | Uygulama altyapısı (NgModule yapısı) |
| Signals, computed | Durum yönetimi ve türetilmiş veriler |
| Control Flow | `@if`, `@for`, `@empty`, `@let` |
| Tailwind CSS v4 | Site tasarımı (tasarım değerleri `@theme` içinde tanımlı) |
| Bootstrap 5 | Admin paneli tasarımı |
| Angular Router | Site ve admin paneli için ayrı layout yapısı |

### Teknik Detaylar

- **Layout yapısı:** Site ve admin paneli ayrı layout'lara sahiptir ve her biri kendi `router-outlet`'i üzerinden sayfalarını gösterir.
- **Veri gönderimi:** Görsel içeren formlar `FormData`, diğer formlar JSON olarak gönderilir.
- **Harita:** Google Maps haritası, özel bir `safeUrl` pipe'ı ile `iframe` içinde gösterilir.
- **Filtreleme:** Ürün sekmeleri ek API isteği yapılmadan `computed` signal'ler ile filtrelenir.

---

## Klasör Yapısı

```
src/app
├── admin-components   Admin sayfaları (her modül için list / create / update)
├── ui-components      Site bölümleri (navbar, hero, product-showcase, history-section, contact-section, footer)
├── layouts            main-layout ve admin-layout
├── models             Veri modelleri
├── services           API servisleri
└── pipes              safeUrl pipe
```

---

## Kurulum

**Gereksinimler:** Node.js ve çalışır durumda [Cafe API](https://github.com/KULLANICI_ADI/Cafe)

**1. Repoyu klonlayın**
```bash
git clone https://github.com/KULLANICI_ADI/AngularCafeFrontend.git
cd AngularCafeFrontend
```

**2. Bağımlılıkları yükleyin**
```bash
npm install
```

**3. Uygulamayı çalıştırın**
```bash
ng serve
```

**4. Adresler**

| Sayfa | Adres |
|---|---|
| Site | `http://localhost:4200` |
| Admin Paneli | `http://localhost:4200/admin` |

Servislerdeki API adresi `https://localhost:7250` olarak tanımlıdır. Backend farklı bir portta çalışıyorsa bu adres güncellenmelidir.

---

## Geliştirici


[GitHub](https://github.com/KULLANICI_ADI) · [LinkedIn](https://www.linkedin.com/in/KULLANICI_ADI)
