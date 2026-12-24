// Почта получателя заявки.
const RECIPIENT = 'd.sycheva.23@gmail.com';

// Показывает модальное окно с готовой заявкой.
export const showRequest = (text) => {
  const dialog = document.querySelector('#request-dialog');
  const emailLink = document.querySelector('#email-request');
  // Тема письма, закодированная для mailto-ссылки.
  const subject = encodeURIComponent('Заявка на консультацию по поступлению');
  // Формируем mailto-ссылку с темой и телом письма.
  emailLink.href = `mailto:${RECIPIENT}?subject=${subject}&body=${encodeURIComponent(text)}`;
  // Дублируем текст заявки в textarea.
  document.querySelector('#request-text').value = text;
  // Очищаем сообщение о копировании.
  document.querySelector('#copy-status').textContent = '';
  // Открываем окно как модальное.
  dialog.showModal();
};

// Инициализация модального окна заявки.
export const initDialog = () => {
  const dialog = document.querySelector('#request-dialog');
  const text = document.querySelector('#request-text');
  const copyButton = document.querySelector('#copy-request');
  const status = document.querySelector('#copy-status');

  // Кнопка закрытия окна.
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());

  // Закрытие при клике по затемнённому фону (клик мимо содержимого окна).
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom;
    if (outside) dialog.close();
  });

  // После закрытия возвращаем фокус на кнопку отправки формы.
  dialog.addEventListener('close', () => {
    document.querySelector('#consultation-form button[type="submit"]').focus();
  });

  // Кнопка копирования текста заявки.
  copyButton.addEventListener('click', async () => {
    copyButton.disabled = true;
    try {
      // Копируем в буфер обмена.
      await navigator.clipboard.writeText(text.value);
      status.textContent = 'Текст скопирован. Его можно вставить в письмо.';
    } catch {
      // Если не получилось — выделяем текст для ручного копирования.
      text.focus();
      text.select();
      status.textContent = 'Не удалось скопировать автоматически. Текст выделен — скопируй его вручную.';
    } finally {
      copyButton.disabled = false;
    }
  });
};
