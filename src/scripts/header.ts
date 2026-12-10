import { gsap } from 'gsap';
import { $, reducedMotion } from './dom';

// le menu mobile s'ouvre sous la barre et se ferme avec échap
export const initMenu = () => {
  const button = $<HTMLButtonElement>('.menu-toggle');
  const panel = $('#menu-panel');
  if (!button || !panel) return;

  const setOpen = (open: boolean) => {
    button.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    if (open && !reducedMotion()) {
      gsap.from(panel.children, { y: -8, autoAlpha: 0, stagger: 0.04, duration: 0.3, ease: 'power2.out' });
    }
  };

  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  panel.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || panel.hidden) return;
    setOpen(false);
    button.focus();
  });
  matchMedia('(min-width: 600px)').addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });
};

// le mode sombre s'ouvre en cercle depuis le bouton
export const initTheme = () => {
  const root = document.documentElement;
  const button = $<HTMLButtonElement>('.theme-toggle');
  if (!button) return;

  const isDark = () => root.dataset.theme === 'dark';
  const sync = () => {
    button.setAttribute('aria-pressed', String(isDark()));
    button.setAttribute('aria-label', isDark() ? 'Passer en mode clair' : 'Passer en mode sombre');
  };
  sync();

  button.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    const apply = () => {
      root.dataset.theme = next;
      localStorage.setItem('theme', next);
      sync();
    };

    if (!document.startViewTransition || reducedMotion()) {
      apply();
      return;
    }

    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    document
      .startViewTransition(apply)
      .ready.then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 700, easing: 'cubic-bezier(.3,.6,.2,1)', pseudoElement: '::view-transition-new(root)' },
        );
      })
      .catch(() => {});
  });
};
