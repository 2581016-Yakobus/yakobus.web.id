// NIM Yakobus Toda: 2581016 -> dua digit terakhir "16" -> post nomor 16
const NIM = '2581016';
const BASE_URL = 'https://jsonplaceholder.typicode.com/posts/';

function getPostId(nim) {
  const lastTwo = Number(nim.slice(-2));

  if (lastTwo === 0) {
    return 100;
  }

  return lastTwo;
}

const postId = getPostId(NIM);
const url = BASE_URL + postId;

const statusBox = document.getElementById('status');
const container = document.getElementById('postContainer');

document.getElementById('postUrl').textContent = url;

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function showLoading() {
  container.innerHTML = '';
  statusBox.innerHTML = '<div class="flex items-center gap-4 rounded-xl border border-white/10 bg-[#141414] p-6">' +
    '<span class="h-6 w-6 animate-spin rounded-full border-4 border-white/20 border-t-[#fa582d]" aria-hidden="true"></span>' +
    '<p>Memuat data post...</p></div>';
}

function showError(message) {
  container.innerHTML = '';
  statusBox.innerHTML = '<div class="rounded-xl border border-red-400 bg-red-950/60 p-6 text-red-200">' +
    '<p class="mb-4 font-semibold">Gagal memuat data: ' + escapeHtml(message) + '</p>' +
    '<button type="button" id="retryBtn" class="rounded-full bg-[#fa582d] px-6 py-3 font-semibold text-white transition duration-200 hover:bg-[#d94a22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ad3de] active:scale-95">Coba lagi</button></div>';
  document.getElementById('retryBtn').addEventListener('click', loadPost);
}

function showPost(post) {
  statusBox.innerHTML = '';
  container.innerHTML = '<article class="rounded-xl border border-white/10 bg-gradient-to-br from-[#1f1f1f] to-[#0a0a0a] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#fa582d] md:p-10">' +
    '<dl>' +
    '<dt class="text-sm font-bold tracking-[0.2em] text-gray-400">POST ID</dt>' +
    '<dd class="mb-6 mt-1 text-5xl font-extrabold text-[#fa582d]">' + escapeHtml(String(post.id)) + '</dd>' +
    '<dt class="text-sm font-bold tracking-[0.2em] text-gray-400">TITLE</dt>' +
    '<dd class="mb-6 mt-1 text-2xl font-bold leading-snug">' + escapeHtml(post.title) + '</dd>' +
    '<dt class="text-sm font-bold tracking-[0.2em] text-gray-400">BODY</dt>' +
    '<dd class="mt-1 whitespace-pre-line text-lg leading-relaxed text-gray-200">' + escapeHtml(post.body) + '</dd>' +
    '</dl></article>';
}

async function loadPost() {
  showLoading();

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('server mengembalikan status ' + response.status);
    }

    const post = await response.json();

    if (!post || !post.id) {
      throw new Error('post tidak ditemukan');
    }

    showPost(post);
  } catch (error) {
    showError(error.message);
  }
}

loadPost();