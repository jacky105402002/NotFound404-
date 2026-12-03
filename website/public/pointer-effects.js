const pointerMotion = matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)');
const glow = document.createElement('div');
glow.className = 'pointer-glow';
glow.setAttribute('aria-hidden', 'true');

function placeEffect(element, event) {
 const surface = event.target.closest('dialog[open]') || document.body;
 if (element.parentNode !== surface) surface.append(element);
 element.style.transform = 'translate3d(' + event.clientX + 'px,' + event.clientY + 'px,0)';
}

document.addEventListener('pointermove', event => {
 if (pointerMotion.matches && event.pointerType === 'mouse') placeEffect(glow, event);
}, {passive: true});
document.documentElement.addEventListener('pointerleave', () => glow.remove());
window.addEventListener('blur', () => glow.remove());
pointerMotion.addEventListener('change', () => {
 if (!pointerMotion.matches) glow.remove();
});

document.addEventListener('pointerdown', event => {
 if (!pointerMotion.matches || event.pointerType !== 'mouse' || event.button !== 0) return;
 const ripple = document.createElement('div');
 ripple.className = 'pointer-ripple';
 ripple.setAttribute('aria-hidden', 'true');
 placeEffect(ripple, event);
 const ring = ripple.appendChild(document.createElement('span'));
 ring.animate([{opacity: 1, transform: 'scale(.25)'}, {opacity: 0, transform: 'scale(1.5)'}],
   {duration: 420, easing: 'ease-out'}).finished.then(() => ripple.remove());
}, {passive: true});
