# Kayıt Formu

Ad, e-posta ve şifre alanlarından oluşan, bağımlılıksız (saf HTML/CSS/JS) bir kayıt formu.

## Yapı

```
index.html              Form işaretlemesi
css/styles.css          Stil (açık/koyu tema desteği)
js/validation.js        Saf doğrulama fonksiyonları (DOM'dan bağımsız)
js/app.js               Form davranışı: anlık doğrulama, gönderim, şifre göster/gizle
tests/validation.test.js  Doğrulama birim testleri
```

## Doğrulama kuralları

| Alan   | Kurallar |
|--------|----------|
| Ad     | Zorunlu, 2–50 karakter, yalnızca harf (Türkçe karakterler dahil), boşluk, `'` ve `-` |
| E-posta | Zorunlu, en fazla 254 karakter, `kullanici@alanadi.uzanti` biçimi |
| Şifre  | Zorunlu, 8–128 karakter, en az bir küçük harf, bir büyük harf ve bir rakam |

Hatalar kullanıcı bir alandan ayrıldığında gösterilir, sonrasında yazarken anlık güncellenir.

## Çalıştırma

ES modülleri `file://` üzerinden yüklenemediği için sayfayı bir yerel sunucuyla açın:

```
python -m http.server 8000
```

Ardından tarayıcıda <http://localhost:8000> adresine gidin.
(Alternatif: VS Code "Live Server" eklentisi.)

## Testler

Node.js 20+ gerekir; ek paket kurulumu gerekmez.

```
npm test
```

## Not

Form henüz bir sunucuya bağlı değildir; başarılı gönderimde yalnızca bir onay mesajı gösterilir.
Gerçek API çağrısı `js/app.js` içindeki submit işleyicisine eklenmelidir.
