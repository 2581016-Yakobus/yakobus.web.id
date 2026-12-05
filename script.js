// Logika khusus halaman index.html.
// Bar pengumuman, menu mobile, menu kontak, dan pencarian ada di layout.js.

// ---------- Tab (gaya aktif dari variant aria-selected di Tailwind) ----------
document.querySelectorAll('[role="tablist"]').forEach(function (list) {
  const group = list.dataset.group;
  const buttons = list.querySelectorAll('[role="tab"]');

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      buttons.forEach(function (b) {
        b.setAttribute('aria-selected', 'false');
      });
      button.setAttribute('aria-selected', 'true');

      document.querySelectorAll('[role="tabpanel"][data-group="' + group + '"]').forEach(function (panel) {
        panel.classList.add('hidden');
      });
      document.getElementById(button.dataset.tab).classList.remove('hidden');
    });
  });
});

// ---------- Carousel (sorotan dan nilai) ----------
function bindScroll(attribute, trackId, distance) {
  const track = document.getElementById(trackId);

  document.querySelectorAll('[' + attribute + ']').forEach(function (button) {
    button.addEventListener('click', function () {
      const direction = Number(button.getAttribute(attribute));
      track.scrollBy({ left: direction * distance, behavior: 'smooth' });
    });
  });
}

bindScroll('data-scroll', 'recTrack', 320);
bindScroll('data-art', 'artTrack', 330);

// ---------- Animasi angka ----------
const counterObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) {
      return;
    }

    const el = entry.target;
    const target = Number(el.dataset.target);
    const step = Math.max(1, Math.round(target / 40));
    let current = 0;

    const timer = setInterval(function () {
      current = Math.min(target, current + step);
      el.textContent = current;
      if (current >= target) {
        clearInterval(timer);
      }
    }, 30);

    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(function (counter) {
  counterObserver.observe(counter);
});

// ---------- Sub nav aktif + tombol kembali ke atas ----------
const subLinks = document.querySelectorAll('nav[aria-label="Navigasi bagian"] a[href^="#"]');
const watched = document.querySelectorAll('#ringkasan, #pengalaman, #pendidikan, #keterampilan, #kontak');
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', function () {
  let currentId = '';

  watched.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 180) {
      currentId = section.id;
    }
  });

  subLinks.forEach(function (link) {
    link.setAttribute('aria-current', String(link.getAttribute('href') === '#' + currentId));
  });

  toTop.classList.toggle('hidden', window.scrollY < 700);
});

toTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---------- Form kontak (membuka aplikasi email) ----------
const contactForm = document.getElementById('contactForm');
const emailInput = document.getElementById('emailInput');
const formMsg = document.getElementById('formMsg');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const sender = emailInput.value.trim();
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!pattern.test(sender)) {
    formMsg.textContent = 'Masukkan alamat email yang valid.';
    formMsg.className = 'mt-3 min-h-5 text-sm text-red-400';
    return;
  }

  const subject = encodeURIComponent('Peluang kerja untuk Yakobus Toda');
  const body = encodeURIComponent('Halo Yakobus, saya menghubungi Anda dari ' + sender + '.');

  formMsg.textContent = 'Membuka aplikasi email Anda...';
  formMsg.className = 'mt-3 min-h-5 text-sm text-green-400';
  window.location.href = 'mailto:yakobustoda04@gmail.com?subject=' + subject + '&body=' + body;
});