// Animated video chapter metadata for Game Feel (Steve Swink).
// Full-book 25m 09s illustrated video published on YouTube with 19 chapter timestamps.
export const GF_VIDEO_COMPLETO = {
  youtubeId: 'gSqpoCFHdb0',
  url: 'https://youtu.be/gSqpoCFHdb0',
  tituloPt: 'Game Feel do Zero | Todos os 19 Capítulos Ilustrados (Steve Swink)',
  tituloEn: 'Game Feel from Scratch | All 19 Illustrated Chapters (Steve Swink, pt-BR)',
  duracao: '25m 09s',
  poster: '/img/gf-vid-completo.jpg',
};

export const GF_VIDEOS = {
  'swink-1': { num: 1, start: 0, end: 70, ts: '00:00', endTs: '01:10', dur: '1m 10s', poster: '/img/gf-vid-01.jpg' },
  'swink-2': { num: 2, start: 70, end: 142, ts: '01:10', endTs: '02:22', dur: '1m 12s', poster: '/img/gf-vid-02.jpg' },
  'swink-3': { num: 3, start: 142, end: 216, ts: '02:22', endTs: '03:36', dur: '1m 14s', poster: '/img/gf-vid-03.jpg' },
  'swink-4': { num: 4, start: 216, end: 289, ts: '03:36', endTs: '04:49', dur: '1m 13s', poster: '/img/gf-vid-04.jpg' },
  'swink-5': { num: 5, start: 289, end: 365, ts: '04:49', endTs: '06:05', dur: '1m 16s', poster: '/img/gf-vid-05.jpg' },
  'swink-6': { num: 6, start: 365, end: 447, ts: '06:05', endTs: '07:27', dur: '1m 22s', poster: '/img/gf-vid-06.jpg' },
  'swink-7': { num: 7, start: 447, end: 525, ts: '07:27', endTs: '08:45', dur: '1m 18s', poster: '/img/gf-vid-07.jpg' },
  'swink-8': { num: 8, start: 525, end: 606, ts: '08:45', endTs: '10:06', dur: '1m 21s', poster: '/img/gf-vid-08.jpg' },
  'swink-9': { num: 9, start: 606, end: 689, ts: '10:06', endTs: '11:29', dur: '1m 23s', poster: '/img/gf-vid-09.jpg' },
  'swink-10': { num: 10, start: 689, end: 764, ts: '11:29', endTs: '12:44', dur: '1m 15s', poster: '/img/gf-vid-10.jpg' },
  'swink-11': { num: 11, start: 764, end: 845, ts: '12:44', endTs: '14:05', dur: '1m 21s', poster: '/img/gf-vid-11.jpg' },
  'swink-12': { num: 12, start: 845, end: 926, ts: '14:05', endTs: '15:26', dur: '1m 21s', poster: '/img/gf-vid-12.jpg' },
  'swink-13': { num: 13, start: 926, end: 1004, ts: '15:26', endTs: '16:44', dur: '1m 18s', poster: '/img/gf-vid-13.jpg' },
  'swink-14': { num: 14, start: 1004, end: 1085, ts: '16:44', endTs: '18:05', dur: '1m 21s', poster: '/img/gf-vid-14.jpg' },
  'swink-15': { num: 15, start: 1085, end: 1175, ts: '18:05', endTs: '19:35', dur: '1m 30s', poster: '/img/gf-vid-15.jpg' },
  'swink-16': { num: 16, start: 1175, end: 1257, ts: '19:35', endTs: '20:57', dur: '1m 22s', poster: '/img/gf-vid-16.jpg' },
  'swink-17': { num: 17, start: 1257, end: 1342, ts: '20:57', endTs: '22:22', dur: '1m 25s', poster: '/img/gf-vid-17.jpg' },
  'swink-18': { num: 18, start: 1342, end: 1423, ts: '22:22', endTs: '23:43', dur: '1m 21s', poster: '/img/gf-vid-18.jpg' },
  'swink-19': { num: 19, start: 1423, end: 1509, ts: '23:43', endTs: '25:09', dur: '1m 26s', poster: '/img/gf-vid-19.jpg' },
};

export const gfWatchUrl = id => {
  const v = GF_VIDEOS[id];
  if (!v) return GF_VIDEO_COMPLETO.url;
  return v.start > 0 ? `${GF_VIDEO_COMPLETO.url}?t=${v.start}` : GF_VIDEO_COMPLETO.url;
};
