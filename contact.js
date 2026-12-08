// Contact: the public email is a forwarding alias (Cloudflare Email Routing on harpsealnails.com),
// put together here so it is not sitting in the HTML for scrapers. The form posts to Web3Forms,
// which emails the message to the inbox tied to WEB3FORMS_KEY. The key is public by design
// (Web3Forms only ever delivers to that one inbox). With no key set, the form falls back to
// opening the visitor's own email app.
(function () {
  var WEB3FORMS_KEY = 'f44d553a-7b02-4bf9-8b2e-ce0dbedfa90e';

  var emailLink = document.querySelector('.js-email');
  var address = '';
  if (emailLink) {
    address = emailLink.getAttribute('data-user') + '@' + emailLink.getAttribute('data-domain');
    emailLink.href = 'mailto:' + address;
  }

  var form = document.getElementById('contact-form');
  if (!form) return;
  var error = form.querySelector('.form-error');
  var ok = form.querySelector('.form-ok');
  var button = form.querySelector('button[type=submit]');

  function show(el, text) {
    if (text) el.textContent = text;
    el.hidden = false;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    error.hidden = true;
    ok.hidden = true;

    var data = new FormData(form);
    var name = String(data.get('name') || '').trim();
    var reply = String(data.get('reply') || '').trim();
    var message = String(data.get('message') || '').trim();
    var topic = String(data.get('topic') || '');

    if (!name || !reply || !message) {
      show(error, 'Please fill in all fields.');
      return;
    }

    var subject = topic + ' — from ' + name;
    var body = message + '\n\n— ' + name + '\nReply to: ' + reply;

    if (!WEB3FORMS_KEY) {
      window.location.href = 'mailto:' + address +
        '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      return;
    }

    button.disabled = true;
    button.textContent = 'Sending…';
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: '[Portfolio] ' + subject,
        from_name: 'Portfolio site',
        name: name,
        reply_to: reply,
        topic: topic,
        message: message,
        botcheck: data.get('botcheck') ? true : ''
      })
    })
      .then(function (res) { return res.json(); })
      .then(function (json) {
        if (!json.success) throw new Error(json.message || 'failed');
        form.reset();
        show(ok);
      })
      .catch(function () {
        show(error, 'Sorry, that did not go through. Please email me instead: ' + address);
      })
      .then(function () {
        button.disabled = false;
        button.textContent = 'Send';
      });
  });
})();
