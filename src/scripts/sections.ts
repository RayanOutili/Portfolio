import { gsap } from 'gsap';
import { $, $$, onScroll, reducedMotion, splitLetters } from './dom';

// les missions d'une expérience se déplient en douceur
export const initExperiences = () => {
  $$<HTMLButtonElement>('[data-experience] .toggle').forEach((button) => {
    const panels = (button.getAttribute('aria-controls') ?? '')
      .split(' ')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const experience = button.closest('[data-experience]');
    const label = $('span', button);

    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Masquer les missions' : 'Voir les missions';
      experience?.classList.toggle('is-open', open);

      panels.forEach((panel) => {
        if (reducedMotion()) {
          panel.hidden = !open;
          return;
        }
        gsap.killTweensOf(panel);
        if (open) {
          panel.hidden = false;
          gsap.fromTo(
            panel,
            { height: 0, opacity: 0 },
            { height: 'auto', opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'height,opacity' },
          );
          gsap.from(panel.children, { y: 10, duration: 0.5, ease: 'power3.out', delay: 0.08 });
        } else {
          gsap.to(panel, {
            height: 0,
            opacity: 0,
            duration: 0.4,
            ease: 'power2.inOut',
            onComplete: () => {
              panel.hidden = true;
              gsap.set(panel, { clearProps: 'height,opacity' });
            },
          });
        }
      });
    });
  });
};

// chaque vitrine change d'image au survol et garde celle qu'on a cliquée
export const initShowcases = () => $$('[data-showcase]').forEach(initShowcase);

const initShowcase = (showcase: HTMLElement) => {
  const shot = $<HTMLElement>('[data-shot]', showcase);
  const group = $('[data-thumbs]', showcase);
  if (!shot || !group) return;

  const thumbs = $$<HTMLButtonElement>('.thumb', group);
  const base = shot.dataset.base ?? '';
  let picked = base;
  let shown = base;

  const show = (src: string) => {
    if (src === shown) return;
    shown = src;
    const img = new Image();
    img.className = 'shot-img';
    img.alt = '';
    img.src = src;
    const olds = $$('.shot-img', shot);
    shot.append(img);
    if (reducedMotion()) {
      olds.forEach((old) => old.remove());
      return;
    }
    gsap.fromTo(
      img,
      { autoAlpha: 0, scale: 1.03 },
      { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power2.out', onComplete: () => olds.forEach((old) => old.remove()) },
    );
  };

  thumbs.forEach((thumb) => {
    const src = thumb.dataset.src ?? base;
    thumb.addEventListener('mouseenter', () => show(src));
    thumb.addEventListener('focus', () => show(src));
    thumb.addEventListener('click', () => {
      // un second clic sur la même capture revient à l'image de départ
      picked = picked === src ? base : src;
      thumbs.forEach((other) => other.setAttribute('aria-pressed', String(other.dataset.src === picked)));
      group.classList.toggle('picking', picked !== base);
      show(picked);
    });
  });

  group.addEventListener('mouseleave', () => show(picked));
  group.addEventListener('focusout', (e) => {
    if (!group.contains(e.relatedTarget as Node | null)) show(picked);
  });
};

// le bloc contact monte du bas puis le nom du pied de page glisse lettre par lettre
export const initReveals = () => {
  const block = $('[data-contact]');
  const background = $('[data-contact-bg]');
  const inner = $('[data-contact-inner]');
  const footerName = $('[data-footer-name]');
  if (!block || !background || !inner || !footerName || reducedMotion()) return;

  const letters = splitLetters(footerName);
  gsap.set(background, { scaleY: 0 });
  // on garde le contenu focusable au clavier donc pas de visibility
  gsap.set(inner, { opacity: 0, y: 32 });
  gsap.set(letters, { yPercent: 110 });

  let contactDone = false;
  let footerDone = false;

  onScroll((h) => {
    if (!contactDone && block.getBoundingClientRect().top < h * 0.85) {
      contactDone = true;
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .to(background, { scaleY: 1, duration: 0.6 })
        .to(inner, { opacity: 1, y: 0, duration: 0.6, clearProps: 'opacity,transform' }, '-=0.3');
    }
    if (contactDone && !footerDone && footerName.getBoundingClientRect().top < h * 0.95) {
      footerDone = true;
      gsap.to(letters, { yPercent: 0, stagger: 0.04, duration: 0.7, ease: 'power3.out', delay: 0.15 });
    }
  });
};
