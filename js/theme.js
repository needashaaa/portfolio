const STORAGE_KEY = 'needashaaa-theme';

export const initTheme = () => {
  const button = document.querySelector('.theme-toggle');
  const icon = button.querySelector('.theme-icon');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let savedTheme = null;

  // В приватном режиме или при запрете хранилища переключатель всё равно работает.
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (value === 'light' || value === 'dark') savedTheme = value;
  } catch {
    savedTheme = null;
  }

  const applyTheme = (theme) => {
    const isDark = theme === 'dark';
    document.documentElement.dataset.theme = theme;
    button.setAttribute('aria-pressed', String(isDark));
    button.title = isDark ? 'Включить светлую тему' : 'Включить тёмную тему';
    icon.textContent = isDark ? '☀' : '☾';
    document.querySelector('meta[name="theme-color"]').content =
      isDark ? '#1d1725' : '#7440bb';
  };

  applyTheme(savedTheme ?? (systemTheme.matches ? 'dark' : 'light'));
  button.hidden = false;

  button.addEventListener('click', () => {
    savedTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(savedTheme);
    try {
      localStorage.setItem(STORAGE_KEY, savedTheme);
    } catch {
      // Выбор действует до закрытия страницы, даже если его нельзя сохранить.
    }
  });

  systemTheme.addEventListener('change', (event) => {
    if (!savedTheme) applyTheme(event.matches ? 'dark' : 'light');
  });
};
