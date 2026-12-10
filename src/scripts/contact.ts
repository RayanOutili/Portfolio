import { gsap } from 'gsap';
import { $, reducedMotion } from './dom';

// le message part en arrière-plan et le bouton se change en confirmation
export const initContactForm = () => {
  const form = $<HTMLFormElement>('[data-contact-form]');
  const send = $<HTMLButtonElement>('.send', form ?? document);
  const idle = $('[data-send-idle]');
  const done = $('[data-send-done]');
  const status = $('[data-send-status]');
  const error = $('[data-send-error]');
  if (!form || !send || !idle || !done || !status || !error) return;

  const check = $('.check-path', done);
  let sending = false;

  const showDone = () => {
    send.classList.add('done');
    send.setAttribute('aria-disabled', 'true');
    status.textContent = 'Message envoyé, je vous réponds vite.';
    if (reducedMotion()) return;
    gsap
      .timeline({ defaults: { ease: 'power3.out' } })
      .fromTo(idle, { yPercent: 0, autoAlpha: 1 }, { yPercent: -140, autoAlpha: 0, duration: 0.35 })
      .fromTo(done, { yPercent: 140, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.5 }, '-=0.15')
      .fromTo(check, { strokeDashoffset: 24 }, { strokeDashoffset: 0, duration: 0.45 }, '-=0.25');
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending || send.classList.contains('done')) return;

    sending = true;
    error.hidden = true;
    send.setAttribute('aria-busy', 'true');
    try {
      const response = await fetch(form.dataset.ajax ?? form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(`envoi refusé ${response.status}`);
      form.reset();
      showDone();
    } catch {
      error.hidden = false;
      status.textContent = 'L’envoi n’a pas marché.';
    } finally {
      sending = false;
      send.removeAttribute('aria-busy');
    }
  });

  // dès qu'on retape quelque chose on peut renvoyer un message
  form.addEventListener('input', () => {
    if (!send.classList.contains('done')) return;
    send.classList.remove('done');
    send.removeAttribute('aria-disabled');
    status.textContent = '';
    gsap.set([idle, done, check], { clearProps: 'all' });
  });
};
