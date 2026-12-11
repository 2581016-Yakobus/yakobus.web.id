// Header, footer, menu, dan pencarian yang sama untuk SEMUA halaman (termasuk index.html)
const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ad3de]';

const pages = [
  { href: 'index.html', label: 'Beranda' },
  { href: 'biodata.html', label: 'Biodata' },
  { href: 'contact_us.html', label: 'Contact Us' },
  { href: 'posts.html', label: 'Posts' },
  { href: 'freepage.html', label: 'Free Page' }
];

const externalLinks = [
  { href: 'https://fti.unai.edu/', label: 'FTI UNAI' },
  { href: 'https://www.unai.edu/', label: 'UNAI Website' }
];

const currentFile = location.pathname.split('/').pop() || 'index.html';

function pageLinks(itemClass) {
  return pages.map(function (page) {
    const current = page.href === currentFile ? ' aria-current="page"' : '';
    return '<a href="' + page.href + '"' + current + ' class="' + itemClass + ' ' + FOCUS + '">' + page.label + '</a>';
  }).join('');
}

function externalNav(itemClass) {
  return externalLinks.map(function (link) {
    return '<a href="' + link.href + '" target="_blank" rel="noopener noreferrer" class="' + itemClass + ' ' + FOCUS + '">' +
      link.label + ' <span aria-hidden="true">&#8599;</span></a>';
  }).join('');
}

const desktopItem = 'border-b-2 border-transparent py-2 text-[15px] font-medium transition-colors duration-200 hover:text-[#fa582d] aria-[current=page]:border-[#fa582d]';
const mobileItem = 'block rounded px-2 py-3 transition-colors duration-200 hover:text-[#fa582d] aria-[current=page]:text-[#fa582d]';
const dropdownItem = 'block px-3 py-2.5 text-sm text-gray-200 transition-colors duration-200 hover:text-[#fa582d]';

const megaMenus = {
  'index.html': {
    cols: [
      { title: 'Ringkasan', links: [['Profil singkat', 'index.html#profil'], ['Angka penting', 'index.html#ringkasan']] },
      { title: 'Perjalanan', links: [['Pengalaman kerja', 'index.html#pengalaman'], ['Pendidikan', 'index.html#pendidikan']] },
      { title: 'Kemampuan', links: [['Keterampilan', 'index.html#keterampilan'], ['Nilai yang dibawa', 'index.html#nilai'], ['Kontak', 'index.html#kontak']] }
    ],
    promo: 'Lihat halaman beranda'
  },
  'biodata.html': {
    cols: [
      { title: 'Data diri', links: [['Informasi pribadi', 'biodata.html#info'], ['Foto', 'biodata.html#info']] },
      { title: 'Kemampuan', links: [['Hobi', 'biodata.html#info'], ['Skills', 'biodata.html#info']] },
      { title: 'Refleksi', links: [['Testimoni kelas', 'biodata.html#testimoni']] }
    ],
    promo: 'Kenalan lebih dekat'
  },
  'contact_us.html': {
    cols: [
      { title: 'Formulir', links: [['Pendaftaran mahasiswa', 'contact_us.html#formulir']] },
      { title: 'Hubungi langsung', links: [['yakobustoda04@gmail.com', 'mailto:yakobustoda04@gmail.com'], ['+62 853-3815-3194', 'tel:+6285338153194']] },
      { title: 'Alamat', links: [['Bandung Barat', 'contact_us.html#formulir']] }
    ],
    promo: 'Isi formulir demonstrasi'
  },
  'posts.html': {
    cols: [
      { title: 'Fetch API', links: [['Data post', 'posts.html#data']] },
      { title: 'Tampilan', links: [['ID, title, dan body', 'posts.html#data']] },
      { title: 'Sumber', links: [['JSONPlaceholder', 'https://jsonplaceholder.typicode.com/']] }
    ],
    promo: 'Lihat data dari API'
  },
  'freepage.html': {
    cols: [
      { title: 'Mini portfolio', links: [['Semua proyek', 'freepage.html#proyek']] },
      { title: 'Kategori', links: [['Web', 'freepage.html#proyek'], ['IoT', 'freepage.html#proyek']] },
      { title: 'Lainnya', links: [['Database', 'freepage.html#proyek'], ['Java', 'freepage.html#proyek']] }
    ],
    promo: 'Lihat proyek saya'
  }
};

