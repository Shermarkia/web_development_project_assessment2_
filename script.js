const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#primary-nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });
}

const tabButtons = document.querySelectorAll('[role="tab"]');
const tabPanels = document.querySelectorAll('[role="tabpanel"]');

function activateTab(button) {
  tabButtons.forEach((tab) => {
    const selected = tab === button;
    tab.setAttribute('aria-selected', String(selected));
    tab.setAttribute('tabindex', selected ? '0' : '-1');
  });

  tabPanels.forEach((panel) => {
    panel.hidden = panel.getAttribute('aria-labelledby') !== button.id;
  });
}

if (tabButtons.length) {
  tabButtons.forEach((button, index) => {
    button.addEventListener('click', () => activateTab(button));
    button.addEventListener('keydown', (event) => {
      const currentIndex = [...tabButtons].indexOf(button);
      let nextIndex = currentIndex;

      if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabButtons.length;
      if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabButtons.length) % tabButtons.length;

      if (nextIndex !== currentIndex) {
        event.preventDefault();
        tabButtons[nextIndex].focus();
        activateTab(tabButtons[nextIndex]);
      }
    });
  });
}

const readingModeToggle = document.querySelector('#reading-mode-toggle');
if (readingModeToggle) {
  readingModeToggle.addEventListener('click', () => {
    const enabled = document.body.classList.toggle('reading-mode');
    readingModeToggle.setAttribute('aria-pressed', String(enabled));
    readingModeToggle.textContent = enabled
      ? 'Turn off easier reading mode'
      : 'Turn on easier reading mode';
  });
}

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Thanks for your message. This is a prototype, so the form is not connected to a server yet.');
  });
}
