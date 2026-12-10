import { gsap } from 'gsap';
import { scenarios } from '../data/pixelebrate-flow';
import { $, $$, reducedMotion } from './dom';

// le schéma de Pixelebrate fait voyager un message à chaque étape et avance seul quand il est à l'écran
export const initFlow = () => {
  const root = $('[data-flow]');
  if (!root) return;

  const trail = $<SVGPathElement>('[data-trail]', root);
  const packet = $<SVGGElement>('[data-packet]', root);
  const count = $('[data-count]', root);
  const message = $('[data-message]', root);
  const text = $('[data-text]', root);
  const payload = $('[data-payload]', root);
  const progress = $('[data-progress]', root);
  const toggle = $<HTMLButtonElement>('[data-toggle]', root);
  if (!trail || !packet || !count || !message || !text || !payload || !progress || !toggle) return;

  const tabs = $$<HTMLButtonElement>('[data-scenario]', root);
  const boxes = $$<SVGGElement>('[data-box]', root);

  let scenario = 0;
  let step = 0;
  let playing = false;
  let visible = false;
  let travel: gsap.core.Timeline | null = null;
  let timer: gsap.core.Tween | null = null;

  const place = (length: number) => {
    const point = trail.getPointAtLength(length);
    packet.setAttribute('transform', `translate(${point.x} ${point.y})`);
  };

  const drawProgress = () => {
    const total = scenarios[scenario].steps.length;
    while (progress.children.length < total) progress.append(document.createElement('span'));
    while (progress.children.length > total) progress.lastElementChild?.remove();
    [...progress.children].forEach((bar, i) => bar.classList.toggle('done', i <= step));
  };

  const schedule = () => {
    timer?.kill();
    if (!playing || !visible) return;
    // on laisse le temps de lire la phrase avant de passer à la suite
    const words = scenarios[scenario].steps[step].text.split(' ').length;
    timer = gsap.delayedCall(1.6 + words * 0.22, () => go(1, true));
  };

  const render = (animate: boolean) => {
    const current = scenarios[scenario].steps[step];
    const total = scenarios[scenario].steps.length;

    count.textContent = `Étape ${step + 1} sur ${total}`;
    message.textContent = current.message;
    text.textContent = current.text;
    payload.textContent = current.payload;
    tabs.forEach((tab, i) => tab.setAttribute('aria-selected', String(i === scenario)));
    boxes.forEach((box) => box.classList.toggle('is-active', current.boxes.includes(box.dataset.box ?? '')));
    drawProgress();

    trail.setAttribute('d', `M${current.path.map((p) => p.join(' ')).join(' L')}`);
    const length = trail.getTotalLength();
    travel?.kill();

    if (!animate || reducedMotion()) {
      gsap.set(trail, { clearProps: 'strokeDasharray,strokeDashoffset' });
      place(length);
      schedule();
      return;
    }

    // le message part du premier service et le trait se dessine derrière lui
    const state = { at: 0 };
    const duration = Math.min(0.5 + length / 260, 1.6);
    gsap.set(trail, { strokeDasharray: length, strokeDashoffset: length });
    place(0);
    travel = gsap
      .timeline({ onComplete: schedule })
      .to(trail, { strokeDashoffset: 0, duration, ease: 'power2.inOut' }, 0)
      .to(state, { at: length, duration, ease: 'power2.inOut', onUpdate: () => place(state.at) }, 0);
    gsap.fromTo(
      [message, text, payload],
      { opacity: 0, y: 6 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out', clearProps: 'opacity,transform' },
    );
  };

  // à la fin d'un parcours la lecture automatique enchaîne sur le suivant
  const go = (delta: number, auto = false) => {
    const next = step + delta;
    if (next >= scenarios[scenario].steps.length) {
      if (!auto) return;
      scenario = (scenario + 1) % scenarios.length;
      step = 0;
    } else if (next < 0) {
      return;
    } else {
      step = next;
    }
    render(true);
  };

  const setPlaying = (on: boolean) => {
    playing = on;
    toggle.textContent = on ? 'Mettre en pause' : 'Lecture automatique';
    toggle.setAttribute('aria-pressed', String(on));
    if (on) schedule();
    else timer?.kill();
  };

  tabs.forEach((tab, i) =>
    tab.addEventListener('click', () => {
      scenario = i;
      step = 0;
      render(true);
    }),
  );

  // un clic sur précédent ou suivant veut dire qu'on lit à son rythme
  $('[data-prev]', root)?.addEventListener('click', () => {
    setPlaying(false);
    go(-1);
  });
  $('[data-next]', root)?.addEventListener('click', () => {
    setPlaying(false);
    go(1);
  });
  toggle.addEventListener('click', () => {
    setPlaying(!playing);
    if (playing) go(1, true);
  });

  let started = false;
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !started) {
        started = true;
        if (!reducedMotion()) setPlaying(true);
        render(true);
        return;
      }
      if (visible) schedule();
      else timer?.kill();
    },
    { threshold: 0.45 },
  ).observe(root);

  render(false);
};
