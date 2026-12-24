// Инициализация анимаций появления. Если библиотека GSAP не загружена — ничего не делаем.
export const initAnimations = () => {
  // При недоступной библиотеке всё содержимое остаётся видимым.
  if (!window.gsap) return;
  // matchMedia от GSAP: позволяет включать анимации только при подходящих настройках.
  const media = window.gsap.matchMedia();

  // Запускаем анимации только если пользователь не просил уменьшить движение.
  media.add('(prefers-reduced-motion: no-preference)', () => {
    // Список запущенных анимаций — чтобы потом откатить их при смене настроек.
    const animations = [];
    // Плавное появление текста первого экрана.
    animations.push(window.gsap.from('.hero-content', {
      opacity: 0,
      y: 20,
      duration: 0.65,
      clearProps: 'opacity,transform',
    }));

    // Если IntersectionObserver недоступен — дальше не идём.
    if (!('IntersectionObserver' in window)) return;
    // Наблюдатель: запускает анимацию, когда элемент появляется в зоне видимости.
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
        // Анимация появления элемента.
        animations.push(window.gsap.from(entry.target, {
          opacity: 0,
          y: 18,
          duration: 0.5,
          clearProps: 'opacity,transform',
        }));
        // Больше не следим за этим элементом.
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    // Подписываемся на все элементы с атрибутом data-reveal.
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    // Функция очистки: вызывается, когда настройки движения меняются.
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.revert());
    };
  });
};
