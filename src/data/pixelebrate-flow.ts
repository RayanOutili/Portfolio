// le schéma de Pixelebrate et les messages qu'on y fait circuler

export type Box = { id: string; name: string; sub: string; x: number; y: number; w: number; code?: boolean };
export type Point = [number, number];

export const BOX_H = 56;

export const boxes: Box[] = [
  { id: 'tel', name: 'Téléphone', sub: 'page invité', x: 0, y: 0, w: 180 },
  { id: 'ecran', name: 'Grand écran', sub: 'mur en direct', x: 210, y: 0, w: 180 },
  { id: 'orga', name: 'Organisateur', sub: 'espace et album', x: 420, y: 0, w: 180 },
  { id: 'caddy', name: 'Caddy', sub: 'HTTPS et routage', x: 0, y: 92, w: 600 },
  { id: 'ingest', name: 'ingest', sub: 'TypeScript, Fastify', x: 0, y: 184, w: 180, code: true },
  { id: 'live', name: 'live', sub: 'TypeScript, Fastify', x: 210, y: 184, w: 180, code: true },
  { id: 'events', name: 'events', sub: 'Java 21, Spring Boot', x: 420, y: 184, w: 180, code: true },
  { id: 'mq', name: 'RabbitMQ', sub: 'exchange pixelebrate', x: 0, y: 276, w: 390 },
  { id: 'pg', name: 'PostgreSQL', sub: 'la base d’events', x: 420, y: 276, w: 180 },
  { id: 'processing', name: 'processing', sub: 'Python, Pillow', x: 0, y: 368, w: 180, code: true },
  { id: 'film', name: 'film', sub: 'Python, FFmpeg', x: 210, y: 368, w: 180, code: true },
];

// les liaisons fixes dessinées sous les messages
export const links: Point[][] = [
  [[90, 56], [90, 92]],
  [[300, 56], [300, 92]],
  [[510, 56], [510, 92]],
  [[90, 148], [90, 184]],
  [[300, 148], [300, 184]],
  [[510, 148], [510, 184]],
  [[90, 240], [90, 276]],
  [[300, 240], [300, 276]],
  [[510, 240], [510, 276]],
  [[440, 240], [440, 258], [360, 258], [360, 276]],
  [[90, 332], [90, 368]],
  [[300, 332], [300, 368]],
];

const back = (path: Point[]) => [...path].reverse();

const telIngest: Point[] = [[90, 56], [90, 184]];
const telEvents: Point[] = [[90, 56], [90, 74], [510, 74], [510, 184]];
const orgaEvents: Point[] = [[510, 56], [510, 184]];
const ingestMq: Point[] = [[90, 240], [90, 276]];
const mqProcessing: Point[] = [[90, 332], [90, 368]];
const mqFilm: Point[] = [[300, 332], [300, 368]];
const mqLive: Point[] = [[300, 276], [300, 240]];
const liveEcran: Point[] = [[300, 184], [300, 56]];
const eventsMq: Point[] = [[440, 240], [440, 258], [360, 258], [360, 276]];
const eventsPg: Point[] = [[510, 240], [510, 276]];

export type Step = {
  path: Point[];
  boxes: string[];
  message: string;
  text: string;
  payload: string;
};

export type Scenario = { id: string; title: string; steps: Step[] };

