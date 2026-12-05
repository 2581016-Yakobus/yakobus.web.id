// Validasi form pendaftaran (formulir demonstrasi, data tidak dikirim ke mana pun)
const form = document.getElementById('registrationForm');
const errorSummary = document.getElementById('errorSummary');
const successBox = document.getElementById('successBox');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const digitsOnly = /^[0-9]+$/;
const MIN_PHONE_LENGTH = 10;

const fieldIds = ['fullName', 'nim', 'email', 'major', 'dob', 'gender', 'address', 'phone'];

function setError(id, message) {
  document.getElementById(id + 'Error').textContent = message;

  const input = document.getElementById(id);

  if (input) {
    input.classList.toggle('border-red-400', message !== '');
    input.classList.toggle('border-white/20', message === '');
    input.setAttribute('aria-invalid', String(message !== ''));
  }
}

function validate() {
  const errors = [];

  const fullName = form.fullName.value.trim();
  const nim = form.nim.value.trim();
  const email = form.email.value.trim();
  const major = form.major.value;
  const dob = form.dob.value;
  const gender = form.querySelector('input[name="gender"]:checked');
  const address = form.address.value.trim();
  const phone = form.phone.value.trim();

  const messages = {};

  if (fullName === '') {
    messages.fullName = 'Full Name wajib diisi.';
  }

  if (nim === '') {
    messages.nim = 'Student ID (NIM) wajib diisi.';
  }

  if (email === '') {
    messages.email = 'Email Address wajib diisi.';
  } else if (!emailPattern.test(email)) {
    messages.email = 'Format email tidak valid, contoh: nama@contoh.com.';
  }

  if (major === '') {
    messages.major = 'Pilih Faculty/Major.';
  }

  if (dob === '') {
    messages.dob = 'Date of Birth wajib diisi.';
  } else if (new Date(dob) > new Date()) {
    messages.dob = 'Date of Birth tidak boleh di masa depan.';
  }

  if (!gender) {
    messages.gender = 'Pilih salah satu Gender.';
  }

  if (address === '') {
    messages.address = 'Address wajib diisi.';
  }

  if (phone === '') {
    messages.phone = 'Phone Number wajib diisi.';
  } else if (!digitsOnly.test(phone)) {
    messages.phone = 'Phone Number hanya boleh berisi angka.';
  } else if (phone.length < MIN_PHONE_LENGTH) {
    messages.phone = 'Phone Number minimal ' + MIN_PHONE_LENGTH + ' digit.';
  }

  fieldIds.forEach(function (id) {
    const message = messages[id] || '';
    setError(id, message);

    if (message !== '') {
      errors.push(message);
    }
  });

  return errors;
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  successBox.classList.add('hidden');

  const errors = validate();

  if (errors.length > 0) {
    errorSummary.innerHTML = '<p class="mb-2 font-semibold">Mohon perbaiki ' + errors.length + ' isian berikut:</p><ul class="list-disc pl-5">' +
      errors.map(function (message) {
        return '<li>' + message + '</li>';
      }).join('') + '</ul>';
    errorSummary.classList.remove('hidden');
    errorSummary.focus();
    return;
  }

  errorSummary.classList.add('hidden');
  form.reset();

  fieldIds.forEach(function (id) {
    setError(id, '');
  });

  successBox.textContent = 'Validation successful\u2014this is a demonstration form.';
  successBox.classList.remove('hidden');
  successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Hapus pesan error saat pengguna mulai memperbaiki isian
fieldIds.forEach(function (id) {
  const elements = form.querySelectorAll('[name="' + id + '"]');

  elements.forEach(function (element) {
    element.addEventListener('input', function () {
      setError(id, '');
    });
    element.addEventListener('change', function () {
      setError(id, '');
    });
  });
});