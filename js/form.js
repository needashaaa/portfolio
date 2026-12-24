// Импорт функции показа модального окна с заявкой.
import { showRequest } from './request-dialog.js';

// Проверяет одно поле и возвращает текст ошибки (или пустую строку, если всё ок).
const getError = (field) => {
  // Значение поля без пробелов по краям.
  const value = field.value.trim();
  // Если поле пустое — своя подсказка для select и для остальных.
  if (!value) return field.tagName === 'SELECT' ? 'Выбери класс.' : 'Заполни это поле.';

  // Отдельная проверка для телефона.
  if (field.name === 'phone') {
    // Оставляем только цифры.
    const digits = value.replace(/\D/g, '');
    // Проверяем допустимые символы и количество цифр (10–15).
    if (!/^\+?[\d\s()-]+$/.test(value) || digits.length < 10 || digits.length > 15) {
      return 'Укажи номер: от 10 до 15 цифр. Можно использовать +, пробелы, скобки и дефисы.';
    }
  } else if (field.tagName === 'SELECT') {
    // Для select допустимы только значения 9, 10, 11.
    if (!['9', '10', '11'].includes(value)) return 'Выбери класс из списка.';
  } else if (value.length < 2 || !/^[\p{L}\p{M}][\p{L}\p{M}\s'’\-]*$/u.test(value)) {
    // Для текстовых полей: минимум 2 буквы, допустимы пробел, апостроф и дефис.
    return 'Введи не менее двух букв. Допустимы пробел, апостроф и дефис.';
  }
  // Ошибок нет.
  return '';
};

// Показывает ошибку под полем и помечает поле как невалидное.
const validateField = (field) => {
  const message = getError(field);
  // Текст ошибки в элемент с id "<id поля>-error".
  document.querySelector(`#${field.id}-error`).textContent = message;
  // Атрибут для доступности и стилей.
  field.setAttribute('aria-invalid', String(Boolean(message)));
  // Встроенная валидация браузера.
  field.setCustomValidity(message);
  return !message;
};

// Собирает текст заявки из данных формы.
const buildRequest = (form) => {
  const data = new FormData(form);
  return [
    'Здравствуйте! Хочу записаться на консультацию по поступлению.',
    '',
    `Фамилия: ${data.get('surname').trim()}`,
    `Имя: ${data.get('name').trim()}`,
    `Класс: ${data.get('school-class')}`,
    `Телефон: ${data.get('phone').trim()}`,
    '',
    'Подскажите, пожалуйста, доступное время и условия консультации.',
  ].join('\n');
};

// Инициализация формы записи.
export const initForm = () => {
  // Форма и её поля.
  const form = document.querySelector('#consultation-form');
  const fields = [...form.querySelectorAll('input, select')];
  // Общее сообщение об ошибке.
  const summary = document.querySelector('#form-summary');

  // required остаётся в HTML; при включённом JS показываем свои подсказки.
  form.noValidate = true;
  // Кнопка отправки активна (в HTML могла быть disabled).
  form.querySelector('button[type="submit"]').disabled = false;

  // При вводе: перепроверяем только уже невалидные поля.
  form.addEventListener('input', (event) => {
    if (fields.includes(event.target) && event.target.getAttribute('aria-invalid') === 'true') {
      validateField(event.target);
    }
    summary.hidden = true;
  });

  // При изменении (например, select): проверяем поле.
  form.addEventListener('change', (event) => {
    if (fields.includes(event.target)) validateField(event.target);
    summary.hidden = true;
  });

  // Отправка формы.
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    // Проверяем все поля, собираем невалидные.
    const invalid = fields.filter((field) => !validateField(field));
    summary.hidden = invalid.length === 0;
    if (invalid.length) {
      summary.textContent = 'Проверь выделенные поля: под ними есть подсказки.';
      // Фокус на первое невалидное поле.
      invalid[0].focus();
      return;
    }
    // Всё валидно — показываем окно с заявкой.
    showRequest(buildRequest(form));
  });
};
