import { gsap } from 'gsap';
import { $, $$, onReducedMotionChange, reducedMotion } from './dom';

const finePointer = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 600px)');

// le curseur carré ne sert qu'avec une vraie souris
export const initCursor = () => {
  const root = document.documentElement;
  const cursor = $('[data-cursor-el]');
  if (!cursor) return;

  const moveX = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' });
  const moveY = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' });

  const sync = () => root.classList.toggle('has-cursor', finePointer.matches && !reducedMotion());
  sync();
  finePointer.addEventListener('change', sync);
  onReducedMotionChange(sync);

  addEventListener(
    'mousemove',
    (e) => {
      if (!root.classList.contains('has-cursor')) return;
      // au premier mouvement on le pose direct sous la souris
      if (!cursor.classList.contains('on')) gsap.set(cursor, { x: e.clientX, y: e.clientY });
      moveX(e.clientX);
      moveY(e.clientY);
      cursor.classList.add('on');
    },
    { passive: true },
  );

  document.addEventListener('mouseover', (e) => {
    const target = e.target as Element;
    cursor.dataset.state = target.closest('[data-cursor="play"]')
      ? 'play'
      : target.closest('a, button, label')
        ? 'link'
        : '';
  });

  root.addEventListener('mouseleave', () => cursor.classList.remove('on'));
};

// le bouton est attiré par la souris quand elle passe à moins de 130 px
export const initMagnets = () => {
  $$('[data-magnet]').forEach((magnet) => {
    const zone = magnet.closest('[data-magnet-zone]');
    if (!zone) return;

    const moveX = gsap.quickTo(magnet, 'x', { duration: 0.5, ease: 'power3' });
    const moveY = gsap.quickTo(magnet, 'y', { duration: 0.5, ease: 'power3' });

    zone.addEventListener('mousemove', (e) => {
      if (!finePointer.matches || reducedMotion()) return;
      const box = magnet.getBoundingClientRect();
      const { clientX, clientY } = e as MouseEvent;
      const dx = clientX - (box.left + box.width / 2 - Number(gsap.getProperty(magnet, 'x')));
      const dy = clientY - (box.top + box.height / 2 - Number(gsap.getProperty(magnet, 'y')));
      const near = Math.hypot(dx, dy) < 130;
      moveX(near ? dx * 0.35 : 0);
      moveY(near ? dy * 0.35 : 0);
    });

    zone.addEventListener('mouseleave', () => {
      moveX(0);
      moveY(0);
    });
  });
};
