import { gsap } from 'gsap';
import { $, reducedMotion, splitLetters } from './dom';

// la séquence de chargement de l'accueil est le seul moment vraiment orchestré
export const playIntro = () => {
  const root = document.documentElement;
  const name = $('.hero [data-split]');

  if (name && !reducedMotion()) {
    const letters = splitLetters(name);
    gsap
      .timeline({ defaults: { duration: 0.6, ease: 'power3.out' } })
      .from('.hero .availability', { y: 10, autoAlpha: 0, duration: 0.5 })
      .from(letters, { yPercent: 115, stagger: 0.04 }, '-=0.25')
      .addLabel('text', '-=0.3')
      .from('.hero .subtitle', { y: 16, autoAlpha: 0 }, 'text')
      .fromTo(
        '.hero .plate',
        { backgroundSize: '0% 100%' },
        { backgroundSize: '100% 100%', duration: 0.5, ease: 'power2.inOut' },
        'text+=0.35',
      )
      .from('.hero .lead', { y: 16, autoAlpha: 0 }, 'text+=0.1')
      .fromTo(
        '.hero .availability .hl',
        { backgroundSize: '0% 100%' },
        { backgroundSize: '100% 100%', duration: 0.8, ease: 'power2.inOut' },
        'text+=0.15',
      )
      .from('.hero .actions > *, .hero .links', { y: 12, autoAlpha: 0, stagger: 0.08 }, 'text+=0.3')
      .from('.hero .now', { y: 16, autoAlpha: 0, duration: 0.5 }, 'text-=0.2')
      .from('.hero .now-item', { y: 16, autoAlpha: 0, stagger: 0.12 }, '<0.15')
      .from('.hero .tile', { y: 180, autoAlpha: 0, stagger: 0.09, duration: 0.9, clearProps: 'transform' }, 'text-=0.1');
  }

  root.classList.remove('preload');
};
