import { showRequest } from './request-dialog.js';

const getError = (field) => {
  const value = field.value.trim();
  if (!value) return field.tagName === 'SELECT' ? 'Выбери класс.' : 'Заполни это поле.';

  if (field.name === 'phone') {
    const digits = value.replace(/\D/g, '');
    if (!/^\+?[\d\s()-]+$/.test(value) || digits.length < 10 || digits.length > 15) {
      return 'Укажи номер: от 10 до 15 цифр. Можно использовать +, пробелы, скобки и дефисы.';
    }
  } else if (field.tagName === 'SELECT') {
    if (!['9', '10', '11'].includes(value)) return 'Выбери класс из списка.';
  } else if (value.length < 2 || !/^[\p{L}\p{M}][\p{L}\p{M}\s'’\-]*$/u.test(value)) {
    return 'Введи не менее двух букв. Допустимы пробел, апостроф и дефис.';
  }
  return '';
};

const validateField = (field) => {
  const message = getError(field);
  document.querySelector(`#${field.id}-error`).textContent = message;
  field.setAttribute('aria-invalid', String(Boolean(message)));
  field.setCustomValidity(message);
  return !message;
};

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

export const initForm = () => {
  const form = document.querySelector('#consultation-form');
  const fields = [...form.querySelectorAll('input, select')];
  const summary = document.querySelector('#form-summary');

  // required остаётся в HTML; при включённом JS показываем свои подсказки.
  form.noValidate = true;
  form.querySelector('button[type="submit"]').disabled = false;

  form.addEventListener('input', (event) => {
    if (fields.includes(event.target) && event.target.getAttribute('aria-invalid') === 'true') {
      validateField(event.target);
    }
    summary.hidden = true;
  });

  form.addEventListener('change', (event) => {
    if (fields.includes(event.target)) validateField(event.target);
    summary.hidden = true;
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = fields.filter((field) => !validateField(field));
    summary.hidden = invalid.length === 0;
    if (invalid.length) {
      summary.textContent = 'Проверь выделенные поля: под ними есть подсказки.';
      invalid[0].focus();
      return;
    }
    showRequest(buildRequest(form));
  });
};
