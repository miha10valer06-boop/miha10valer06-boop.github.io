function setupGallery() {
  const hero = document.querySelector('.hero');
  const thumbs = [...document.querySelectorAll('.thumbs a')];
  if (!hero || thumbs.length < 2) return;
  const frame = document.createElement('div');
  frame.className = 'slides';
  hero.before(frame);
  frame.append(hero);
  frame.innerHTML += '<button type="button" aria-label="Previous image">‹</button><button type="button" aria-label="Next image">›</button><output aria-live="polite"></output>';
  const full = frame.querySelector('a');
  let current = 0, start;
  function show(index) {
    current = (index + thumbs.length) % thumbs.length;
    const link = thumbs[current];
    full.href = link.href;
    full.firstChild.src = link.href;
    thumbs.forEach(t => t.setAttribute('aria-current', String(t === link)));
    frame.querySelector('output').textContent = (current + 1) + ' / ' + thumbs.length;
    const strip = link.parentNode;
    strip.scrollLeft = link.offsetLeft - strip.offsetLeft - (strip.clientWidth-link.offsetWidth)/2;
  }
  thumbs.forEach((a,i) => a.onclick = e => {e.preventDefault(); show(i)});
  frame.querySelectorAll('button').forEach((b,i) => b.onclick = () => show(current + (i ? 1 : -1)));
  full.ondragstart = () => false;
  full.ontouchstart = e => {start = e.touches[0]};
  full.ontouchend = e => {
    const end = e.changedTouches[0], dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(40,Math.abs(end.clientY-start.clientY))) {
      e.preventDefault();
      show(current + (dx < 0 ? 1 : -1));
    }
  };
  document.onkeydown = e => {
    if (!frame.isConnected || e.altKey || e.ctrlKey || e.metaKey || e.target.matches('input,select,textarea')) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') show(current + (e.key === 'ArrowRight' ? 1 : -1));
  };
  show(0);
}
setupGallery();
