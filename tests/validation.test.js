import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  validateName,
  validateEmail,
  validatePassword,
  validateSignupForm,
} from '../js/validation.js';

describe('validateName', () => {
  it('geçerli adları kabul eder', () => {
    assert.equal(validateName('Ada Lovelace'), null);
    assert.equal(validateName('Çağrı Öztürk'), null);
    assert.equal(validateName("O'Brien"), null);
    assert.equal(validateName('Ayşe-Nur'), null);
  });

  it('baştaki ve sondaki boşlukları yok sayar', () => {
    assert.equal(validateName('  Ali  '), null);
  });

  it('boş veya yalnızca boşluk içeren değeri reddeder', () => {
    assert.equal(validateName(''), 'Ad alanı zorunludur.');
    assert.equal(validateName('   '), 'Ad alanı zorunludur.');
    assert.equal(validateName(undefined), 'Ad alanı zorunludur.');
  });

  it('çok kısa adları reddeder', () => {
    assert.match(validateName('A'), /en az 2 karakter/);
  });

  it('çok uzun adları reddeder', () => {
    assert.equal(validateName('a'.repeat(50)), null);
    assert.match(validateName('a'.repeat(51)), /en fazla 50 karakter/);
  });

  it('rakam ve özel karakter içeren adları reddeder', () => {
    assert.match(validateName('Ali123'), /yalnızca harf/);
    assert.match(validateName('Ali <script>'), /yalnızca harf/);
  });
});

describe('validateEmail', () => {
  it('geçerli e-posta adreslerini kabul eder', () => {
    assert.equal(validateEmail('kullanici@ornek.com'), null);
    assert.equal(validateEmail('ad.soyad+etiket@alt.ornek.com.tr'), null);
  });

  it('baştaki ve sondaki boşlukları yok sayar', () => {
    assert.equal(validateEmail('  kullanici@ornek.com  '), null);
  });

  it('boş değeri reddeder', () => {
    assert.equal(validateEmail(''), 'E-posta alanı zorunludur.');
    assert.equal(validateEmail(null), 'E-posta alanı zorunludur.');
  });

  it('hatalı biçimleri reddeder', () => {
    const invalid = [
      'kullanici',
      'kullanici@',
      '@ornek.com',
      'kullanici@ornek',
      'kullanici@ornek.c',
      'kullanici@.com',
      'kullanici@ornek..com',
      'kul lanici@ornek.com',
      'kullanici@@ornek.com',
    ];
    for (const email of invalid) {
      assert.equal(validateEmail(email), 'Geçerli bir e-posta adresi girin.', email);
    }
  });

  it('254 karakterden uzun adresleri reddeder', () => {
    const longEmail = `${'a'.repeat(250)}@ornek.com`;
    assert.equal(validateEmail(longEmail), 'E-posta adresi çok uzun.');
  });
});

describe('validatePassword', () => {
  it('kurallara uyan şifreyi kabul eder', () => {
    assert.equal(validatePassword('Guvenli123'), null);
    assert.equal(validatePassword('şİfre1234'), null);
  });

  it('tam 8 karakterlik şifreyi kabul eder', () => {
    assert.equal(validatePassword('Abcdef12'), null);
  });

  it('boş şifreyi reddeder', () => {
    assert.equal(validatePassword(''), 'Şifre alanı zorunludur.');
    assert.equal(validatePassword(undefined), 'Şifre alanı zorunludur.');
  });

  it('8 karakterden kısa şifreyi reddeder', () => {
    assert.match(validatePassword('Abcde12'), /en az 8 karakter/);
  });

  it('128 karakterden uzun şifreyi reddeder', () => {
    assert.match(validatePassword(`Aa1${'x'.repeat(126)}`), /en fazla 128 karakter/);
  });

  it('küçük harf içermeyen şifreyi reddeder', () => {
    assert.match(validatePassword('ABCDEFG1'), /küçük harf/);
  });

  it('büyük harf içermeyen şifreyi reddeder', () => {
    assert.match(validatePassword('abcdefg1'), /büyük harf/);
  });

  it('rakam içermeyen şifreyi reddeder', () => {
    assert.match(validatePassword('Abcdefgh'), /rakam/);
  });

  it('şifreyi kırpmaz; boşluklar uzunluğa dahildir', () => {
    assert.equal(validatePassword('  Abc12  '), null);
  });
});

describe('validateSignupForm', () => {
  it('tüm alanlar geçerliyse isValid true döner', () => {
    const result = validateSignupForm({
      name: 'Ada Lovelace',
      email: 'ada@ornek.com',
      password: 'Guvenli123',
    });
    assert.deepEqual(result, { isValid: true, errors: {} });
  });

  it('boş formda tüm alanlar için hata döner', () => {
    const result = validateSignupForm({ name: '', email: '', password: '' });
    assert.equal(result.isValid, false);
    assert.deepEqual(Object.keys(result.errors).sort(), ['email', 'name', 'password']);
  });

  it('yalnızca hatalı alanları raporlar', () => {
    const result = validateSignupForm({
      name: 'Ada Lovelace',
      email: 'gecersiz',
      password: 'Guvenli123',
    });
    assert.equal(result.isValid, false);
    assert.deepEqual(result.errors, { email: 'Geçerli bir e-posta adresi girin.' });
  });

  it('argüman verilmezse hata fırlatmaz', () => {
    const result = validateSignupForm();
    assert.equal(result.isValid, false);
    assert.equal(Object.keys(result.errors).length, 3);
  });
});
