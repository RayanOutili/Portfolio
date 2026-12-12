import { $, $$ } from './dom';

// la fenêtre en savoir plus de chaque projet
export const initDetails = () =>
  $$<HTMLDialogElement>('[data-details]').forEach((dialog) => {
    const root = document.documentElement;

    $(`[data-details-open="${dialog.dataset.details}"]`)?.addEventListener('click', () => {
      dialog.showModal();
      root.classList.add('is-locked');
      $('[data-details-body]', dialog)!.scrollTop = 0;
    });
    $('[data-close]', dialog)?.addEventListener('click', () => dialog.close());
    // un clic à côté de la fenêtre la ferme aussi
    dialog.addEventListener('click', (e) => e.target === dialog && dialog.close());
    dialog.addEventListener('close', () => root.classList.remove('is-locked'));
  });
