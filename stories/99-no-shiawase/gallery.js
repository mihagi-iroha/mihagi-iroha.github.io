const gallery = document.getElementById('gallery');

function moveScene(direction) {
  const width = gallery.querySelector('.scene').getBoundingClientRect().width;
  const step = width + parseFloat(getComputedStyle(gallery).gap);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gallery.scrollBy({ left: direction * step, behavior: reduceMotion ? 'instant' : 'smooth' });
}

document.getElementById('previous').addEventListener('click', () => moveScene(-1));
document.getElementById('next').addEventListener('click', () => moveScene(1));
gallery.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    moveScene(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
