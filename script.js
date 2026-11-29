// ---------- Bar pengumuman ----------
const messages = [
  'Terbuka untuk peluang kerja di bidang administrasi dan pengelolaan data.',
  'Saat ini bekerja sebagai staf layanan dan operasional di OMI Market.'
];
let messageIndex = 0;
const annText = document.getElementById('annText');

function showMessage(step) {
  messageIndex = (messageIndex + step + messages.length) % messages.length;
  annText.textContent = messages[messageIndex];
}

document.getElementById('annPrev').addEventListener('click', function () {
  showMessage(-1);
});

document.getElementById('annNext').addEventListener('click', function () {
  showMessage(1);
});

// ---------- Menu mobile ----------
const mobileMenu = document.getElementById('mobileMenu');

document.getElementById('menuBtn').addEventListener('click', function () {
  mobileMenu.classList.toggle('hidden');
});

mobileMenu.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    mobileMenu.classList.add('hidden');
  });
});

// ---------- Menu informasi kontak ----------
const contactBtn = document.getElementById('contactBtn');
const contactMenu = document.getElementById('contactMenu');

contactBtn.addEventListener('click', function (event) {
  event.stopPropagation();
  contactMenu.classList.toggle('hidden');
});

document.addEventListener('click', function () {
  contactMenu.classList.add('hidden');
});

// ---------- Pencarian ----------
const searchModal = document.getElementById('searchModal');
const searchInput = document.getElementById('searchInput');

document.getElementById('searchBtn').addEventListener('click', function () {
  searchModal.classList.remove('hidden');
  searchInput.focus();
});

document.getElementById('searchClose').addEventListener('click', function () {
  searchModal.classList.add('hidden');
});

searchInput.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    searchModal.classList.add('hidden');
    return;
  }

  if (event.key !== 'Enter') {
    return;
  }

  const keyword = searchInput.value.trim().toLowerCase();
  const sections = document.querySelectorAll('section');

  for (let i = 0; i < sections.length; i++) {
    if (keyword !== '' && sections[i].textContent.toLowerCase().includes(keyword)) {
      searchModal.classList.add('hidden');
      sections[i].scrollIntoView({ behavior: 'smooth' });
      break;
    }
  }
});

// ---------- Tab ----------
document.querySelectorAll('.tab-list').forEach(function (list) {
  const group = list.dataset.group;
  const buttons = list.querySelectorAll('button');

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      buttons.forEach(function (b) {
        b.classList.remove('active');
      });
      button.classList.add('active');

      document.querySelectorAll('.tab-panel[data-group="' + group + '"]').forEach(function (panel) {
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

// ---------- Sub nav aktif ----------
const subLinks = document.querySelectorAll('.sub-link');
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
    link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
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
    formMsg.className = 'text-sm mt-3 text-red-400';
    return;
  }

  const subject = encodeURIComponent('Peluang kerja untuk Yakobus Toda');
  const body = encodeURIComponent('Halo Yakobus, saya menghubungi Anda dari ' + sender + '.');

  formMsg.textContent = 'Membuka aplikasi email Anda...';
  formMsg.className = 'text-sm mt-3 text-green-400';
  window.location.href = 'mailto:yakobustoda04@gmail.com?subject=' + subject + '&body=' + body;
});