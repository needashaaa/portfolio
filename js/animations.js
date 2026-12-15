export const initAnimations = () => {
  // При недоступной библиотеке всё содержимое остаётся видимым.
  if (!window.gsap) return;
  const media = window.gsap.matchMedia();

  media.add('(prefers-reduced-motion: no-preference)', () => {
    const animations = [];
    animations.push(window.gsap.from('.hero-content', {
      opacity: 0,
      y: 20,
      duration: 0.65,
      clearProps: 'opacity,transform',
    }));

    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
        animations.push(window.gsap.from(entry.target, {
          opacity: 0,
          y: 18,
          duration: 0.5,
          clearProps: 'opacity,transform',
        }));
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.revert());
    };
  });
};
