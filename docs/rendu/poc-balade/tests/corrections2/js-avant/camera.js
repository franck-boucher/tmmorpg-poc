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
    this.cible = new THREE.Vector3(); this.leve = 0; this.leveBut = 0; this.ratio = 1; this.zl = this.zoom; this.pret = false; this.touches = new Set(); this.glisse = false; this.auto = false;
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
  // Suit le personnage avec un léger lissage. Les maisons ne bloquent plus la caméra (elles s'effacent autour du personnage, voir monde.js).
  // Seuls le terrain (sol, terrasses) et le bord du quartier la retiennent : elle monte un peu (15° au plus), puis se rapproche,
  // jamais à moins de 4,5 m, avec le même lissage dans les deux sens. `sol(x, z)` rend la hauteur du terrain ; `dans(x, z)` dit si on est dans le quartier.
  maj(dt, pos, o, sol, hauteurVue = 1.25, dans = null) {
    const but = new THREE.Vector3(pos.x, pos.y + hauteurVue, pos.z), k = r => (dt === 0 ? 1 : 1 - Math.exp(-dt * r));
    if (!this.pret) { this.cible.copy(but); this.pret = true; this.zl = this.zoom; } else this.cible.lerp(but, o.lissage > 0.001 ? 1 - Math.exp(-dt / o.lissage) : 1);
    this.zl += (this.zoom - this.zl) * k(8);                         // molette : zoom lissé, pareil en avant et en arrière
    const C = this.cible, zoom = this.zl, sl = Math.sin(this.lacet), cl = Math.cos(this.lacet);
    const libre = tg => { const c = Math.cos(tg), dx = sl * c, dy = Math.sin(tg), dz = cl * c; for (let t = 0.6; t <= zoom; t += 0.3) { const x = C.x + dx * t, z = C.z + dz * t; if (C.y + dy * t < sol(x, z) + 0.35 || (dans && !dans(x, z))) return Math.max(0.3, t - 0.4); } return zoom; };
    let ratio = 1;
    if (o.evitement && sol) {
      let best = [0, 0];
      for (const d of [0, 0.05, 0.1, 0.15, 0.2, 0.26]) { if (d && this.tangage + d > 1.05) break; const L = libre(this.tangage + d); if (L > best[1] + 0.4) best = [d, L]; if (L >= zoom - 0.01) break; }
      // hystérésis : on garde la levée visée tant que la nouvelle n'apporte pas nettement mieux (sinon la caméra pompe)
      if (best[0] > 0 && this.leveBut > 0 && Math.abs(best[0] - this.leveBut) < 0.11 && libre(this.tangage + this.leveBut) >= best[1] - 0.8) best[0] = this.leveBut;
      this.leveBut = best[0];
      this.leve += (best[0] - this.leve) * k(5);
      ratio = Math.max(libre(this.tangage + this.leve), Math.min(zoom, 4.5)) / zoom;
    } else { this.leve = 0; this.leveBut = 0; }
    this.ratio += (ratio - this.ratio) * k(5);
    this.dist = zoom * this.ratio;
    const tg = this.tangage + this.leve, cp = Math.cos(tg), dir = new THREE.Vector3(sl * cp, Math.sin(tg), cl * cp);
    this.camera.position.copy(this.cible).addScaledVector(dir, this.dist); this.camera.lookAt(this.cible); this.camera.updateMatrixWorld(); this.camera.matrixWorldInverse.copy(this.camera.matrixWorld).invert();
  }
}
