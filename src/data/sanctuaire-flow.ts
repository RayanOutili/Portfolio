import { back, type Flow, type Point } from './flow';

// le schéma du Sanctuaire avec les vrais topics et les vrais messages du projet

const capteursEmqx: Point[] = [[90, 56], [90, 92]];
const emqxTelemetrie: Point[] = [[90, 148], [90, 204]];
const telemetrieMesures: Point[] = [[90, 260], [90, 392]];
const emqxSurveillance: Point[] = [[300, 148], [300, 204]];
const surveillanceBase: Point[] = [[390, 244], [405, 244], [405, 392]];
const surveillanceEcrans: Point[] = [[390, 220], [405, 220], [405, 120], [510, 120], [510, 56]];
const ecransSoins: Point[] = [[510, 56], [510, 204]];
const soinsRegistre: Point[] = [[420, 232], [405, 232], [405, 324], [390, 324]];
const soinsBase: Point[] = [[420, 232], [405, 232], [405, 392]];
const soinsDossier: Point[] = [[510, 260], [510, 296]];
const dossierBase: Point[] = [[510, 352], [510, 392]];
const registreBase: Point[] = [[300, 352], [300, 392]];
const registreEmqx: Point[] = [[210, 324], [192, 324], [192, 148]];

export const sanctuaireFlow: Flow = {
  id: 'sanctuaire',
  title: 'L’architecture de Sanctuaire',
  intro: 'La télémétrie traduit les capteurs, le backend en tire des alertes. Cliquez sur une étape pour suivre le message.',
  label: 'Schéma des services de Sanctuaire',
  viewBox: '-6 -6 624 460',
  boxes: [
    { id: 'capteurs', name: 'Capteurs', sub: 'sept modèles simulés', x: 0, y: 0, w: 180 },
    { id: 'ecrans', name: 'Écrans', sub: 'trois espaces Angular', x: 420, y: 0, w: 180 },
    { id: 'emqx', name: 'EMQX', sub: 'broker MQTT', x: 0, y: 92, w: 390 },
    { id: 'traefik', name: 'Traefik', sub: 'entrée web', x: 420, y: 92, w: 180 },
    { id: 'telemetrie', name: 'Télémétrie', sub: 'TypeScript, NestJS', x: 0, y: 204, w: 180 },
    { id: 'surveillance', name: 'Surveillance', sub: 'règles d’alerte', x: 210, y: 204, w: 180 },
    { id: 'soins', name: 'Soins', sub: 'observations et repas', x: 420, y: 204, w: 180 },
    { id: 'registre', name: 'Registre', sub: 'animaux et capteurs', x: 210, y: 296, w: 180 },
    { id: 'dossier', name: 'Dossier', sub: 'suivi médical', x: 420, y: 296, w: 180 },
    { id: 'mesures', name: 'TimescaleDB', sub: 'mesures et outbox', x: 0, y: 392, w: 180 },
    { id: 'base', name: 'PostgreSQL', sub: 'un schéma par module', x: 210, y: 392, w: 390 },
  ],
  frames: [{ label: 'Backend', labelX: 352, x: 201, y: 170, w: 408, h: 196 }],
  links: [
    capteursEmqx,
    emqxTelemetrie,
    telemetrieMesures,
    emqxSurveillance,
    [[300, 260], [300, 296]],
    registreBase,
    registreEmqx,
    ecransSoins,
    soinsDossier,
    dossierBase,
    [[405, 120], [405, 392]],
    [[390, 232], [420, 232]],
    [[390, 324], [405, 324]],
  ],
  scenarios: [
    {
      id: 'alerte',
      title: 'L’eau du bassin chauffe',
      steps: [
        {
          path: capteursEmqx,
          boxes: ['capteurs', 'emqx'],
          message: 'capteurs/sonde-bassin/t7',
          text: 'La sonde du bassin des loutres publie sa mesure au format de son fabricant, en centièmes de degré. Chaque capteur a son propre compte sur le broker.',
          payload: '{ "dev": "t7", "v": 2480, "u": "cC", "ts": 1759528800 }',
        },
        {
          path: emqxTelemetrie,
          boxes: ['emqx', 'telemetrie'],
          message: 'traduire et vérifier',
          text: 'Un traducteur par modèle remet la mesure au propre, puis l’annuaire dit à quel enclos elle appartient. Un message illisible est gardé avec sa raison, jamais jeté.',
          payload: '2480 cC devient 24,8 °C\nt7 appartient au bassin des loutres',
        },
        {
          path: telemetrieMesures,
          boxes: ['telemetrie', 'mesures'],
          message: 'outbox',
          text: 'La mesure et le message à publier sont écrits dans la même transaction. Le capteur n’est acquitté qu’après, donc une panne ne perd rien.',
          payload: 'une transaction, deux écritures\nla mesure et son message',
        },
        {
          path: back(emqxTelemetrie),
          boxes: ['telemetrie', 'emqx'],
          message: 'evenements/mesures',
          text: 'Un relais lit l’outbox, publie la mesure vérifiée puis la marque comme envoyée. Elle arrive au moins une fois et les doublons sont absorbés.',
          payload: '{\n  "subject": { "type": "enclosure", "id": "bassin-loutres" },\n  "quantity": "water_temperature",\n  "value": 24.8,\n  "unit": "°C",\n  "deviceId": "t7"\n}',
        },
        {
          path: emqxSurveillance,
          boxes: ['emqx', 'surveillance'],
          message: 'evenements/mesures',
          text: 'Le backend vérifie le message contre son contrat, puis compare la valeur à la plage normale du bassin. Une tolérance évite les alertes en rafale.',
          payload: 'plage normale de 18 à 23 °C\n24,8 °C, donc une alerte',
        },
        {
          path: surveillanceBase,
          boxes: ['surveillance', 'base'],
          message: 'alerte ouverte',
          text: 'L’alerte est enregistrée dans le schéma de la surveillance. Il n’y en a jamais deux actives pour le même problème.',
          payload: 'status = OPEN',
        },
        {
          path: surveillanceEcrans,
          boxes: ['surveillance', 'traefik', 'ecrans'],
          message: 'event: alerte',
          text: 'Une fois la transaction validée, le changement part en Server-Sent Events vers les écrans ouverts, et Hulotte s’inquiète.',
          payload: 'GET /api/alertes/flux\nevent: alerte\ndata: { "id": "…", "statut": "OPEN" }',
        },
      ],
    },
    {
      id: 'observation',
      title: 'Un soigneur signale',
      steps: [
        {
          path: ecransSoins,
          boxes: ['ecrans', 'traefik', 'soins'],
          message: 'POST /api/soins/observations',
          text: 'Le soigneur note ce qu’il a vu et le signale au vétérinaire. Traefik est la seule porte d’entrée du côté web.',
          payload: '{\n  "animalId": "nayla",\n  "text": "Elle mange moins",\n  "flagged": true\n}',
        },
        {
          path: soinsRegistre,
          boxes: ['soins', 'registre'],
          message: 'l’animal existe ?',
          text: 'Un module ne lit jamais les tables d’un autre. Il pose sa question au service que l’autre expose, et des règles ArchUnit le vérifient à chaque build.',
          payload: 'requireAnimal("nayla")',
        },
        {
          path: soinsBase,
          boxes: ['soins', 'base'],
          message: 'observation enregistrée',
          text: 'L’observation est écrite dans le schéma des soins.',
          payload: 'schéma care',
        },
        {
          path: soinsDossier,
          boxes: ['soins', 'dossier'],
          message: 'ObservationFlagged',
          text: 'Les soins annoncent le fait sans savoir qui écoute. L’événement part après la validation et porte tout son contenu.',
          payload: 'ObservationFlagged(\n  observationId, animalId, author,\n  text, observedAt, flaggedBy, flaggedAt)',
        },
        {
          path: dossierBase,
          boxes: ['dossier', 'base'],
          message: 'ajoutée au dossier',
          text: 'Le dossier médical l’ajoute dans sa propre transaction. Reçue deux fois, elle ne change rien, et si un vétérinaire écrivait au même moment, on réessaie.',
          payload: 'schéma medical\ntrois essais au plus',
        },
      ],
    },
    {
      id: 'silence',
      title: 'La télémétrie se tait',
      steps: [
        {
          path: back(emqxTelemetrie),
          boxes: ['telemetrie', 'emqx'],
          message: 'evenements/telemetrie/vie',
          text: 'La télémétrie publie un battement de cœur toutes les 30 secondes. Il ne passe pas par l’outbox, car un vieux battement rejoué cacherait la panne.',
          payload: '{ "service": "telemetry", "sentAt": "…" }',
        },
        {
          path: emqxSurveillance,
          boxes: ['emqx', 'surveillance'],
          message: 'evenements/telemetrie/vie',
          text: 'La surveillance note le dernier battement et vérifie le silence toutes les 15 secondes. Au bout de 90 secondes sans rien, elle réagit.',
          payload: 'battement toutes les 30 s\nalerte après 90 s de silence',
        },
        {
          path: surveillanceBase,
          boxes: ['surveillance', 'base'],
          message: 'TELEMETRY_SILENT',
          text: 'Une alerte à part s’ouvre, car sans télémétrie plus aucune autre alerte ne peut arriver. Elle se ferme seule quand les battements reprennent.',
          payload: 'kind = TELEMETRY_SILENT\nstatus = OPEN',
        },
        {
          path: surveillanceEcrans,
          boxes: ['surveillance', 'traefik', 'ecrans'],
          message: 'event: alerte',
          text: 'Les écrans l’apprennent aussitôt et Hulotte s’endort, pour que personne ne prenne le calme pour une bonne nouvelle.',
          payload: 'event: alerte\ndata: { "id": "…", "statut": "OPEN" }',
        },
      ],
    },
    {
      id: 'capteur',
      title: 'Un capteur déménage',
      steps: [
        {
          path: registreBase,
          boxes: ['registre', 'base'],
          message: 'PUT /api/registre/capteurs/t7',
          text: 'Le Registre sait quel capteur surveille quel animal ou quel enclos. Un changement est d’abord validé en base.',
          payload: 'schéma registry',
        },
        {
          path: registreEmqx,
          boxes: ['registre', 'emqx'],
          message: 'evenements/capteurs/t7',
          text: 'L’association part ensuite en message retenu. Le broker garde la dernière version et le Registre réessaie tant qu’elle n’est pas confirmée.',
          payload: '{\n  "deviceId": "t7",\n  "quantity": "water_temperature",\n  "subject": { "type": "enclosure", "id": "bassin-loutres" }\n}',
        },
        {
          path: emqxTelemetrie,
          boxes: ['emqx', 'telemetrie'],
          message: 'evenements/capteurs/t7',
          text: 'La télémétrie reçoit toutes les associations dès qu’elle se connecte et les attend avant de traiter la moindre mesure. Elle n’interroge jamais la base du backend.',
          payload: 'annuaire prêt, puis capteurs/#',
        },
      ],
    },
  ],
};
