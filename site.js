const menu = document.querySelector('#menu');
const toggle = document.querySelector('.toggle');
const dismiss = menu.querySelector('.dismiss');
toggle.addEventListener('click', () => {
  menu.showModal();
  toggle.setAttribute('aria-expanded', 'true');
  dismiss.focus();
});
dismiss.addEventListener('click', () => menu.close());
menu.addEventListener('close', () => {
  toggle.setAttribute('aria-expanded', 'false');
  toggle.focus();
});
menu.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const items = menu.querySelectorAll('button,a');
  const boundary = event.shiftKey ? items[0] : items[items.length - 1];
  if (document.activeElement === boundary) {
    event.preventDefault();
    (event.shiftKey ? items[items.length - 1] : items[0]).focus();
  }
});
const floating = document.querySelector('.float');
const hero = document.querySelector('.hero');
const booking = document.querySelector('.closing .primary');
function updateChat() {
  const box = booking.getBoundingClientRect();
  floating.hidden = hero.getBoundingClientRect().bottom > 0 || (box.bottom >= 0 && box.top < innerHeight);
  floating.inert = floating.hidden;
}
const observer = new IntersectionObserver(updateChat);
observer.observe(hero);
observer.observe(booking);
updateChat();
