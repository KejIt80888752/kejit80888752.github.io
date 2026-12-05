(function () {
  // Lightbox: any element with [data-lb] opens the image in a fullscreen viewer.
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-lb]'));
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML =
    '<button class="lb-close" aria-label="Close">&times;</button>' +
    '<button class="lb-prev" aria-label="Previous">&#8249;</button>' +
    '<img alt="">' +
    '<button class="lb-next" aria-label="Next">&#8250;</button>' +
    '<div class="cap"></div>';
  document.body.appendChild(box);
  var img = box.querySelector('img');
  var cap = box.querySelector('.cap');
  var current = 0;

  function show(i) {
    if (!items.length) return;
    current = (i + items.length) % items.length;
    var el = items[current];
    img.src = el.getAttribute('data-lb');
    img.alt = el.getAttribute('data-alt') || '';
    cap.textContent = el.getAttribute('data-alt') || '';
  }
  function open(i) { show(i); box.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function close() { box.classList.remove('open'); document.body.style.overflow = ''; }

  items.forEach(function (el, i) {
    el.addEventListener('click', function () { open(i); });
    el.setAttribute('tabindex', '0');
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter') open(i); });
  });
  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(current - 1); });
  box.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(current + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'ArrowLeft') show(current - 1);
  });

  // Mobile menu toggle
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('.site-header nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Enquiry form: builds a WhatsApp message from the visitor's own input.
  // Nothing is sent to our server; the visitor reviews and sends it in WhatsApp.
  var form = document.querySelector('form.enquiry');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var config = form.config.value;
      var msg = form.message.value.trim();
      if (!name || !/^[+0-9 ()-]{10,15}$/.test(phone)) {
        form.querySelector('.err').textContent = 'Please enter your name and a valid phone number.';
        return;
      }
      form.querySelector('.err').textContent = '';
      var text = 'Hi, I am interested in ' + form.getAttribute('data-project') + '.\n' +
        'Name: ' + name + '\nPhone: ' + phone + '\nConfiguration: ' + config +
        (msg ? '\nMessage: ' + msg : '');
      window.open('https://wa.me/' + form.getAttribute('data-wa') + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }
})();
