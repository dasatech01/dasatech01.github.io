const menuBtn = document.getElementById('menuBtn');
const menuOverlay = document.getElementById('menuOverlay');

menuBtn.addEventListener('click', () => {
  const isActive = menuOverlay.classList.contains('active');
  menuOverlay.classList.toggle('active');
  menuBtn.textContent = isActive ? 'MENU' : 'CLOSE';
  menuBtn.setAttribute('aria-expanded', !isActive);
});

function closeMenu() {
  menuOverlay.classList.remove('active');
  menuBtn.textContent = 'MENU';
  menuBtn.setAttribute('aria-expanded', false);
}
