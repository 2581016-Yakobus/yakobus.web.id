// Di layout.js: ganti seluruh blok "const openColumn = window.matchMedia('(min-width: 768px)').matches ? ' open' : '';

const footerHtml = ..." dengan kode ini
const footerColumns = [
  ['Mulai', [['Hubungi saya', 'contact_us.html'], ['Biodata', 'biodata.html'], ['Proyek', 'freepage.html']]],
  ['Halaman', pages.map(p => [p.label, p.href])],
  ['Pengalaman', [['OMI Market', 'index.html#pengalaman'], ['Dept. Industrial', 'index.html#pengalaman'], ['Staf Fotokopi', 'index.html#pengalaman']]],
  ['Keterampilan', [['Aplikasi kantor', 'index.html#keterampilan'], ['Pengelolaan data', 'index.html#keterampilan']]],
  ['Kampus', externalLinks.map(l => [l.label, l.href])],
  ['Kontak', [['Email', 'mailto:yakobustoda04@gmail.com'], ['Telepon', 'tel:+6285338153194']]]
];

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

document.addEventListener('submit', function (event) {
  if (event.target.id !== 'newsForm') {
    return;
  }

  event.preventDefault();
  event.target.reset();
  document.getElementById('newsMsg').textContent = 'Validasi berhasil. Ini formulir demonstrasi.';
});