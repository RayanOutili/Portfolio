// petits outils partagés par tous les scripts de la page

const reduceQuery = matchMedia('(prefers-reduced-motion: reduce)');

export const reducedMotion = () => reduceQuery.matches;

export const onReducedMotionChange = (fn: () => void) => reduceQuery.addEventListener('change', fn);

export const $ = <T extends Element = HTMLElement>(selector: string, scope: ParentNode = document) =>
  scope.querySelector<T>(selector);

export const $$ = <T extends Element = HTMLElement>(selector: string, scope: ParentNode = document) => [
  ...scope.querySelectorAll<T>(selector),
];

// on coupe un texte en lettres masquées et on garde une copie lisible pour les lecteurs d'écran
export const splitLetters = (el: HTMLElement) => {
  const text = el.textContent?.trim() ?? '';
  el.textContent = '';

  const readable = document.createElement('span');
  readable.className = 'sr-only';
  readable.textContent = text;
  el.append(readable);

  text.split(' ').forEach((word, i) => {
    if (i) el.append(' ');
    const mask = document.createElement('span');
    mask.className = 'mask';
    mask.setAttribute('aria-hidden', 'true');
    for (const char of word) {
      const letter = document.createElement('span');
      letter.className = 'letter';
      letter.textContent = char;
      mask.append(letter);
    }
    el.append(mask);
  });

  return $$('.letter', el);
};

type ScrollHandler = (viewportHeight: number) => void;

const handlers: ScrollHandler[] = [];
let ticking = false;

const run = () => {
  ticking = false;
  handlers.forEach((fn) => fn(innerHeight));
};

addEventListener(
  'scroll',
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(run);
  },
  { passive: true },
);
addEventListener('resize', run);

// un seul écouteur de défilement pour tout le monde calé sur l'affichage
export const onScroll = (fn: ScrollHandler) => {
  handlers.push(fn);
  fn(innerHeight);
};
