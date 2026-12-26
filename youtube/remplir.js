// À coller dans YouTube Studio (navigateur intégré) avec l'outil JavaScript. Prépare une vidéo, ne valide jamais seul.
// yt.fichier(url, taille, nom) puis yt.details('ep1-fr'). Les textes viennent de youtube/textes.json.
window.yt = {
  w: t => new Promise(r => setTimeout(r, t)),
  async fichier(url, taille, nom) {
    const r = await fetch(url); if (!r.ok) throw 'lecture ' + r.status;
    const b = await r.blob(); if (b.size != taille) throw 'taille ' + b.size;
    const d = new DataTransfer(); d.items.add(new File([b], nom, { type: 'video/mp4' }));
    const e = document.querySelector('input[type=file][name=Filedata]'); e.files = d.files;
    e.dispatchEvent(new Event('change', { bubbles: true })); return 'envoyé';
  },
  async ecrire(e, t) {
    e.focus(); await this.w(200); document.execCommand('selectAll'); document.execCommand('insertText', false, t); await this.w(600); e.blur();
  },
  async details(cle) {
    const T = (await (await fetch('https://raw.githubusercontent.com/stevo32800/gymvida-medias/main/youtube/textes.json', { cache: 'no-store' })).json())[cle];
    const D = document.querySelector('ytcp-uploads-dialog'), b = [...D.querySelectorAll('#textbox')];
    await this.ecrire(b[0], T.titre); await this.ecrire(b[1], T.description);
    D.querySelector('tp-yt-paper-radio-button[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]').click(); await this.w(500);
    const net = x => x.replace(/\s+/g, ' ').trim();
    return JSON.stringify({ titre: net(b[0].innerText) == net(T.titre), description: net(b[1].innerText) == net(T.description), enfants: D.querySelector('tp-yt-paper-radio-button[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]').getAttribute('aria-checked'), date: T.date, heure: T.heure_paris, vu: b[0].innerText });
  }
};
