import { gsap } from 'gsap';
import { $, $$, onScroll, reducedMotion, splitLetters } from './dom';

const HEADER = 72;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

// les scènes s'empilent et celle qu'on quitte recule sous la suivante
export const initScenes = () => {
  const scenes = $$('[data-scene]').map((el) => ({
    el,
    inner: $('[data-scene-inner]', el)!,
    stage: $('[data-scene-stage]', el)!,
    title: $('[data-scene-title]', el)!,
    letters: [] as HTMLElement[],
    shown: false,
  }));
  if (!scenes.length) return;

  // la hauteur réelle sert à fixer les scènes plus hautes que l'écran par leur bas
  const observer = new ResizeObserver(() =>
    scenes.forEach(({ el }) => el.style.setProperty('--scene-h', `${el.offsetHeight}px`)),
  );
  scenes.forEach(({ el }) => observer.observe(el));

  // au clavier on remonte la scène si la suivante ou l'entête cache ce qui a le focus
  scenes.forEach(({ el }, i) =>
    el.addEventListener('focusin', (e) => {
      const target = e.target as HTMLElement;
      const next = scenes[i + 1]?.el;
      if (!next || !target.matches(':focus-visible')) return;
      const settle = () => {
        if (document.activeElement !== target) return;
        const box = target.getBoundingClientRect();
        if (box.top >= HEADER && next.getBoundingClientRect().top >= box.bottom) return;
        const start = el.previousElementSibling!.getBoundingClientRect().top + scrollY;
        const inside = box.top - el.getBoundingClientRect().top;
        // au-delà de cette limite la scène suivante commence à la recouvrir
        const limit = Math.max(-HEADER, el.offsetHeight - innerHeight);
        const offset = Math.min(limit, Math.max(-HEADER, inside - innerHeight / 2));
        scrollTo({ top: start + offset, behavior: 'instant' });
      };
      // le navigateur défile en douceur alors on revérifie quand il a fini
      [50, 400, 900].forEach((delay) => setTimeout(settle, delay));
    }),
  );

  if (reducedMotion()) return;

  scenes.forEach((scene) => {
    scene.letters = splitLetters(scene.title);
    gsap.set(scene.letters, { yPercent: 115 });
  });

  onScroll((h) => {
    // d'abord toutes les mesures car changer une scène ne déplace pas les autres
    scenes.forEach(({ el }, i) => {
      const next = scenes[i + 1]?.el;
      if (!next) return;
      if (next.getBoundingClientRect().top <= HEADER) el.classList.add('passed');
      else if (el.previousElementSibling!.getBoundingClientRect().top >= Math.min(HEADER, h - el.offsetHeight))
        el.classList.remove('passed');
    });

    scenes.forEach((scene, i) => {
      const top = scene.el.getBoundingClientRect().top;
      const next = scenes[i + 1]?.el.getBoundingClientRect().top ?? Infinity;

      const passed = scene.el.classList.contains('passed');
      const covered = passed ? 0 : clamp((h - next) / (h - HEADER));
      scene.inner.style.transform = covered ? `scale(${1 - covered * 0.07})` : '';
      scene.inner.style.setProperty('--cover', String(covered * 0.45));

      const entered = clamp((h - top) / (h - HEADER));
      scene.stage.style.transform = entered < 1 ? `translateY(${(1 - entered) * 140}px)` : '';

      if (!scene.shown && top < h * 0.72) {
        scene.shown = true;
        gsap.to(scene.letters, { yPercent: 0, stagger: 0.035, duration: 0.8, ease: 'power3.out' });
      }
    });
  });
};
