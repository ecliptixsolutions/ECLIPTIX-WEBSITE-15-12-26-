const form = document.querySelector('#enquiry-form');
const submit = form.querySelector('button[type="submit"]');
const status = document.querySelector('#enquiry-status');
form.hidden = false;
submit.textContent = 'Continue on WhatsApp ↗';
for (const name of ['name', 'message']) {
 form.elements.namedItem(name).addEventListener('input', event => event.target.setCustomValidity(''));
}
form.addEventListener('submit', event => {
 event.preventDefault();
 for (const name of ['name', 'message']) {
  const field = form.elements.namedItem(name);
  field.setCustomValidity(field.value.trim() ? '' : 'Please complete this field.');
 }
 if (!form.reportValidity()) return;
 const values = new FormData(form);
 if (String(values.get('hp_website') || '').trim()) return;
 const get = name => String(values.get(name) || '').trim();
 const lines = ['New Ecliptix Solutions enquiry', '', 'Name: ' + get('name'), 'Email: ' + get('email')];
 if (get('company')) lines.push('Company: ' + get('company'));
 if (get('phone')) lines.push('Phone: ' + get('phone'));
 if (get('service')) lines.push('Service: ' + get('service'));
 lines.push('', 'Project details:', get('message'));
 const url = 'https://wa.me/919227165991?text=' + encodeURIComponent(lines.join('\n'));
 const link = document.createElement('a');
 link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
 link.textContent = 'Open WhatsApp with my enquiry ↗';
 status.replaceChildren(document.createTextNode('Your message is ready. Tap Send in WhatsApp to deliver it. If WhatsApp did not open, '), link);
 status.dataset.state = 'ready';
 window.open(url, '_blank', 'noopener,noreferrer');
});
