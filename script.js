/* ScaleFintech — інтерактивність сайту */

const header = document.getElementById('header');
const toTop = document.getElementById('toTop');
const modal = document.getElementById('modal');
const leadForm = document.getElementById('leadForm');
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

/* Шапка змінює фон при прокручуванні, кнопка «Вгору» з'являється після 400 px */
function handleScroll() {
  header.classList.toggle('scrolled', window.scrollY > 60);
  toTop.classList.toggle('visible', window.scrollY > 400);
}
window.addEventListener('scroll', handleScroll);
handleScroll();

toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* Поступова поява блоків при прокручуванні */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const siblings = [...entry.target.parentElement.querySelectorAll('.animate-on-scroll')];
    setTimeout(() => entry.target.classList.add('visible'), siblings.indexOf(entry.target) * 120);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));

/* Модальне вікно: відкриття, закриття кнопкою, кліком поза вікном і клавішею Esc */
function openModal() {
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('leadName').focus(), 50);
}

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-open-modal]').forEach((btn) => btn.addEventListener('click', openModal));
document.querySelectorAll('[data-close-modal]').forEach((btn) => btn.addEventListener('click', closeModal));
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* Валідація форми перед відправленням */
function setError(id, message) {
  document.getElementById(id).textContent = message;
  return message === '';
}

leadForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('leadName').value.trim();
  const email = document.getElementById('leadEmail').value.trim();
  const message = document.getElementById('leadMessage').value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const results = [
    setError('leadName-error', name ? '' : "Введіть ім'я"),
    setError('leadEmail-error', emailPattern.test(email) ? '' : 'Введіть коректну пошту'),
    setError('leadMessage-error', message ? '' : 'Введіть повідомлення')
  ];
  if (!results.every(Boolean)) return;

  leadForm.reset();
  const success = document.getElementById('formSuccess');
  success.hidden = false;
  setTimeout(() => {
    success.hidden = true;
    closeModal();
  }, 2500);
});

/* Мобільне меню («бургер») */
burger.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('nav--open');
  burger.setAttribute('aria-expanded', isOpen);
  burger.querySelector('use').setAttribute('href', isOpen ? '#icon-xmark' : '#icon-bars');
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('nav--open');
    burger.setAttribute('aria-expanded', 'false');
    burger.querySelector('use').setAttribute('href', '#icon-bars');
  });
});