const megaBtn = 'inline-flex items-center gap-2.5 rounded-full bg-[#fa582d] px-6 py-3 font-semibold text-white transition duration-200 hover:bg-[#d94a22] active:scale-95 ' + FOCUS;

function megaNav() {
  return pages.map(function (page) {
    const menu = megaMenus[page.href];
    const current = page.href === currentFile ? ' aria-current="page"' : '';

    const columns = menu.cols.map(function (col) {
      const links = col.links.map(function (link) {
        return '<li class="mb-2.5"><a href="' + link[1] + '" class="text-gray-300 transition-colors duration-200 hover:text-white hover:underline ' + FOCUS + '">' + link[0] + '</a></li>';
      }).join('');
      return '<div><p class="mb-3.5 font-bold text-[#fa582d]">' + col.title + '</p><ul>' + links + '</ul></div>';
    }).join('');

    const promo = '<div class="rounded-lg bg-[#262626] p-6"><p class="mb-3.5 font-bold">' + menu.promo + '</p>' +
      '<a href="' + page.href + '" class="' + megaBtn + '">Buka</a></div>';

    return '<div class="group flex h-full items-center">' +
      '<a href="' + page.href + '"' + current + ' class="' + desktopItem + ' ' + FOCUS + '">' + page.label + '</a>' +
      '<div class="absolute inset-x-0 top-20 hidden border-t border-white/10 bg-[#141414] shadow-2xl group-focus-within:block group-hover:block">' +
      '<div class="mx-auto grid max-w-[1400px] grid-cols-4 gap-10 px-12 py-10">' + columns + promo + '</div></div></div>';
  }).join('');
}

const announcementHtml =
  '<a href="#konten" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-black">Lewati ke konten utama</a>' +
  '<div class="flex min-h-[60px] items-center justify-between bg-[#1b1b1b] px-2 py-2 text-center text-[15px] font-semibold md:px-14">' +
  '<button type="button" id="annPrev" aria-label="Pengumuman sebelumnya" class="px-3 text-4xl leading-none ' + FOCUS + '">&lsaquo;</button>' +
  '<p id="annText" aria-live="polite">Terbuka untuk peluang kerja di bidang administrasi dan pengelolaan data.</p>' +
  '<button type="button" id="annNext" aria-label="Pengumuman berikutnya" class="px-3 text-4xl leading-none ' + FOCUS + '">&rsaquo;</button>' +
  '</div>';

