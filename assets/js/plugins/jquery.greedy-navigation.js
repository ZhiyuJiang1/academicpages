/*
 * Greedy Navigation, adapted from http://codepen.io/lukejacksonn/pen/PwmwWV
 * Measure the current labels again after font loading and viewport changes.
 */
(function () {
  var nav = document.getElementById('site-nav');
  if (!nav) return;
  var button = nav.querySelector('button');
  var visible = nav.querySelector('.visible-links');
  var overflow = nav.querySelector('.hidden-links');

  function toggle(open) {
    button.setAttribute('aria-expanded', String(open));
    button.classList.toggle('close', open);
    overflow.classList.toggle('hidden', !open);
  }

  function fit() {
    while (overflow.firstElementChild) visible.appendChild(overflow.firstElementChild);
    button.classList.toggle('hidden', visible.offsetWidth <= nav.clientWidth);
    var available = nav.clientWidth - button.offsetWidth;
    // Always leave Home in place, including when the viewport is very narrow.
    while (visible.childElementCount > 1 && visible.offsetWidth > available) {
      overflow.insertBefore(visible.lastElementChild, overflow.firstElementChild);
    }
    if (!overflow.childElementCount) toggle(false);
  }

  button.addEventListener('click', function () {
    toggle(overflow.classList.contains('hidden'));
  });
  document.addEventListener('click', function (event) {
    if (!nav.contains(event.target)) toggle(false);
  });
  nav.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      toggle(false);
      button.focus();
    }
  });
  window.addEventListener('resize', fit);
  if (document.fonts) document.fonts.ready.then(fit);
  fit();
})();
