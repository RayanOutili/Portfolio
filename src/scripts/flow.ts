import { gsap } from 'gsap';
import { pixelebrateFlow } from '../data/pixelebrate-flow';
import { sanctuaireFlow } from '../data/sanctuaire-flow';
import type { Flow } from '../data/flow';
import { $, $$, reducedMotion } from './dom';

// la fenêtre d'architecture où chaque étape fait voyager un message sur le schéma
const initOne = ({ id, scenarios }: Flow) => {
  const dialog = $<HTMLDialogElement>(`[data-flow="${id}"]`);
  const opener = $(`[data-flow-open="${id}"]`);
  if (!dialog || !opener) return;

  const trail = $<SVGPathElement>('[data-trail]', dialog)!;
  const packet = $<SVGGElement>('[data-packet]', dialog)!;
  const boxes = $$<SVGGElement>('[data-box]', dialog);
  const tabs = $$('[data-scenario]', dialog);
  const lists = $$('[data-steps]', dialog);
  let travel: gsap.core.Timeline | null = null;

  const place = (length: number) => {
    const point = trail.getPointAtLength(length);
    packet.setAttribute('transform', `translate(${point.x} ${point.y})`);
  };

  const show = (scenario: number, index: number) => {
    const step = scenarios[scenario].steps[index];
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === scenario)));
    lists.forEach((list, i) => (list.hidden = i !== scenario));
    $$('[data-step]', lists[scenario]).forEach((button, i) => {
      button.setAttribute('aria-expanded', String(i === index));
      (button.nextElementSibling as HTMLElement).hidden = i !== index;
    });
    boxes.forEach((box) => box.classList.toggle('is-active', step.boxes.includes(box.dataset.box ?? '')));

    trail.setAttribute('d', `M${step.path.map((p) => p.join(' ')).join(' L')}`);
    const length = trail.getTotalLength();
    travel?.kill();
    if (reducedMotion()) {
      gsap.set(trail, { clearProps: 'strokeDasharray,strokeDashoffset' });
      place(length);
      return;
    }

    // le message part du premier service et le trait se dessine derrière lui
    const state = { at: 0 };
    const move = { duration: Math.min(0.5 + length / 260, 1.4), ease: 'power2.inOut' };
    gsap.set(trail, { strokeDasharray: length, strokeDashoffset: length });
    place(0);
    travel = gsap
      .timeline()
      .to(trail, { strokeDashoffset: 0, ...move }, 0)
      .to(state, { at: length, ...move, onUpdate: () => place(state.at) }, 0);
  };

  tabs.forEach((tab, i) => tab.addEventListener('click', () => show(i, 0)));
  lists.forEach((list, i) =>
    $$('[data-step]', list).forEach((button, j) => button.addEventListener('click', () => show(i, j))),
  );

  opener.addEventListener('click', () => {
    dialog.showModal();
    document.documentElement.classList.add('is-locked');
    show(0, 0);
  });
  $('[data-close]', dialog)?.addEventListener('click', () => dialog.close());
  // un clic à côté de la fenêtre la ferme aussi
  dialog.addEventListener('click', (e) => e.target === dialog && dialog.close());
  dialog.addEventListener('close', () => document.documentElement.classList.remove('is-locked'));
};

export const initFlow = () => [pixelebrateFlow, sanctuaireFlow].forEach(initOne);
