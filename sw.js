const release = {"shell":["index.html","manifest.webmanifest","app-icon-180.png","app-icon-192.png","app-icon-512.png","assets/camera-shutter-CCtDc4Wg.wav","assets/friend-BQgbqo2R.mp4","assets/index-C8bURvVo.css","assets/index-QwWl9E7h.js","assets/new-year-CbctKAj4.mp4","assets/thanks-Dnd2yfPH.mp4"],"assets":["assets/album_cover-CWTMmGw3.png","assets/anton_curly-49ZmR2QK.png","assets/anton_glasses-DZ47O4IB.png","assets/anya-BkULnqL3.png","assets/applause-CNxcddL0.png","assets/arkady-D226Uy0d.png","assets/assembly-hall-L-21VfCb.webp","assets/autumn_camp-BnhZTBTn.png","assets/badges-Om66t8-0.webp","assets/birthday-MGUL_AbJ.webp","assets/camera-shutter-CCtDc4Wg.wav","assets/campus-lab-Dr7FIAUw.webp","assets/campus-square-ZzTiwFw1.webp","assets/classroom-GRqoHToc.png","assets/corridor-gYIO32C6.png","assets/dean_office-DT_f37jp.png","assets/denil-D5i1qEqD.png","assets/diploma-DE-DJIfy.png","assets/disco-DnaqaHRg.webp","assets/dormitory-BhUVHX-1.webp","assets/elena-C-dXppmG.png","assets/engineer-D_3SrQHh.png","assets/fedya-Kuef0Iic.png","assets/final_monument-ChqTyyJ5.png","assets/friend-BQgbqo2R.mp4","assets/gosha-BPD575cn.png","assets/graduation-BgDEzjJm.webp","assets/group-photo-1-CDqc34qi.webp","assets/group-photo-2-BBQPtC8a.webp","assets/group-photo-3-C-un-mh2.webp","assets/group-photo-4-CRASaq_6.webp","assets/hallway_alt-BkE-hPLv.png","assets/historic_building-J12dS_-J.png","assets/index-C8bURvVo.css","assets/index-QwWl9E7h.js","assets/initiation-vekLY_bZ.webp","assets/interpreting-CtbOgkKk.webp","assets/interview-DRSyrhqW.webp","assets/items_sheet-BeJdAihV.png","assets/jam-and-spoon-CSN8IYyM.webp","assets/lecture_hall-DWabdAtB.png","assets/liza-1H1BvMZ8.png","assets/mail-Dhqy31eK.webp","assets/maslenitsa-B9TxRE2A.webp","assets/mikhail-fk3A-5lC.png","assets/nav_camp-B_sgTm2Y.png","assets/new-year-CbctKAj4.mp4","assets/nika-BHN61Rvq.png","assets/open-book-CYxgwQQb.webp","assets/open-day-CsUNuEhl.webp","assets/pancake-plate-BmUiwEDv.webp","assets/portrait-framed-17sLcfQV.webp","assets/portrait-framed-25PgnmkQ.webp","assets/portrait-framed-B7F39CeG.webp","assets/portrait-framed-BILZiCvw.webp","assets/portrait-framed-BMOeUZo7.webp","assets/portrait-framed-Bl9MGE4G.webp","assets/portrait-framed-BlBnbVoQ.webp","assets/portrait-framed-CKaskHQi.webp","assets/portrait-framed-C_bPbLfK.webp","assets/portrait-framed-CftVllLr.webp","assets/portrait-framed-CqMBI4Wo.png","assets/portrait-framed-CrKLB4Co.webp","assets/portrait-framed-CvoHeFzP.webp","assets/portrait-framed-DAWGWMhZ.webp","assets/portrait-framed-DlsyX1kL.webp","assets/portrait-framed-Z37MYPOr.webp","assets/portrait-k7qSyMHx.png","assets/realms-BWhm13mD.webp","assets/sasha-CbztqJqm.png","assets/session-CXyBINXb.webp","assets/slava-DSOwxPWz.png","assets/snow_camp-Bg3sHk8e.png","assets/speech-BN4pz8Ar.png","assets/stupino-C4MNyqkn.webp","assets/summer-campus-BGlxte5s.webp","assets/summer_campus_alt-HVHpnWMb.png","assets/teacher-day-BrVH0xC2.webp","assets/thanks-Dnd2yfPH.mp4","assets/vanya-DEDw5XAB.png","assets/walk-BueWqtko.png","assets/walk-CATnUM_k.png","assets/walk-CImrQXoA.png","assets/walk-D9SRvBZM.png","assets/walk-DDrm97WW.png","assets/walk-DHB7zf5y.png","assets/walk-D_NVwSAw.png","assets/walk-DgL8YhOF.png","assets/walk-Dmbr_N0H.png","assets/walk-Dp_am0n1.png","assets/walk-DsjWVqY2.png","assets/walk-FFOcx7f-.png","assets/walk-XypkZRs-.png","assets/winter_campus-BEKsgT4F.png","assets/winter_room-DqzDEzaj.png","index.html"],"version":"bfb716e0497eabe3"};
const scope = self.registration.scope;
const cachePrefix = 'midnight:' + scope + ':';
const cacheName = cachePrefix + release.version;
const absolute = path => new URL(path, scope).href;
const index = absolute('index.html');
const assets = new Set([...release.assets, ...release.shell].map(absolute));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(
    release.shell.map(path => new Request(absolute(path), { cache: 'reload' })),
  )));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(cachePrefix) && name !== cacheName)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function serve(request, url) {
  const cache = await caches.open(cacheName);
  const saved = await cache.match(url, { ignoreVary: true });
  if (saved) {
    const range = request.headers.get('Range');
    return range ? (await partialResponse(saved, range)) ?? fetch(request) : saved;
  }

  const response = await fetch(request);
  if (response.status === 200 && !request.headers.has('Range')) {
    await cache.put(url, response.clone()).catch(() => {});
  }
  return response;
}

async function partialResponse(response, range) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!match || (!match[1] && !match[2])) return;

  const data = await response.blob();
  const size = data.size;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
  }
  return new Response(data.slice(start, end + 1), {
    status: 206,
    headers: {
      'Accept-Ranges': 'bytes',
      'Content-Type': data.type,
      'Content-Length': String(end - start + 1),
      'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
    },
  });
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;

  const url = new URL(request.url);
  url.search = '';
  if (request.mode === 'navigate' && (url.href === scope || url.href === index)) {
    event.respondWith(serve(request, index).catch(() => fetch(request)));
  } else if (assets.has(url.href)) {
    event.respondWith(serve(request, url.href).catch(() => fetch(request)));
  }
});
