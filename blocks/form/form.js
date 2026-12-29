const AUTOCOMPLETE = { name: 'name', phone: 'tel', email: 'email' };

function createField(label, type, detail, id) {
  const isOptional = /^optional$/i.test(detail);
  let input;
  if (type === 'select') {
    input = document.createElement('select');
    ['', ...detail.split(',')].forEach((option) => {
      const item = document.createElement('option');
      item.value = option.trim();
      item.textContent = option.trim() || 'Choose one';
      input.append(item);
    });
  } else if (type === 'textarea') {
    input = document.createElement('textarea');
    input.rows = 4;
  } else {
    input = document.createElement('input');
    input.type = type;
  }
  if (type === 'date') {
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    input.min = today.toISOString().slice(0, 10);
  }
  const range = type === 'number' && detail.match(/^(\d+)\D+(\d+)$/);
  if (range) [, input.min, input.max] = range;
  input.id = id;
  input.required = !isOptional;
  input.autocomplete = AUTOCOMPLETE[label.toLowerCase()] || 'off';

  const text = document.createElement('label');
  text.htmlFor = id;
  text.textContent = isOptional ? `${label} (optional)` : label;
  const field = document.createElement('div');
  field.className = `form-field form-${type}`;
  field.append(text, input);
  return field;
}

/**
 * A practice form: it checks what is typed, shows a message, and sends nothing anywhere.
 * Authored as rows of: label | type | detail.
 * Types: text, email, tel, date, time, number, textarea, select and submit.
 * Detail: "optional", a range such as "1 to 8", the choices for a select,
 * or the message to show for submit.
 * @param {Element} block The form block element
 */
export default function decorate(block) {
  const form = document.createElement('form');
  const status = document.createElement('p');
  status.className = 'form-status';
  status.setAttribute('role', 'status');
  let message = '';

  [...block.children].forEach((row, i) => {
    const [label, type = 'text', detail = ''] = [...row.children].map((cell) => cell.textContent.trim());
    if (type.toLowerCase() === 'submit') {
      message = detail;
      const button = document.createElement('button');
      button.type = 'submit';
      button.className = 'button primary';
      button.textContent = label;
      form.append(button);
    } else if (label) form.append(createField(label, type.toLowerCase(), detail, `form-field-${i}`));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.reset();
    status.textContent = message;
  });
  form.append(status);
  block.replaceChildren(form);
}
