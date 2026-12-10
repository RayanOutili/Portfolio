import { initContactForm } from './contact';
import { initMenu, initTheme } from './header';
import { playIntro } from './intro';
import { initNav, initSkillRows } from './nav';
import { initCursor, initMagnets } from './pointer';
import { initAtlas, initExperiences, initReveals } from './sections';

playIntro();
initTheme();
initMenu();
initNav();
initSkillRows();
initExperiences();
initAtlas();
initReveals();
initCursor();
initMagnets();
initContactForm();
