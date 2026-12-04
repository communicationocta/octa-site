const viewer = document.querySelector('.gallery-viewer');
const enlarged = viewer.querySelector('img');
const count = viewer.querySelector('.gallery-count');
let photos = [];
let index = 0;
let series = "";

function showPhoto(nextIndex) {
  index = (nextIndex + photos.length) % photos.length;
  const link = photos[index];
  enlarged.src = link.href;
  enlarged.alt = link.querySelector('img').alt;
  count.textContent = `${series} / ${index + 1} sur ${photos.length}`;
}

document.querySelectorAll('.photo-gallery-grid').forEach((grid) => {
  const links = Array.from(grid.querySelectorAll('.gallery-image'));
  grid.addEventListener('click', (event) => {
    const link = event.target.closest('.gallery-image');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    photos = links;
    series = grid.closest("section")?.querySelector("h2")?.textContent ?? "Galerie";
    showPhoto(links.indexOf(link));
    viewer.showModal();
  });
});
viewer.querySelector('.gallery-close').addEventListener('click', () => viewer.close());
viewer.querySelector('.gallery-prev').addEventListener('click', () => showPhoto(index - 1));
viewer.querySelector('.gallery-next').addEventListener('click', () => showPhoto(index + 1));
viewer.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showPhoto(index - 1);
  if (event.key === 'ArrowRight') showPhoto(index + 1);
});
