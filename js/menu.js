// Функция инициализации мобильного меню. Вызывается один раз при загрузке страницы.
export const initMenu = () => {
  // Кнопка-гамбургер (переключатель меню).
  const button = document.querySelector('.menu-toggle');
  // Само меню навигации.
  const navigation = document.querySelector('#main-navigation');
  // Шапка сайта — нужна, чтобы понять, был ли клик внутри шапки.
  const header = document.querySelector('.header');
  // Медиа-запрос: true, когда ширина окна ≤ 1024px (мобильная/планшетная версия).
  const mobile = window.matchMedia('(max-width: 1024px)');
  // Открыто ли меню сейчас.
  let isOpen = false;

  // Устанавливает состояние меню: открыто/закрыто.
  const setOpen = (value) => {
    // Открыть меню можно только в мобильной версии.
    isOpen = mobile.matches && value;
    // В мобильной версии меню скрыто, если не открыто. В десктопной — всегда видно.
    navigation.hidden = mobile.matches && !isOpen;
    // Для скринридеров: сообщаем, развёрнуто ли меню.
    button.setAttribute('aria-expanded', String(isOpen));
    // Подпись кнопки: «Закрыть меню» или «Открыть меню».
    button.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  };

  // Показываем кнопку-гамбургер (в HTML она изначально скрыта).
  button.hidden = false;
  // Начальное состояние: меню закрыто.
  setOpen(false);
  // Клик по кнопке переключает меню.
  button.addEventListener('click', () => setOpen(!isOpen));

  // Делегирование: один обработчик для всех ссылок меню.
  navigation.addEventListener('click', (event) => {
    // Ищем ближайшую ссылку, по которой кликнули.
    const link = event.target.closest('a');
    // Если клик не по ссылке или мы не в мобильной версии — ничего не делаем.
    if (!link || !mobile.matches) return;
    // Закрываем меню после перехода по ссылке.
    setOpen(false);
    // Находим раздел, к которому ведёт ссылка (по её href).
    const target = document.querySelector(link.getAttribute('href'));
    // Делаем раздел фокусируемым и переводим на него фокус без прокрутки.
    target?.setAttribute('tabindex', '-1');
    target?.focus({ preventScroll: true });
  });

  // Закрытие меню по клавише Escape.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen) {
      // Закрываем меню и возвращаем фокус на кнопку.
      setOpen(false);
      button.focus();
    }
  });

  // Закрытие меню при клике вне шапки.
  document.addEventListener('click', (event) => {
    if (isOpen && !header.contains(event.target)) setOpen(false);
  });

  // При переходе между мобильной и десктопной версией меню закрывается.
  mobile.addEventListener('change', () => setOpen(false));
};
