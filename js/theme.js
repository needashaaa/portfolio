// Ключ, под которым выбранная тема хранится в localStorage.
const STORAGE_KEY = 'needashaaa-theme';

// Функция инициализации переключателя темы. Вызывается один раз при загрузке страницы.
export const initTheme = () => {
  // Кнопка переключения темы.
  const button = document.querySelector('.theme-toggle');
  // Иконка внутри кнопки (солнце/луна).
  const icon = button.querySelector('.theme-icon');
  // Системная настройка темы: объект, который сообщает, предпочитает ли система тёмную тему.
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  // Выбранная пользователем тема. null — пользователь ещё не выбирал.
  let savedTheme = null;

  // В приватном режиме или при запрете хранилища переключатель всё равно работает.
  try {
    // Читаем сохранённую тему из localStorage.
    const value = localStorage.getItem(STORAGE_KEY);
    // Принимаем только корректные значения 'light' или 'dark'.
    if (value === 'light' || value === 'dark') savedTheme = value;
  } catch {
    // Если хранилище недоступно — считаем, что тема не выбрана.
    savedTheme = null;
  }

  // Применяет тему к странице: ставит data-theme, обновляет кнопку и meta theme-color.
  const applyTheme = (theme) => {
    // Тёмная тема или нет.
    const isDark = theme === 'dark';
    // Ставим атрибут data-theme на <html> — по нему CSS переключает палитру.
    document.documentElement.dataset.theme = theme;
    // Для скринридеров: сообщаем, нажата ли кнопка (тёмная тема включена).
    button.setAttribute('aria-pressed', String(isDark));
    // Подсказка при наведении: предлагаем переключить на противоположную тему.
    button.title = isDark ? 'Включить светлую тему' : 'Включить тёмную тему';
    // Иконка кнопки: солнце для тёмной темы, луна для светлой.
    icon.textContent = isDark ? '☀' : '☾';
    // Цвет верхней панели браузера на мобильных.
    document.querySelector('meta[name="theme-color"]').content =
      isDark ? '#1d1725' : '#7440bb';
  };

  // Первичное применение темы: сохранённая → системная → светлая.
  applyTheme(savedTheme ?? (systemTheme.matches ? 'dark' : 'light'));
  // Показываем кнопку (в HTML она изначально скрыта атрибутом hidden).
  button.hidden = false;

  // Обработчик клика по кнопке: переключаем тему и сохраняем выбор.
  button.addEventListener('click', () => {
    // Смотрим текущую тему и выбираем противоположную.
    savedTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    // Применяем новую тему.
    applyTheme(savedTheme);
    try {
      // Сохраняем выбор в localStorage.
      localStorage.setItem(STORAGE_KEY, savedTheme);
    } catch {
      // Выбор действует до закрытия страницы, даже если его нельзя сохранить.
    }
  });

  // Если пользователь не выбирал тему вручную — следуем за системной.
  systemTheme.addEventListener('change', (event) => {
    if (!savedTheme) applyTheme(event.matches ? 'dark' : 'light');
  });
};
