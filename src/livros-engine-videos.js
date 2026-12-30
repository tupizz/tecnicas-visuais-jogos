// Animated video chapter metadata for Game Engine Architecture, 2nd Ed. (Jason Gregory).
// Full-book 31m 00s illustrated video published on YouTube with 16 chapter timestamps.
export const GEA_VIDEO_COMPLETO = {
  youtubeId: 'Mampqi_BVZM',
  url: 'https://youtu.be/Mampqi_BVZM',
  tituloPt: 'Game Engine Architecture do Zero | Todos os 16 Capítulos Ilustrados (Jason Gregory)',
  tituloEn: 'Game Engine Architecture from scratch | All 16 illustrated chapters (Portuguese, pt-BR)',
  duracao: '31m 00s',
  minutos: '31 min',
  poster: '/img/gea-vid-completo.jpg',
};

export const GEA_VIDEOS = {
  'arquitetura-runtime': { num: 1, start: 0, end: 103, ts: '00:00', endTs: '01:43', dur: '1m 43s', poster: '/img/gea-vid-01.jpg' },
  'ferramentas-perfil': { num: 2, start: 103, end: 211, ts: '01:43', endTs: '03:31', dur: '1m 48s', poster: '/img/gea-vid-02.jpg' },
  'engenharia-cache': { num: 3, start: 211, end: 326, ts: '03:31', endTs: '05:26', dur: '1m 55s', poster: '/img/gea-vid-03.jpg' },
  'matematica-3d': { num: 4, start: 326, end: 446, ts: '05:26', endTs: '07:26', dur: '2m 00s', poster: '/img/gea-vid-04.jpg' },
  'sistemas-memoria': { num: 5, start: 446, end: 564, ts: '07:26', endTs: '09:24', dur: '1m 58s', poster: '/img/gea-vid-05.jpg' },
  'recursos-streaming': { num: 6, start: 564, end: 676, ts: '09:24', endTs: '11:16', dur: '1m 52s', poster: '/img/gea-vid-06.jpg' },
  'loop-multiprocessamento': { num: 7, start: 676, end: 788, ts: '11:16', endTs: '13:08', dur: '1m 52s', poster: '/img/gea-vid-07.jpg' },
  'entrada-hid': { num: 8, start: 788, end: 901, ts: '13:08', endTs: '15:01', dur: '1m 53s', poster: '/img/gea-vid-08.jpg' },
  'depuracao-profiling': { num: 9, start: 901, end: 1012, ts: '15:01', endTs: '16:52', dur: '1m 51s', poster: '/img/gea-vid-09.jpg' },
  'motor-renderizacao': { num: 10, start: 1012, end: 1139, ts: '16:52', endTs: '18:59', dur: '2m 07s', poster: '/img/gea-vid-10.jpg' },
  'sistema-animacao': { num: 11, start: 1139, end: 1256, ts: '18:59', endTs: '20:56', dur: '1m 57s', poster: '/img/gea-vid-11.jpg' },
  'colisao-fisica': { num: 12, start: 1256, end: 1380, ts: '20:56', endTs: '23:00', dur: '2m 04s', poster: '/img/gea-vid-12.jpg' },
  'sistema-audio': { num: 13, start: 1380, end: 1498, ts: '23:00', endTs: '24:58', dur: '1m 58s', poster: '/img/gea-vid-13.jpg' },
  'anatomia-mundo': { num: 14, start: 1498, end: 1610, ts: '24:58', endTs: '26:50', dur: '1m 52s', poster: '/img/gea-vid-14.jpg' },
  'gameplay-chunks': { num: 15, start: 1610, end: 1737, ts: '26:50', endTs: '28:57', dur: '2m 07s', poster: '/img/gea-vid-15.jpg' },
  'alem-do-motor': { num: 16, start: 1737, end: 1860, ts: '28:57', endTs: '31:00', dur: '2m 03s', poster: '/img/gea-vid-16.jpg' },
};

export const geaWatchUrl = id => {
  const v = GEA_VIDEOS[id];
  if (!v) return GEA_VIDEO_COMPLETO.url;
  return v.start > 0 ? `${GEA_VIDEO_COMPLETO.url}?t=${v.start}` : GEA_VIDEO_COMPLETO.url;
};
