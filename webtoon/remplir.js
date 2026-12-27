// À coller dans la page « Ajouter un épisode » de WEBTOON (interface en français), avec l'outil JavaScript du navigateur.
// programmer('ep02', 'fr', 10, 'Titre', '2027-01-07', 12, 30) : remplit, vérifie, puis valide seulement si tout est juste.
// Sans date (null) : l'épisode part tout de suite.
// n = nombre d'images dans gymvida-medias/webtoon/<ep>/<langue>/ ; heure de Paris si le PC est à l'heure de Paris.
window.programmer = async (ep, l, n, titre, date, h, m, valider = true) => {
  const R = 'https://raw.githubusercontent.com/stevo32800/gymvida-medias/main/webtoon/' + ep + '/', $ = i => document.getElementById(i);
  const w = t => new Promise(r => setTimeout(r, t)), p2 = x => String(x).padStart(2, '0');
  const f = async (u, nom) => { const r = await fetch(u); if (!r.ok) throw u + ' ' + r.status; return new File([await r.blob()], nom, { type: 'image/jpeg' }); };
  const mets = (id, fs) => { const d = new DataTransfer(); fs.forEach(x => d.items.add(x)); $(id).files = d.files; $(id).dispatchEvent(new Event('change', { bubbles: true })); };
  const v = await f(R + 'vignette.jpg', 'vignette.jpg');
  const im = await Promise.all([...Array(n)].map((_, i) => f(R + l + '/' + p2(i + 1) + '.jpg', p2(i + 1) + '.jpg')));
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call($('episode_title'), titre);
  $('episode_title').dispatchEvent(new Event('input', { bubbles: true })); $('episode_title').dispatchEvent(new Event('change', { bubbles: true }));
  mets('thumbnailInput', [v]); await w(1500); mets('episodeImageInput', im);
  const cal = date && await prog(), B = [...document.querySelectorAll('main button')];
  async function prog() { $('publish_scheduled').click(); await w(800); const c = [...document.querySelectorAll('input')].find(x => x._flatpickr); c._flatpickr.setDate(date, true); await w(400); return c; }
  const ih = B.findIndex(b => /heures/.test(b.innerText)), mi = B.findIndex(b => /minutes/.test(b.innerText));
  if (date) { B[ih].click(); await w(300); B[ih + 1 + h].click(); await w(300); B[mi].click(); await w(300); B[mi + 1 + m / 10].click(); await w(400); }
  else { $('publish_immediately').click(); await w(400); }
  const noms = () => (document.querySelector('main').innerText.match(/\d+\. \d\d\.jpg/g) || []).join(',');
  const voulu = [...Array(n)].map((_, i) => (i + 1) + '. ' + p2(i + 1) + '.jpg').join(',');
  const pretes = () => [...document.querySelectorAll('main img')].filter(i => i.naturalWidth == 800).length;
  for (let i = 0; i < 40 && !(noms() == voulu && pretes() == n); i++) await w(1000);
  const e = { numero: $('episode_number').value, titre: $('episode_title').value, date: date && cal.value, h: date && parseInt(B[ih].innerText), m: date && parseInt(B[mi].innerText), programme: $('publish_scheduled').checked, images: pretes(), ordre: noms() == voulu, vignette: [...document.querySelectorAll('main img')].some(i => i.naturalWidth == 202) };
  const ok = e.titre == titre && (date ? e.date == date && e.h == h && e.m == m && e.programme : !e.programme) && e.images == n && e.ordre && e.vignette;
  if (ok && valider) B.find(b => b.innerText.trim() == 'Ajouter un épisode').click();
  await w(5000);
  return JSON.stringify([ok, e]);
};
// Page « Modifier l'épisode » : remplacer('ep04b', 'fr', 10, 'Titre', '2027-01-21') change titre, miniature et images, garde la date, vérifie, puis enregistre.
window.remplacer = async (ep, l, n, titre, date, valider = true) => {
  const R = 'https://raw.githubusercontent.com/stevo32800/gymvida-medias/main/webtoon/' + ep + '/', $ = i => document.getElementById(i);
  const w = t => new Promise(r => setTimeout(r, t)), p2 = x => String(x).padStart(2, '0'), main = () => document.querySelector('main');
  const f = async (u, nom) => { const r = await fetch(u); if (!r.ok) throw u + ' ' + r.status; return new File([await r.blob()], nom, { type: 'image/jpeg' }); };
  const mets = (id, fs) => { const d = new DataTransfer(); fs.forEach(x => d.items.add(x)); $(id).files = d.files; $(id).dispatchEvent(new Event('change', { bubbles: true })); };
  const v = await f(R + 'vignette.jpg', 'vignette.jpg');
  const im = await Promise.all([...Array(n)].map((_, i) => f(R + l + '/' + p2(i + 1) + '.jpg', p2(i + 1) + '.jpg')));
  const B = t => [...document.querySelectorAll('button')].find(b => b.offsetParent && b.innerText.trim() == t), noms = () => (main().innerText.match(/\d+\. \S+\.jpg/g) || []);
  if (noms().length) { if (!B('Oui')) { B('Tout supprimer').click(); await w(1200); } B('Oui').click(); await w(1500); }
  if (noms().length) return 'images pas vidées';
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call($('episode_title'), titre);
  $('episode_title').dispatchEvent(new Event('input', { bubbles: true })); $('episode_title').dispatchEvent(new Event('change', { bubbles: true }));
  mets('thumbnailInput', [v]); await w(1500); mets('episodeImageInput', im);
  const voulu = [...Array(n)].map((_, i) => (i + 1) + '. ' + p2(i + 1) + '.jpg').join(',');
  const pretes = () => [...document.querySelectorAll('main img')].filter(i => i.naturalWidth == 800).length;
  for (let i = 0; i < 25 && !(noms().join(',') == voulu && pretes() == n); i++) await w(1000);
  const d = [...document.querySelectorAll('input')].find(x => x._flatpickr);
  const e = { titre: $('episode_title').value, date: d && d.value, programme: $('publish_scheduled').checked, images: pretes(), ordre: noms().join(',') == voulu };
  const ok = e.titre == titre && e.date == date && e.programme && e.images == n && e.ordre;
  if (ok && valider) B('Enregistrer les modifications').click();
  await w(3000); window.__fini = JSON.stringify([ok, e, location.href]); return window.__fini;
};
