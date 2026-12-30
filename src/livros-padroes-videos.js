// Animated video chapter metadata for Game Programming Patterns (Robert Nystrom).
// Full-book 43m 08s illustrated video published on YouTube with 20 chapter timestamps.
export const GPP_VIDEO_COMPLETO = {
  youtubeId: 'VLsxTAzx-JA',
  url: 'https://youtu.be/VLsxTAzx-JA',
  tituloPt: 'Game Programming Patterns do zero | Todos os 20 capítulos ilustrados (Robert Nystrom)',
  tituloEn: 'Game Programming Patterns from scratch | All 20 illustrated chapters (Portuguese, pt-BR)',
  duracao: '43m 08s',
  poster: '/img/gpp-vid-completo.jpg',
};

export const GPP_VIDEOS = {
  'arquitetura-performance': { num: 1, start: 0, end: 241, ts: '00:00', endTs: '04:01', dur: '4m 01s', poster: '/img/gpp-vid-01.jpg' },
  command: { num: 2, start: 241, end: 381, ts: '04:01', endTs: '06:21', dur: '2m 20s', poster: '/img/gpp-vid-02.jpg' },
  flyweight: { num: 3, start: 381, end: 506, ts: '06:21', endTs: '08:26', dur: '2m 05s', poster: '/img/gpp-vid-03.jpg' },
  observer: { num: 4, start: 506, end: 627, ts: '08:26', endTs: '10:27', dur: '2m 01s', poster: '/img/gpp-vid-04.jpg' },
  prototype: { num: 5, start: 627, end: 746, ts: '10:27', endTs: '12:26', dur: '1m 59s', poster: '/img/gpp-vid-05.jpg' },
  singleton: { num: 6, start: 746, end: 864, ts: '12:26', endTs: '14:24', dur: '1m 58s', poster: '/img/gpp-vid-06.jpg' },
  state: { num: 7, start: 864, end: 992, ts: '14:24', endTs: '16:32', dur: '2m 08s', poster: '/img/gpp-vid-07.jpg' },
  'double-buffer': { num: 8, start: 992, end: 1120, ts: '16:32', endTs: '18:40', dur: '2m 08s', poster: '/img/gpp-vid-08.jpg' },
  'game-loop': { num: 9, start: 1120, end: 1248, ts: '18:40', endTs: '20:48', dur: '2m 08s', poster: '/img/gpp-vid-09.jpg' },
  'update-method': { num: 10, start: 1248, end: 1367, ts: '20:48', endTs: '22:47', dur: '1m 59s', poster: '/img/gpp-vid-10.jpg' },
  bytecode: { num: 11, start: 1367, end: 1492, ts: '22:47', endTs: '24:52', dur: '2m 05s', poster: '/img/gpp-vid-11.jpg' },
  'subclass-sandbox': { num: 12, start: 1492, end: 1616, ts: '24:52', endTs: '26:56', dur: '2m 04s', poster: '/img/gpp-vid-12.jpg' },
  'type-object': { num: 13, start: 1616, end: 1741, ts: '26:56', endTs: '29:01', dur: '2m 05s', poster: '/img/gpp-vid-13.jpg' },
  component: { num: 14, start: 1741, end: 1863, ts: '29:01', endTs: '31:03', dur: '2m 02s', poster: '/img/gpp-vid-14.jpg' },
  'event-queue': { num: 15, start: 1863, end: 1982, ts: '31:03', endTs: '33:02', dur: '1m 59s', poster: '/img/gpp-vid-15.jpg' },
  'service-locator': { num: 16, start: 1982, end: 2100, ts: '33:02', endTs: '35:00', dur: '1m 58s', poster: '/img/gpp-vid-16.jpg' },
  'data-locality': { num: 17, start: 2100, end: 2224, ts: '35:00', endTs: '37:04', dur: '2m 04s', poster: '/img/gpp-vid-17.jpg' },
  'dirty-flag': { num: 18, start: 2224, end: 2344, ts: '37:04', endTs: '39:04', dur: '2m 00s', poster: '/img/gpp-vid-18.jpg' },
  'object-pool': { num: 19, start: 2344, end: 2463, ts: '39:04', endTs: '41:03', dur: '1m 59s', poster: '/img/gpp-vid-19.jpg' },
  'spatial-partition': { num: 20, start: 2463, end: 2588, ts: '41:03', endTs: '43:08', dur: '2m 05s', poster: '/img/gpp-vid-20.jpg' },
};

export const gppWatchUrl = id => {
  const v = GPP_VIDEOS[id];
  if (!v) return GPP_VIDEO_COMPLETO.url;
  return v.start > 0 ? `${GPP_VIDEO_COMPLETO.url}?t=${v.start}` : GPP_VIDEO_COMPLETO.url;
};
