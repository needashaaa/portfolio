export const initMenu = () => {
  const button = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#main-navigation');
  const header = document.querySelector('.header');
  const mobile = window.matchMedia('(max-width: 1024px)');
  let isOpen = false;

  const setOpen = (value) => {
    isOpen = mobile.matches && value;
    navigation.hidden = mobile.matches && !isOpen;
    button.setAttribute('aria-expanded', String(isOpen));
    button.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  };

  button.hidden = false;
  setOpen(false);
  button.addEventListener('click', () => setOpen(!isOpen));

  // Делегирование: один обработчик для всех ссылок меню.
  navigation.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link || !mobile.matches) return;
    setOpen(false);
    const target = document.querySelector(link.getAttribute('href'));
    target?.setAttribute('tabindex', '-1');
    target?.focus({ preventScroll: true });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen) {
      setOpen(false);
      button.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (isOpen && !header.contains(event.target)) setOpen(false);
  });

  mobile.addEventListener('change', () => setOpen(false));
};
