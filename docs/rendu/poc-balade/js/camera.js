// Caméra en orbite autour du personnage + clavier et souris.
// Souris : cliquer-glisser (gauche ou droit) pour tourner, molette pour zoomer. Clavier : lu par event.code (position physique des
// touches), donc WASD sur un clavier QWERTY et ZQSD sur un AZERTY sont les mêmes touches. Flèches aussi. Maj pour courir.
import * as THREE from 'three';

const RAD = Math.PI / 180;
export class Orbite {
  constructor(camera, dom, e = {}) {
    this.camera = camera; this.dom = dom;
    this.lacet = (e.lacet ?? 0) * RAD; this.tangage = Math.min(55, e.tangage ?? 20) * RAD; this.TMIN = 1 * RAD; this.TMAX = 55 * RAD; this.ZMIN = 3.5; this.ZMAX = 32;
    this.zoom = Math.min(this.ZMAX, Math.max(this.ZMIN, e.zoom ?? 17)); this.dist = this.zoom;
    this.cible = new THREE.Vector3(); this.leve = 0; this.leveBut = 0; this.dev = 0; this.devBut = 0; this.lacetVu = this.lacet; this.ratio = 1; this.zl = this.zoom; this.pret = false; this.touches = new Set(); this.glisse = false; this.auto = false;
    const sur = ev => ev.target === dom;
    dom.addEventListener('pointerdown', ev => { document.activeElement?.blur?.(); if (ev.button !== 0 && ev.button !== 2) return; this.glisse = true; this.px = ev.clientX; this.py = ev.clientY; dom.setPointerCapture(ev.pointerId); dom.style.cursor = 'grabbing'; });
    dom.addEventListener('pointermove', ev => { if (!this.glisse) return; const dx = ev.clientX - this.px, dy = ev.clientY - this.py; this.px = ev.clientX; this.py = ev.clientY; this.lacet -= dx * 0.0055; this.tangage = Math.min(this.TMAX, Math.max(this.TMIN, this.tangage + dy * 0.0042)); });
    const fin = ev => { this.glisse = false; dom.style.cursor = 'grab'; try { dom.releasePointerCapture(ev.pointerId); } catch { /* déjà relâché */ } };
    dom.addEventListener('pointerup', fin); dom.addEventListener('pointercancel', fin);
    dom.addEventListener('contextmenu', ev => ev.preventDefault());
    dom.addEventListener('wheel', ev => { ev.preventDefault(); const d = ev.deltaMode === 1 ? ev.deltaY * 30 : ev.deltaY; this.zoom = Math.min(this.ZMAX, Math.max(this.ZMIN, this.zoom * Math.exp(d * 0.0011))); }, { passive: false });
    addEventListener('keydown', ev => { if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || ev.metaKey || ev.ctrlKey) return; this.touches.add(ev.code); if (ev.code.startsWith('Arrow') || ev.code === 'Space') ev.preventDefault(); });
    addEventListener('keyup', ev => this.touches.delete(ev.code));
    addEventListener('blur', () => this.touches.clear());
    dom.style.cursor = 'grab'; dom.style.touchAction = 'none';
  }
  // direction voulue par le joueur, dans le repère du monde (relative à la caméra) ; longueur 0 ou 1
  direction(out) {
    const t = this.touches, av = (t.has('KeyW') || t.has('ArrowUp') ? 1 : 0) - (t.has('KeyS') || t.has('ArrowDown') ? 1 : 0), dr = (t.has('KeyD') || t.has('ArrowRight') ? 1 : 0) - (t.has('KeyA') || t.has('ArrowLeft') ? 1 : 0);
    const s = Math.sin(this.lacet), c = Math.cos(this.lacet); out.set(-s * av + c * dr, 0, -c * av - s * dr); if (out.lengthSq() > 0) out.normalize(); return out;
  }
  get course() { return this.touches.has('ShiftLeft') || this.touches.has('ShiftRight'); }
  // Suit le personnage avec un léger lissage. Les maisons ne bloquent pas la caméra (elles s'effacent, voir monde.js et main.js).
  // Seul le terrain (sol, terrasses) la retient, et elle n'entre JAMAIS dans la pierre :
  //   1. elle monte (15° d'abord, jusqu'à 35° si ça ne suffit pas) ;
  //   2. si le personnage est au pied d'une terrasse et qu'elle devrait être dedans, elle glisse vers le côté libre le plus proche
  //      (this.dev, un écart de lacet qui revient à zéro dès que la vue voulue est libre) ; les touches restent relatives à la vue voulue ;
  //   3. sinon elle se rapproche (2 m au plus près).
  // La distance ne change jamais de plus de 1,7 fois sa valeur par seconde (pas de saut de taille du personnage), sauf si c'est
  // le seul moyen de ne pas entrer dans la pierre. Le bord du quartier est une limite continue (calculée, pas échantillonnée).
  // `sol(x, z)` rend la hauteur du terrain ; `dans.boite` = [x0, z0, x1, z1] du quartier.
  maj(dt, pos, o, sol, hauteurVue = 1.25, dans = null) {
    const but = new THREE.Vector3(pos.x, pos.y + hauteurVue, pos.z), k = r => (dt === 0 ? 1 : 1 - Math.exp(-dt * r)), lim = (v, m) => Math.max(-m, Math.min(m, v)), V = dt === 0 ? 99 : 1.7 * dt;
    if (!this.pret) { this.cible.copy(but); this.pret = true; this.zl = this.zoom; } else this.cible.lerp(but, o.lissage > 0.001 ? 1 - Math.exp(-dt / o.lissage) : 1);
    this.zl *= Math.exp(lim(Math.log(this.zoom / this.zl) * k(8), V));     // molette : zoom lissé, vitesse bornée (un grand coup de molette ne fait pas sauter la taille)
    const C = this.cible, zoom = this.zl, PRES = Math.min(zoom, 2), MIN = Math.min(zoom, 4.5);
    const rayon = (lac, tg) => { const c = Math.cos(tg), dx = Math.sin(lac) * c, dy = Math.sin(tg), dz = Math.cos(lac) * c; const sous = t => C.y + dy * t < sol(C.x + dx * t, C.z + dz * t) + 0.35;
      for (let t = 0.6; t <= zoom + 0.3; t += 0.3) if (sous(Math.min(t, zoom))) { let a = t - 0.3, b = Math.min(t, zoom); for (let i = 0; i < 6; i++) { const m = (a + b) / 2; if (sous(m)) b = m; else a = m; } return Math.max(0.3, b - 0.4); }   // point de contact affiné : la distance varie sans marches quand on tourne
      return zoom; };
    let vise = zoom, dur = zoom;
    if (o.evitement && sol) {
      const monte = lac => { let best = [0, 0]; for (const d of [0, 0.05, 0.1, 0.15, 0.2, 0.26, 0.36, 0.48, 0.61]) { if (d && this.tangage + d > 1.05) break; if (d > 0.27 && best[1] >= MIN) break; const L = rayon(lac, this.tangage + d); if (L > best[1] + 0.4) best = [d, L]; if (L >= zoom - 0.01) break; } return best; };
      let best = monte(this.lacet), devBut = 0;
      if (best[1] < (this.devBut ? Math.min(zoom, 7) : MIN)) {              // la vue voulue est dans la pierre : on cherche le côté libre le plus proche
        let choix = null, mieux = null;
        for (const a of [this.devBut, ...[0.35, 0.7, 1.05, 1.4, 1.75].flatMap(a => (this.devBut < 0 ? [-a, a] : [a, -a]))]) { if (!a) continue; const b2 = monte(this.lacet + a);
          if (b2[1] >= Math.min(zoom, a === this.devBut ? 5.5 : 7.5)) { choix = [a, b2]; break; } if (!mieux || b2[1] > mieux[1][1] + 0.5) mieux = [a, b2]; }
        if (!choix && mieux && mieux[1][1] > best[1] + 1) choix = mieux;
        if (choix) { devBut = choix[0]; best = choix[1]; }
      }
      // hystérésis : on garde la levée visée tant que la nouvelle n'apporte pas nettement mieux (sinon la caméra pompe)
      if (best[0] > 0 && this.leveBut > 0 && Math.abs(best[0] - this.leveBut) < 0.11 && rayon(this.lacet + devBut, this.tangage + this.leveBut) >= best[1] - 0.8) best[0] = this.leveBut;
      this.leveBut = best[0]; this.devBut = devBut;
      this.leve += (best[0] - this.leve) * k(5); this.dev += lim((devBut - this.dev) * k(5), dt === 0 ? 99 : 3 * dt);
      // longueur libre le long de la vue réelle ; et la même en éventail (±29°) pour commencer à se rapprocher AVANT que le rayon touche
      const lac = this.lacet + this.dev, tg = this.tangage + this.leve; let L = rayon(lac, tg), Lf = L;
      for (const a of [0.05, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5]) Lf = Math.min(Lf, Math.min(rayon(lac + a, tg), rayon(lac - a, tg)) + 10 * a);
      vise = Math.max(Lf, PRES); dur = Math.max(L, PRES);
    } else { this.leve = 0; this.leveBut = 0; this.dev = 0; this.devBut = 0; }
    this.ratio += lim((vise / zoom - this.ratio) * k(6), V * this.ratio);
    let dist = Math.min(zoom * this.ratio, dur);
    const lac = this.lacet + this.dev, tg = this.tangage + this.leve, sl = Math.sin(lac), cl = Math.cos(lac), cp = Math.cos(tg), dir = new THREE.Vector3(sl * cp, Math.sin(tg), cl * cp);
    if (dans?.boite) { const [x0, z0, x1, z1] = dans.boite; let t = 1e9; if (dir.x > 1e-6) t = Math.min(t, (x1 - C.x) / dir.x); else if (dir.x < -1e-6) t = Math.min(t, (x0 - C.x) / dir.x); if (dir.z > 1e-6) t = Math.min(t, (z1 - C.z) / dir.z); else if (dir.z < -1e-6) t = Math.min(t, (z0 - C.z) / dir.z); dist = Math.min(dist, Math.max(t - 0.3, PRES)); }
    if (dist < zoom * this.ratio) this.ratio = dist / zoom;
    this.dist = dist; this.lacetVu = lac;
    this.camera.position.copy(this.cible).addScaledVector(dir, this.dist);
    if (o.evitement && sol) { const s = sol(this.camera.position.x, this.camera.position.z) + 0.3; if (this.camera.position.y < s) this.camera.position.y = s; }   // dernier filet : jamais sous le terrain
    this.camera.lookAt(this.cible); this.camera.updateMatrixWorld(); this.camera.matrixWorldInverse.copy(this.camera.matrixWorld).invert();
  }
}
