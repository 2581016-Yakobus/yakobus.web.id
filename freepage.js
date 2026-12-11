// Halaman Free Page: Mini portfolio proyek kuliah dengan filter kategori
const projects = [
  {
    title: 'Website Profil Responsif Tailwind',
    category: 'Web',
    year: '2026',
    image: 'img/proyek-coding.jpeg',
    summary: 'Halaman multi-halaman dengan layout grid/flex, navigasi responsif, dan komponen interaktif menggunakan Tailwind CSS.',
    tools: ['HTML', 'Tailwind CSS', 'JavaScript']
  },
  {
    title: 'Sistem Pelacakan Inventaris Departemen',
    category: 'Database',
    year: '2025',
    image: 'img/kerja-admin.jpeg',
    summary: 'Pencatatan dan rekap inventaris aset serta arsip laporan untuk membantu efisiensi pelacakan sekitar 30%.',
    tools: ['Spreadsheet', 'Dokumentasi', 'Administrasi']
  },
  {
    title: 'Monitoring Suhu & Kelembapan IoT',
    category: 'IoT',
    year: '2025',
    image: 'img/kerja-fotokopi.jpeg',
    summary: 'Rancangan proyek pemantauan kondisi ruang dan notifikasi ambang batas sensor berbasis mikrokontroler.',
    tools: ['Sensor', 'Mikrokontroler', 'Serial Monitor']
  },
  {
    title: 'Aplikasi Kasir & Rekap Operasional Harian',
    category: 'Java',
    year: '2025',
    image: 'img/kerja-kasir.jpeg',
    summary: 'Latihan logika transaksi, perhitungan total belanja, dan rekap laporan kasir menggunakan pemrograman Java.',
    tools: ['Java', 'OOP', 'Validasi Input']
  }
];

const filters = ['Semua', 'Web', 'IoT', 'Database', 'Java'];
let activeCategory = 'Semua';

const filterBar = document.getElementById('filterBar');
const projectGrid = document.getElementById('projectGrid');

function renderFilters() {
  filterBar.innerHTML = filters.map(function (category) {
    const isSelected = category === activeCategory;
    const activeClass = isSelected
      ? 'bg-[#fa582d] text-white border-[#fa582d]'
      : 'bg-[#141414] text-gray-300 border-white/20 hover:border-[#fa582d] hover:text-white';

    return '<button type="button" data-category="' + category + '" aria-pressed="' + isSelected + '" ' +
      'class="rounded-full border px-5 py-2.5 text-sm font-semibold transition duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ad3de] ' + activeClass + '">' +
      category + '</button>';
  }).join('');
}

function renderProjects() {
  const filtered = activeCategory === 'Semua'
    ? projects
    : projects.filter(function (item) {
        return item.category === activeCategory;
      });

  projectGrid.innerHTML = filtered.map(function (item) {
    const badges = item.tools.map(function (tool) {
      return '<span class="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-gray-200">' + tool + '</span>';
    }).join('');

    return '<article class="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141414] transition duration-200 hover:-translate-y-1 hover:border-[#fa582d]/60">' +
      '<div data-wave-photo class="relative h-48 w-full overflow-hidden bg-black">' +
      '<img src="' + item.image + '" alt="' + item.title + '" class="relative z-10 h-full w-full object-cover object-center">' +
      '</div>' +
      '<div class="flex flex-1 flex-col justify-between p-6">' +
      '<div>' +
      '<div class="mb-3 flex items-center justify-between gap-2 text-xs font-bold tracking-wider text-[#fa582d]">' +
      '<span>' + item.category.toUpperCase() + '</span>' +
      '<span class="text-gray-400">' + item.year + '</span>' +
      '</div>' +
      '<h2 class="text-xl font-bold text-white">' + item.title + '</h2>' +
      '<p class="mt-3 text-sm leading-relaxed text-gray-300">' + item.summary + '</p>' +
      '</div>' +
      '<div class="mt-5 flex flex-wrap gap-2">' + badges + '</div>' +
      '</div></article>';
  }).join('');
}

filterBar.addEventListener('click', function (event) {
  const btn = event.target.closest('button[data-category]');
  if (!btn) {
    return;
  }

  activeCategory = btn.dataset.category;
  renderFilters();
  renderProjects();
});

renderFilters();
renderProjects();