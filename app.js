
'use strict';

const form = document.getElementById('form');
const signature = document.getElementById('signature');
const status = document.getElementById('status');
const copy = document.getElementById('copy');

const fields = ['name', 'title', 'email', 'phone'];
const logo = new URL('atlas-logo.png', document.baseURI).href;

// Explicitly make title and phone optional.
document.getElementById('title').removeAttribute('required');
document.getElementById('title').removeAttribute('placeholder');
document.getElementById('phone').removeAttribute('required');

const esc = value => String(value).replace(
  /[&<>"']/g,
  c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c])
);

const read = () => Object.fromEntries(
  fields.map(id => [
    id,
    document.getElementById(id).value.trim()
  ])
);

function getSignature(values) {
  const name = values.name || 'Your Name';
  const title = (values.title || '').trim();
  const email = values.email || 'name@atlasmotion.com';
  const phone = (values.phone || '').trim();

  // Adjust logo height to match the number of information rows.
  const logoHeight = title ? 60 : 45;
  const logoWidth = title ? 171 : 128;

  const link =
    'font-family:Arial,Helvetica,sans-serif;color:#000000;text-decoration:none;font-size:12px;line-height:15px;';

  const emailHref =
    'mailto:' + encodeURIComponent(email).replace(/%40/g, '@');

  const tel = phone.replace(/[^+0-9]/g, '');

  // Only create a title row when a title is entered.
  const titleRow = title
    ? '<div style="line-height:15px;">' + esc(title) + '</div>'
    : '';

  // Only show the phone number and separator when entered.
  const phoneSection = phone
    ? '<span style="white-space:nowrap;">&nbsp;|&nbsp;' +
      (tel
        ? '<a href="tel:' + esc(tel) + '" style="' + link + '">' +
          esc(phone) + '</a>'
        : esc(phone)) +
      '</span>'
    : '';

  return '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;color:#000000;font-size:12px;line-height:15px;"><tbody><tr>' +

    '<td valign="middle" style="vertical-align:middle;padding:0 18px 0 0;border-right:1px solid #A0A0A0;">' +

    '<img src="' + logo +
    '" alt="Atlas" width="' + logoWidth +
    '" height="' + logoHeight +
    '" style="display:block;width:' + logoWidth +
    'px;height:' + logoHeight +
    'px;border:0;outline:none;text-decoration:none;"></td>' +

    '<td valign="middle" style="vertical-align:middle;padding:0 0 0 18px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:15px;color:#000000;">' +

    '<div style="font-weight:700;line-height:15px;font-size:12px;">' +
    esc(name) + '</div>' +

    titleRow +

    '<div style="line-height:15px;"><a href="' +
    esc(emailHref) + '" style="' + link + '">' +
    esc(email) + '</a>' +

    phoneSection +

    '</div>' +

    '<div style="line-height:15px;"><a href="https://atlasmotion.com" style="' +
    link + 'text-decoration:underline;">www.atlasmotion.com</a></div>' +

    '</td></tr></tbody></table>';
}

function textSignature(v) {
  return [
    v.name,
    v.title,
    [v.email, v.phone].filter(Boolean).join(' | '),
    'www.atlasmotion.com'
  ].filter(Boolean).join('\n');
}

function render() {
  signature.innerHTML = getSignature(read());
}

function feedback(msg, error = false) {
  status.textContent = msg;
  status.classList.toggle('error', error);
}

function selectSignature() {
  const selection = window.getSelection();
  const range = document.createRange();

  range.selectNodeContents(signature);
  selection.removeAllRanges();
  selection.addRange(range);
}

function legacyCopy() {
  selectSignature();

  let ok = false;

  try {
    ok = document.execCommand('copy');
  } catch (e) {}

  if (ok) {
    window.getSelection().removeAllRanges();
  }

  return ok;
}

form.addEventListener('input', () => {
  render();
  feedback('');
});

form.addEventListener('reset', () => {
  setTimeout(() => {
    render();
    feedback('');
  }, 0);
});

form.addEventListener('submit', async event => {
  event.preventDefault();

  const v = read();

  // Only name and email are required.
  if (!v.name || !v.email) {
    feedback('Please enter your name and email.', true);
    return;
  }

  const html = getSignature(v);
  const plain = textSignature(v);

  copy.disabled = true;

  try {
    if (!navigator.clipboard || !window.ClipboardItem) {
      throw new Error('Clipboard unavailable');
    }

    await navigator.clipboard.write([
      new ClipboardItem({
        'text/html': new Blob([html], {
          type: 'text/html'
        }),
        'text/plain': new Blob([plain], {
          type: 'text/plain'
        })
      })
    ]);

    feedback('Signature copied. Paste it into Gmail.');

  } catch (e) {
    if (legacyCopy()) {
      feedback('Signature copied. Paste it into Gmail.');
    } else {
      selectSignature();
      feedback(
        'The preview is selected. Press ⌘C or Ctrl+C to copy it.',
        true
      );
    }
  } finally {
    copy.disabled = false;
  }
});

render();

