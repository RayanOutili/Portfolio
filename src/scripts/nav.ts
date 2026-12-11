import { $, $$, onScroll } from './dom';

// le soulignement du menu suit la section qu'on est en train de lire
export const initNav = () => {
  const indicator = $('.nav-indicator');
  const sections = $$('[data-nav-section]');
  const links = $$('[data-nav-link]');
  const contact = $('[data-contact]');
  const scenes = $('.scenes');
  const hero = $('.hero');
  let active: string | null = null;

  const place = () => {
    if (!indicator) return;
    const link = active ? $(`.nav [data-nav-link="${active}"]`) : null;
    if (!link?.offsetWidth) {
      indicator.style.opacity = '0';
      return;
    }
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
    indicator.style.opacity = '1';
  };

  const setActive = (key: string | null) => {
    if (key === active) return;
    active = key;
    links.forEach((link) => link.setAttribute('aria-current', String(link.dataset.navLink === key)));
    place();
  };

  onScroll((h) => {
    let key: string | null = null;
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= h * 0.45) key = section.dataset.navSection || null;
    });
    // en bas de page le contact est trop court pour passer la ligne
    if (h + scrollY >= document.documentElement.scrollHeight - 4) key = 'contact';
    setActive(key);
    // le rail social s'efface sur le bloc marine et les scènes et passe en blanc sur le bleu
    const under = (el: Element | null) => {
      const box = el?.getBoundingClientRect();
      return !!box && box.top < 216 && box.bottom > 120;
    };
    const root = document.documentElement;
    root.classList.toggle('rail-off', under(contact) || under(scenes));
    root.classList.toggle('rail-light', under(hero));
  });

  addEventListener('resize', place);
  document.fonts?.ready.then(place);
};

// sur écran tactile la rangée de compétences au milieu de l'écran s'allume
export const initSkillRows = () => {
  const rows = $$('[data-skill-row]');
  const touch = matchMedia('(hover: none)');

  onScroll((h) => {
    rows.forEach((row) => {
      const box = row.getBoundingClientRect();
      row.classList.toggle('lit', touch.matches && box.top < h * 0.62 && box.bottom > h * 0.38);
    });
  });

  // au toucher une techno de l'accueil reprend sa couleur
  $$('[data-tech]').forEach((tech) =>
    tech.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') tech.classList.toggle('on');
    }),
  );
};
