const RECIPIENT = 'd.sycheva.23@gmail.com';

export const showRequest = (text) => {
  const dialog = document.querySelector('#request-dialog');
  const emailLink = document.querySelector('#email-request');
  const subject = encodeURIComponent('Заявка на консультацию по поступлению');
  emailLink.href = `mailto:${RECIPIENT}?subject=${subject}&body=${encodeURIComponent(text)}`;
  document.querySelector('#request-text').value = text;
  document.querySelector('#copy-status').textContent = '';
  dialog.showModal();
};

export const initDialog = () => {
  const dialog = document.querySelector('#request-dialog');
  const text = document.querySelector('#request-text');
  const copyButton = document.querySelector('#copy-request');
  const status = document.querySelector('#copy-status');

  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom;
    if (outside) dialog.close();
  });

  dialog.addEventListener('close', () => {
    document.querySelector('#consultation-form button[type="submit"]').focus();
  });

  copyButton.addEventListener('click', async () => {
    copyButton.disabled = true;
    try {
      await navigator.clipboard.writeText(text.value);
      status.textContent = 'Текст скопирован. Его можно вставить в письмо.';
    } catch {
      text.focus();
      text.select();
      status.textContent = 'Не удалось скопировать автоматически. Текст выделен — скопируй его вручную.';
    } finally {
      copyButton.disabled = false;
    }
  });
};
