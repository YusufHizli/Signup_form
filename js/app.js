import { fieldValidators, validateSignupForm } from './validation.js';

const form = document.getElementById('signup-form');
const statusEl = document.getElementById('form-status');
const passwordInput = document.getElementById('password');
const passwordToggle = document.getElementById('password-toggle');

// Kullanıcı bir alandan ayrılana kadar hata göstermeyiz; sonrasında anlık doğrularız.
const touchedFields = new Set();

function setFieldError(field, message) {
  const input = form.elements[field];
  const errorEl = document.getElementById(`${field}-error`);

  errorEl.textContent = message ?? '';
  if (message) {
    input.setAttribute('aria-invalid', 'true');
  } else {
    input.removeAttribute('aria-invalid');
  }
}

function setStatus(message, state) {
  statusEl.textContent = message;
  if (state) {
    statusEl.dataset.state = state;
  } else {
    delete statusEl.dataset.state;
  }
}

for (const [field, validate] of Object.entries(fieldValidators)) {
  const input = form.elements[field];

  input.addEventListener('blur', () => {
    touchedFields.add(field);
    setFieldError(field, validate(input.value));
  });

  input.addEventListener('input', () => {
    if (touchedFields.has(field)) setFieldError(field, validate(input.value));
    if (statusEl.dataset.state === 'error') setStatus('', null);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const values = Object.fromEntries(new FormData(form));
  const { isValid, errors } = validateSignupForm(values);

  for (const field of Object.keys(fieldValidators)) {
    touchedFields.add(field);
    setFieldError(field, errors[field]);
  }

  if (!isValid) {
    setStatus('Lütfen işaretli alanları düzeltin.', 'error');
    const firstInvalid = Object.keys(fieldValidators).find((field) => errors[field]);
    form.elements[firstInvalid].focus();
    return;
  }

  // Sunucu bağlantısı yok: gerçek bir API'ye gönderim burada yapılmalıdır.
  setStatus(`Hoş geldin, ${values.name.trim()}! Kaydın başarıyla oluşturuldu.`, 'success');
  form.reset();
  touchedFields.clear();
  for (const field of Object.keys(fieldValidators)) setFieldError(field, null);
});

passwordToggle.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';
  passwordInput.type = isHidden ? 'text' : 'password';
  passwordToggle.textContent = isHidden ? 'Gizle' : 'Göster';
  passwordToggle.setAttribute('aria-pressed', String(isHidden));
  passwordToggle.setAttribute('aria-label', isHidden ? 'Şifreyi gizle' : 'Şifreyi göster');
});