const headerHtml =
  '<header class="sticky top-0 z-50 bg-black">' +
  '<div class="flex h-20 items-center gap-6 px-4 md:px-8">' +
  '<a href="index.html" class="flex items-center gap-2.5 whitespace-nowrap text-[26px] font-bold tracking-tight ' + FOCUS + '">' +
  '<span class="grid h-[34px] w-[34px] place-items-center rounded-md bg-[#fa582d] text-sm font-extrabold text-white">YT</span>yakobus toda</a>' +
  '<nav aria-label="Navigasi utama" class="hidden h-full items-center gap-6 xl:flex">' + megaNav() + '</nav>' +
  '<div class="ml-auto hidden items-center gap-4 xl:flex">' +
  '<button type="button" id="searchBtn" aria-label="Cari" class="p-2 transition-colors duration-200 hover:text-[#fa582d] ' + FOCUS + '">' +
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></button>' +
  '<button type="button" aria-label="Bahasa: Indonesia" class="p-2 transition-colors duration-200 hover:text-[#fa582d] ' + FOCUS + '">' +
  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg></button>' +
  '<div class="relative">' +
  '<button type="button" id="contactBtn" aria-expanded="false" aria-controls="contactMenu" class="inline-flex items-center gap-2.5 rounded-full border border-white px-6 py-[11px] font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-black ' + FOCUS + '">Informasi Kontak <span aria-hidden="true" class="text-xs">&#9013;</span></button>' +
  '<div id="contactMenu" class="absolute right-0 top-[52px] hidden min-w-[280px] rounded-[10px] bg-[#1f1f1f] p-3 shadow-2xl">' +
  '<a href="mailto:yakobustoda04@gmail.com" class="' + dropdownItem + ' ' + FOCUS + '">yakobustoda04@gmail.com</a>' +
  '<a href="tel:+6285338153194" class="' + dropdownItem + ' ' + FOCUS + '">+62 853-3815-3194</a>' +
  '<p class="px-3 py-2.5 text-sm text-gray-200">Jl. Kolonel Masturi No. 288, Bandung Barat</p>' +
  '<div class="mt-1 border-t border-white/10 pt-1">' + externalNav(dropdownItem) + '</div>' +
  '</div></div>' +
  '<a href="contact_us.html" class="inline-flex items-center gap-2.5 rounded-full bg-[#fa582d] px-6 py-3 font-semibold text-white transition duration-200 hover:bg-[#d94a22] active:scale-95 ' + FOCUS + '">Hubungi Saya</a>' +
  '</div>' +
  '<button type="button" id="menuBtn" aria-label="Buka menu" aria-expanded="false" aria-controls="mobileMenu" class="ml-auto grid h-11 w-11 place-items-center xl:hidden ' + FOCUS + '">' +
  '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>' +
  '</div>' +
  '<nav id="mobileMenu" aria-label="Navigasi seluler" class="hidden max-h-[calc(100vh-80px)] overflow-y-auto border-t border-white/10 bg-black px-6 py-4 font-semibold xl:hidden">' +
  pageLinks(mobileItem) +
  '<div class="mt-2 border-t border-white/10 pt-2 text-gray-300">' + externalNav(mobileItem) + '</div>' +
  '<a href="contact_us.html" class="mt-4 inline-flex items-center rounded-full bg-[#fa582d] px-6 py-3 font-semibold text-white transition duration-200 hover:bg-[#d94a22] active:scale-95 ' + FOCUS + '">Hubungi Saya</a>' +
  '</nav></header>' +
  '<div id="searchModal" role="dialog" aria-label="Pencarian" class="fixed inset-0 z-[70] hidden bg-black/90 pt-36">' +
  '<div class="mx-auto max-w-[900px] px-6"><div class="flex items-center gap-4">' +
  '<label for="searchInput" class="sr-only">Cari di halaman ini</label>' +
  '<input id="searchInput" type="text" placeholder="Cari di halaman ini" class="min-w-0 flex-1 border-b border-white/40 bg-transparent py-3 text-xl outline-none focus-visible:border-[#fa582d]">' +
  '<button type="button" id="searchClose" aria-label="Tutup pencarian" class="text-3xl ' + FOCUS + '">&times;</button>' +
  '</div></div></div>';

const footerColumns = [
  ['Mulai', [['Hubungi saya', 'contact_us.html'], ['Biodata', 'biodata.html'], ['Proyek', 'freepage.html']]],
  ['Halaman', pages.map(p => [p.label, p.href])],
  ['Pengalaman', [['OMI Market', 'index.html#pengalaman'], ['Dept. Industrial', 'index.html#pengalaman'], ['Staf Fotokopi', 'index.html#pengalaman']]],
  ['Keterampilan', [['Aplikasi kantor', 'index.html#keterampilan'], ['Pengelolaan data', 'index.html#keterampilan']]],
  ['Kampus', externalLinks.map(l => [l.label, l.href])],
  ['Kontak', [['Email', 'mailto:yakobustoda04@gmail.com'], ['Telepon', 'tel:+6285338153194']]]
];

const openColumn = window.matchMedia('(min-width: 768px)').matches ? ' open' : '';