export const scenarios: Scenario[] = [
  {
    id: 'photo',
    title: 'Une photo arrive',
    steps: [
      {
        path: telIngest,
        boxes: ['tel', 'caddy', 'ingest'],
        message: 'POST /upload/photos',
        text: 'L’invité envoie sa photo avec le jeton signé reçu en scannant le QR code. Caddy accepte jusqu’à 32 Mo et passe la main à ingest.',
        payload: 'Authorization: Bearer <jeton HMAC>\nContent-Type: image/heic',
      },
      {
        path: back(telIngest),
        boxes: ['ingest', 'caddy', 'tel'],
        message: '202 Accepted',
        text: 'ingest vérifie seul la signature en temps constant, puis le vrai type du fichier. Il répond tout de suite sans attendre le traitement, ce qui tient les pics quand toute la salle photographie le gâteau.',
        payload: '{ "photoId": "8f3c…" }',
      },
      {
        path: ingestMq,
        boxes: ['ingest', 'mq'],
        message: 'photo.received',
        text: 'L’original est posé sur le volume des médias et le message part sur l’exchange. processing et events le reçoivent chacun dans leur propre file.',
        payload: '{\n  "photoId": "8f3c…",\n  "eventCode": "QRYFPU",\n  "rawKey": "raw/8f3c….heic",\n  "contentType": "image/heic"\n}',
      },
      {
        path: mqProcessing,
        boxes: ['mq', 'processing'],
        message: 'photo.received',
        text: 'processing redresse l’image, retire toutes les métadonnées dont la position GPS, fait les tailles en WebP et calcule l’empreinte perceptive et la netteté.',
        payload: 'HEIC lu et redressé\nWebP en 480 px et 1920 px\nEXIF et GPS retirés',
      },
      {
        path: back(mqProcessing),
        boxes: ['processing', 'mq'],
        message: 'photo.processed',
        text: 'Le résultat repart sur l’exchange avec les clés des nouvelles tailles.',
        payload: '{\n  "photoId": "8f3c…",\n  "phash": "c3e1f0a89b4d2e17",\n  "sharpness": 182.4,\n  "screenKey": "screen/8f3c….webp"\n}',
      },
      {
        path: back(eventsMq),
        boxes: ['mq', 'events'],
        message: 'photo.processed',
        text: 'events fusionne les deux messages, quel que soit leur ordre d’arrivée. L’empreinte écarte les doublons, puis la photo est publiée ou gardée pour la modération.',
        payload: 'reçue et traitée, status = PUBLISHED\nmême empreinte, status = DUPLICATE',
      },
      {
        path: eventsPg,
        boxes: ['events', 'pg'],
        message: 'outbox',
        text: 'Le nouvel état de la photo et le message à publier sont écrits dans la même transaction. Si le broker tombe à ce moment, rien n’est perdu.',
        payload: 'status = PUBLISHED\ninsert into outbox (routing_key, payload)',
      },
      {
        path: eventsMq,
        boxes: ['events', 'mq'],
        message: 'photo.published',
        text: 'Un relais lit l’outbox, publie et attend l’accusé de RabbitMQ avant de marquer le message comme envoyé. Les consommateurs absorbent les doublons.',
        payload: '{\n  "photoId": "8f3c…",\n  "screenUrl": "/media/public/…",\n  "guestName": "Tom"\n}',
      },
      {
        path: mqLive,
        boxes: ['mq', 'live'],
        message: 'photo.published',
        text: 'Chaque instance de live a sa propre file exclusive, donc chacune reçoit toutes les photos publiées.',
        payload: 'file live.<instance>, exclusive',
      },
      {
        path: liveEcran,
        boxes: ['live', 'caddy', 'ecran'],
        message: 'event: photo',
        text: 'live pousse la photo aux grands écrans en Server-Sent Events et elle entre sur le mur. Le navigateur se reconnecte tout seul si le Wi-Fi de la salle décroche.',
        payload: 'event: photo\ndata: { "photoId": "8f3c…", "screenUrl": "…" }',
      },
    ],
  },
  {
    id: 'film',
    title: 'Le film souvenir',
    steps: [
      {
        path: orgaEvents,
        boxes: ['orga', 'caddy', 'events'],
        message: 'POST /admin/close',
        text: 'À la fin de l’événement, l’organisateur ferme l’album. Le film prendra ses coups de cœur dans l’ordre de prise de vue, ou à défaut les photos les plus nettes.',
        payload: 'POST /api/events/QRYFPU/admin/close',
      },
      {
        path: eventsPg,
        boxes: ['events', 'pg'],
        message: 'outbox',
        text: 'L’événement fermé et la commande du film sont enregistrés dans la même transaction.',
        payload: 'status = CLOSED\ninsert into outbox (\'film.requested\', …)',
      },
      {
        path: eventsMq,
        boxes: ['events', 'mq'],
        message: 'film.requested',
        text: 'La commande porte la liste ordonnée des photos et les textes des cartons.',
        payload: '{\n  "title": "Le diplôme de Clara",\n  "subtitle": "Grand amphithéâtre, Nice",\n  "photos": [{ "photoId": "…" }, …]\n}',
      },
      {
        path: mqFilm,
        boxes: ['mq', 'film'],
        message: 'film.requested',
        text: 'film monte la vidéo en 1080p avec FFmpeg et dessine les cartons de titre et de fin dans la typo du site. Un montage lourd qui ne ralentit jamais les envois.',
        payload: 'ffmpeg … -vf scale=1920:1080 … film.mp4',
      },
      {
        path: back(mqFilm),
        boxes: ['film', 'mq'],
        message: 'film.ready',
        text: 'Le film et son affiche sont sur le volume des médias.',
        payload: '{\n  "videoKey": "films/….mp4",\n  "posterKey": "films/….jpg",\n  "durationSeconds": 48\n}',
      },
      {
        path: back(eventsMq),
        boxes: ['mq', 'events'],
        message: 'film.ready',
        text: 'events note que le film est prêt.',
        payload: 'film.status = READY',
      },
      {
        path: back(orgaEvents),
        boxes: ['events', 'caddy', 'orga'],
        message: 'GET /film',
        text: 'L’album affiche le film à côté de l’archive zip de toutes les photos publiées.',
        payload: '{ "status": "READY", "videoUrl": "…", "durationSeconds": 48 }',
      },
    ],
  },
  {
    id: 'erasure',
    title: 'Un invité retire ses photos',
    steps: [
      {
        path: telEvents,
        boxes: ['tel', 'caddy', 'events'],
        message: 'DELETE /me',
        text: 'Depuis sa page, l’invité retire toutes ses photos. Il reçoit tout de suite un reçu qui suit l’effacement étape par étape.',
        payload: 'DELETE /api/events/QRYFPU/me\n202 { "erasureId": "70cb…" }',
      },
      {
        path: eventsMq,
        boxes: ['events', 'mq'],
        message: 'photo.withdrawn',
        text: 'Première étape de la saga, masquer. Les photos quittent l’album aussitôt.',
        payload: '{ "photoId": "8f3c…", "eventCode": "QRYFPU" }',
      },
      {
        path: [...mqLive, ...liveEcran],
        boxes: ['mq', 'live', 'caddy', 'ecran'],
        message: 'event: withdraw',
        text: 'live prévient les grands écrans et la photo disparaît du mur.',
        payload: 'event: withdraw\ndata: { "photoId": "8f3c…" }',
      },
      {
        path: [...eventsMq, ...mqProcessing],
        boxes: ['events', 'mq', 'processing'],
        message: 'photo.erase.requested',
        text: 'Deuxième étape, supprimer les fichiers. processing efface l’original et toutes les tailles.',
        payload: '{ "photoId": "8f3c…", "sagaId": "70cb…" }',
      },
      {
        path: [...back(mqProcessing), ...back(eventsMq)],
        boxes: ['processing', 'mq', 'events'],
        message: 'photo.erase.done',
        text: 'Chaque commande est rejouée avec une attente qui double tant que la confirmation n’est pas revenue. Un service arrêté ne bloque jamais un effacement.',
        payload: 'nouvel essai après 1 s, 2 s, 4 s, 8 s …',
      },
      {
        path: [...eventsMq, ...mqFilm],
        boxes: ['events', 'mq', 'film'],
        message: 'film.requested',
        text: 'Troisième étape, le film est remonté sans les photos retirées s’il existait déjà.',
        payload: 'nouveau film sans les photos de l’invité',
      },
      {
        path: eventsPg,
        boxes: ['events', 'pg'],
        message: 'oublier',
        text: 'Dernière étape, le nom de l’invité est oublié en base et le reçu passe à terminé.',
        payload: 'invité supprimé\nreçu status = DONE',
      },
    ],
  },
];
