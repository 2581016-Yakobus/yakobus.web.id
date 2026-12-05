// Filter kategori proyek pada halaman mini portfolio
const filterButtons = document.querySelectorAll('#filters button');
const projects = document.querySelectorAll('.project');
const emptyMsg = document.getElementById('emptyMsg');

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const selected = button.dataset.filter;
    let visible = 0;

    filterButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b === button));
    });

    projects.forEach(function (project) {
      const show = selected === 'all' || project.dataset.category === selected;
      project.classList.toggle('hidden', !show);

      if (show) {
        visible++;
      }
    });

    emptyMsg.classList.toggle('hidden', visible > 0);
  });
});