const footerHtml =
  '<footer class="flex flex-col bg-white text-sm text-black">' +
  '<div class="order-2 mx-auto grid w-full max-w-[1400px] gap-5 md:order-none px-6 py-8 md:grid-cols-3 md:gap-8 lg:grid-cols-6">' +
  footerColumns.map(col => '<details' + openColumn + '><summary class="flex cursor-pointer justify-between py-2 text-base font-semibold">' + col[0] + '<span class="md:hidden">&#8964;</span></summary><ul class="mt-2 space-y-3">' +
    col[1].map(l => '<li><a href="' + l[1] + '" class="hover:text-[#fa582d]">' + l[0] + '</a></li>').join('') +
    '</ul></details>').join('') +
  '</div>' +
  '<div class="order-1 mx-auto flex w-full max-w-[1400px] flex-col md:order-none justify-between gap-6 px-6 pb-10 pt-4 lg:flex-row">' +
  '<div><a href="contact_us.html" class="block rounded-full bg-[#fa582d] px-6 py-3 text-center font-semibold lg:inline-block">Hubungi saya</a></div>' +
  '<form id="newsForm" class="w-full lg:max-w-2xl">' +
  '<div class="flex flex-col gap-2 rounded-lg border border-gray-300 p-2 sm:flex-row">' +
  '<input type="email" required aria-label="Email" placeholder="Email" class="min-w-0 flex-1 px-3 py-2">' +
  '<button class="rounded bg-gray-200 px-5 py-3 font-semibold hover:bg-gray-300">Berlangganan</button></div>' +
  '<p id="newsMsg" role="status" class="mt-2 min-h-5">Formulir demonstrasi, data tidak disimpan.</p></form></div>' +
  '<div class="order-3 bg-[#f4f4f2] px-6 py-8 md:order-none text-center md:text-left"><p class="text-2xl font-bold">yakobus toda</p><p class="mt-2">&copy; 2026 Yakobus Toda</p></div></footer>';

document.getElementById('site-header').innerHTML = announcementHtml + headerHtml;
document.getElementById('site-footer').innerHTML = footerHtml;

// ---------- Bar pengumuman (slider) ----------
const messages = [
  'Terbuka untuk peluang kerja di bidang administrasi dan pengelolaan data.',
  'Berpengalaman sebagai staf layanan dan operasional di OMI Market.'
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
const menuBtn = document.getElementById('menuBtn');

menuBtn.addEventListener('click', function () {
  const isHidden = mobileMenu.classList.toggle('hidden');
  menuBtn.setAttribute('aria-expanded', String(!isHidden));
  menuBtn.setAttribute('aria-label', isHidden ? 'Buka menu' : 'Tutup menu');
});

// ---------- Menu informasi kontak ----------
const contactBtn = document.getElementById('contactBtn');
const contactMenu = document.getElementById('contactMenu');

contactBtn.addEventListener('click', function (event) {
  event.stopPropagation();
  const isHidden = contactMenu.classList.toggle('hidden');
  contactBtn.setAttribute('aria-expanded', String(!isHidden));
});

document.addEventListener('click', function (event) {
  if (contactMenu.contains(event.target)) {
    return;
  }

  contactMenu.classList.add('hidden');
  contactBtn.setAttribute('aria-expanded', 'false');
});

// ---------- Pencarian (mencari di bagian halaman yang sedang dibuka) ----------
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
  const sections = document.querySelectorAll('main section');

  for (let i = 0; i < sections.length; i++) {
    if (keyword !== '' && sections[i].textContent.toLowerCase().includes(keyword)) {
      searchModal.classList.add('hidden');
      sections[i].scrollIntoView({ behavior: 'smooth' });
      break;
    }
  }
});

document.addEventListener('submit', function (event) {
  if (event.target.id !== 'newsForm') {
    return;
  }

  event.preventDefault();
  event.target.reset();
  document.getElementById('newsMsg').textContent = 'Validasi berhasil. Ini formulir demonstrasi.';
});