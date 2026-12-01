// ═══════════════════════════════
// GALERÍA (miniaturas → imagen completa)
// ═══════════════════════════════
(function () {
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  const thumbs = [...document.querySelectorAll('.thumb')];
  let current = 0;

  function show(index) {
    current = (index + thumbs.length) % thumbs.length;
    modalImg.src = thumbs[current].dataset.full;
    modalImg.alt = thumbs[current].getAttribute('aria-label');
  }

  thumbs.forEach((t, i) => {
    t.addEventListener('click', () => {
      show(i);
      modal.classList.add('open');
    });
  });
  modal.addEventListener('click', () => modal.classList.remove('open'));
  modal.querySelector('.modal-prev').addEventListener('click', e => { e.stopPropagation(); show(current - 1); });
  modal.querySelector('.modal-next').addEventListener('click', e => { e.stopPropagation(); show(current + 1); });

  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
  });
})();

// ═══════════════════════════════
// TRAILER POPUP
// ═══════════════════════════════
const trailerSrc = document.getElementById('trailerIframe').dataset.src;
let trailerHideTimer = 0;

function openTrailerModal() {
  const modal = document.getElementById('trailerModal');
  clearTimeout(trailerHideTimer);
  document.getElementById('trailerIframe').src = trailerSrc;
  modal.style.display = 'flex';
  modal.style.opacity = '1';
}

function closeTrailerModal() {
  const modal = document.getElementById('trailerModal');
  const iframe = document.getElementById('trailerIframe');
  if (modal.style.display !== 'flex') return;
  iframe.removeAttribute('src');
  modal.style.opacity = '0';
  trailerHideTimer = setTimeout(() => { modal.style.display = 'none'; }, 300);
}

document.getElementById('trailerModal').addEventListener('click', function (e) {
  if (e.target === this) closeTrailerModal();
});
document.querySelector('#trailerModal .trailer-close').addEventListener('click', closeTrailerModal);
document.querySelector('.btn-trailer').addEventListener('click', openTrailerModal);

document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  closeTrailerModal();
  document.getElementById('modal').classList.remove('open');
});

// Año del footer siempre actualizado
document.getElementById('year').textContent = new Date().getFullYear();

