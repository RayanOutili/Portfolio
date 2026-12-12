import { initContactForm } from './contact';
import { initMenu, initTheme } from './header';
import { playIntro } from './intro';
import { initNav, initSkillRows } from './nav';
import { initCursor, initMagnets } from './pointer';
import { initDetails } from './details';
import { initFlow } from './flow';
import { initScenes } from './scenes';
import { initExperiences, initReveals, initShowcases } from './sections';

playIntro();
initTheme();
initMenu();
initNav();
initSkillRows();
initExperiences();
initShowcases();
initScenes();
// la fenêtre s'ouvre avant que le schéma se mesure
initDetails();
initFlow();
initReveals();
initCursor();
initMagnets();
initContactForm();
