const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const forms = document.querySelectorAll('.signup-form, .contact-form');
forms.forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if (input) {
      input.value = '';
      input.placeholder = 'Thanks — you are on the list.';
    }

    const button = form.querySelector('button');
    if (button) {
      button.textContent = 'Submitted';
    }
  });
});

const year = document.querySelector('[data-year]');
if (year) {
  year.textContent = new Date().getFullYear();
}
