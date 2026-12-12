import { gsap } from 'gsap';
import { $, $$, onScroll, reducedMotion, splitLetters } from './dom';

// à l'arrivée d'un projet son nom s'écrit puis la mascotte saute et la capture monte
export const initScenes = () => {
  if (reducedMotion()) return;

  const waiting = new Set(
    $$('[data-scene]').map((el) => {
      const letters = splitLetters($('[data-scene-title]', el)!);
      const mascot = $$('[data-scene-mascot]', el);
      const stage = $('[data-scene-stage]', el)!;
      gsap.set(letters, { yPercent: 115 });
      gsap.set(mascot, { scale: 0, rotate: -25 });
      gsap.set(stage, { y: 56 });
      return { el, letters, mascot, stage };
    }),
  );

  onScroll((h) => {
    waiting.forEach((scene) => {
      if (scene.el.getBoundingClientRect().top > h * 0.72) return;
      waiting.delete(scene);
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .to(scene.letters, { yPercent: 0, stagger: 0.035, duration: 0.8 })
        .to(scene.stage, { y: 0, duration: 0.9, clearProps: 'transform' }, 0)
        .to(scene.mascot, { scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(2)', clearProps: 'transform' }, 0.45);
    });
  });
};
