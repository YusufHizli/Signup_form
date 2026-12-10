// Saf (DOM'dan bağımsız) doğrulama fonksiyonları.
// Her doğrulayıcı geçerli değer için null, aksi halde hata mesajı döndürür.

export const NAME_MIN_LENGTH = 2;
export const NAME_MAX_LENGTH = 50;
export const EMAIL_MAX_LENGTH = 254;
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;

// Unicode harfler (ç, ğ, ı, ö, ş, ü dahil), boşluk, kesme işareti ve tire.
const NAME_PATTERN = /^[\p{L}\s'’-]+$/u;
// Pratik bir kontrol: boşluk içermeyen yerel kısım, @, ve noktalı bir alan adı.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;

export function validateName(value) {
  const name = String(value ?? '').trim();

  if (!name) return 'Ad alanı zorunludur.';
  if (name.length < NAME_MIN_LENGTH) return `Ad en az ${NAME_MIN_LENGTH} karakter olmalıdır.`;
  if (name.length > NAME_MAX_LENGTH) return `Ad en fazla ${NAME_MAX_LENGTH} karakter olabilir.`;
  if (!NAME_PATTERN.test(name)) {
    return 'Ad yalnızca harf, boşluk, kesme işareti ve tire içerebilir.';
  }
  return null;
}

export function validateEmail(value) {
  const email = String(value ?? '').trim();

  if (!email) return 'E-posta alanı zorunludur.';
  if (email.length > EMAIL_MAX_LENGTH) return 'E-posta adresi çok uzun.';
  if (!EMAIL_PATTERN.test(email)) return 'Geçerli bir e-posta adresi girin.';
  return null;
}

// Şifre kırpılmaz: baştaki/sondaki boşluklar şifrenin parçası sayılır.
export function validatePassword(value) {
  const password = String(value ?? '');

  if (!password) return 'Şifre alanı zorunludur.';
  if (password.length < PASSWORD_MIN_LENGTH) {
    return `Şifre en az ${PASSWORD_MIN_LENGTH} karakter olmalıdır.`;
  }
  if (password.length > PASSWORD_MAX_LENGTH) {
    return `Şifre en fazla ${PASSWORD_MAX_LENGTH} karakter olabilir.`;
  }
  if (!/\p{Ll}/u.test(password)) return 'Şifre en az bir küçük harf içermelidir.';
  if (!/\p{Lu}/u.test(password)) return 'Şifre en az bir büyük harf içermelidir.';
  if (!/\p{Nd}/u.test(password)) return 'Şifre en az bir rakam içermelidir.';
  return null;
}

export const fieldValidators = Object.freeze({
  name: validateName,
  email: validateEmail,
  password: validatePassword,
});

// Tüm formu doğrular. errors yalnızca hatalı alanları içerir.
export function validateSignupForm(values = {}) {
  const errors = {};

  for (const [field, validate] of Object.entries(fieldValidators)) {
    const error = validate(values[field]);
    if (error) errors[field] = error;
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}
