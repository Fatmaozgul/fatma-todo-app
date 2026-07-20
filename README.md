# Todo App (React CRUD Projesi)

Basit bir yapılacaklar listesi uygulaması. React (CDN üzerinden), Tailwind CSS
ve LocalStorage kullanılarak geliştirilmiştir.

## Kullanılan Teknolojiler

- ReactJS (unpkg CDN üzerinden dahil edilmiştir)
- Babel Standalone (JSX'i tarayıcıda anlık olarak derler, build adımı gerekmez)
- Tailwind CSS (CDN)
- LocalStorage (veri kalıcılığı için)

## Proje Yapısı

```
todo-app-klasor/
├── index.html              # Giriş dosyası, tüm script'leri sırayla yükler
├── src/
│   ├── App.js               # Kök bileşen, uygulamayı DOM'a bağlar
│   ├── interfaces/
│   │   └── Todo.js          # Todo veri yapısının JSDoc tanımı
│   ├── components/
│   │   ├── Header.js
│   │   ├── TodoForm.js      # Ekle işlemi
│   │   ├── TodoItem.js      # Güncelle ve Sil işlemleri
│   │   ├── TodoList.js      # Listeleme işlemi
│   │   └── Footer.js
│   └── pages/
│       └── TodoPage.js      # Sayfa mantığı, state ve LocalStorage yönetimi
└── README.md
```

## Özellikler (CRUD)

- **Ekle:** Formdan yeni görev eklenir.
- **Listele:** Kayıtlı tüm görevler ekranda listelenir.
- **Güncelle:** Görev metni düzenlenebilir, tamamlandı/tamamlanmadı olarak işaretlenebilir.
- **Sil:** Görev listeden kaldırılabilir.

Tüm veriler tarayıcının LocalStorage'ında saklanır, sayfa yenilense bile kaybolmaz.

## Çalıştırma

Bu proje bir build aracı (npm/webpack/vite) gerektirmez. Babel Standalone,
JSX içeren `.js` dosyalarını tarayıcıda anlık olarak derler.

**Not:** `index.html` dosyasını doğrudan çift tıklayarak açmak (file:// protokolü)
bazı tarayıcılarda dış dosya yüklemesini (src ile bağlı .js dosyaları)
engelleyebilir. En sağlıklı görüntüleme, dosyaların bir web sunucusu
üzerinden (örn. Netlify) servis edilmesiyle olur.

## Yayın

- GitHub:https://github.com/Fatmaozgul/fatma-todo-app
- Netlify: funny-banoffee-d6fe92.netlify.app

## Hazırlayan

Fatma Özgül Alkan
