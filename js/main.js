// ═══════════════════════════════
// GALERÍA (miniaturas → imagen completa)
// ═══════════════════════════════
(function () {
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  document.querySelectorAll('.thumb').forEach(t => {
    t.addEventListener('click', () => {
      modalImg.src = t.dataset.full;
      modal.classList.add('open');
    });
  });
  modal.addEventListener('click', () => modal.classList.remove('open'));
})();

// ═══════════════════════════════
// TRAILER POPUP
// ═══════════════════════════════
function closeTrailerModal() {
  const modal = document.getElementById('trailerModal');
  const iframe = document.getElementById('trailerIframe');
  if (!modal || modal.style.display === 'none') return;
  iframe.src = '';
  modal.style.opacity = '0';
  setTimeout(() => { modal.style.display = 'none'; }, 300);
}

document.getElementById('trailerModal').addEventListener('click', function (e) {
  if (e.target === this) closeTrailerModal();
});
document.querySelector('#trailerModal .trailer-close').addEventListener('click', closeTrailerModal);

document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  closeTrailerModal();
  document.getElementById('modal').classList.remove('open');
});

// Año del footer siempre actualizado
document.getElementById('year').textContent = new Date().getFullYear();

