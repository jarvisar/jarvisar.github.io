// Opens the pictures on a project page in a full-window viewer. Without it, each picture still links to its file.
(() => {
  'use strict';

  const links = [...document.querySelectorAll('.shot > a')];
  if (!links.length || typeof HTMLDialogElement === 'undefined') return;

  const icon = path => `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  const viewer = document.createElement('dialog');
  viewer.className = 'viewer';
  viewer.setAttribute('aria-label', 'Pictures');
  viewer.innerHTML = `
    <img alt="" />
    <p aria-live="polite"><span></span><span></span></p>
    <button type="button" class="prev" aria-label="Previous picture">${icon('M11 3L5 9l6 6')}</button>
    <button type="button" class="next" aria-label="Next picture">${icon('M7 3l6 6-6 6')}</button>
    <button type="button" class="close" aria-label="Close">${icon('M4 4l10 10M14 4L4 14')}</button>`;
  document.body.append(viewer);

  const image = viewer.querySelector('img');
  const [caption, count] = viewer.querySelectorAll('p span');
  let index = 0;

  function show(next) {
    index = (next + links.length) % links.length;
    const link = links[index];
    const thumbnail = link.querySelector('img');
    image.src = link.href;
    image.alt = thumbnail.alt;
    // A bold name is its own line on the page, so it needs a separator here.
    const text = link.closest('figure').querySelector('figcaption');
    const name = text.querySelector('b');
    const rest = [...text.childNodes].filter(node => node !== name).map(node => node.textContent).join('').trim();
    caption.textContent = name ? [name.textContent, rest].filter(Boolean).join(': ') : rest;
    count.textContent = `${index + 1} of ${links.length}`;
    [index + 1, index - 1].forEach(near => {
      new Image().src = links[(near + links.length) % links.length].href;
    });
  }

  links.forEach((link, position) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(position);
      viewer.showModal();
      document.documentElement.style.overflow = 'hidden';
    });
  });

  viewer.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button?.matches('.prev')) show(index - 1);
    else if (button?.matches('.next')) show(index + 1);
    else if (button || event.target === viewer) viewer.close();
  });

  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    else if (event.key === 'ArrowRight') show(index + 1);
  });

  viewer.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    image.removeAttribute('src');
    links[index].focus();
  });

  let startX = null;
  viewer.addEventListener('touchstart', event => {
    startX = event.touches.length === 1 ? event.touches[0].clientX : null;
  }, { passive: true });
  viewer.addEventListener('touchend', event => {
    if (startX === null) return;
    const distance = event.changedTouches[0].clientX - startX;
    if (Math.abs(distance) > 50) show(index + (distance < 0 ? 1 : -1));
    startX = null;
  });
})();
