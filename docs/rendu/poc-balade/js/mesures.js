// Compteur à l'écran : images par seconde, temps par image (moyenne et pire sur 2 secondes), appels de dessin, triangles, résolution réelle.
export class Mesures {
  constructor(el) { this.el = el; this.dts = []; this.cpu = []; this.t = 0; this.tout = []; this.txt = ''; }
  image(dtMs, cpuMs, now, info, taille, extra = '') {
    this.dts.push([now, dtMs]); this.cpu.push(cpuMs); while (this.dts.length && now - this.dts[0][0] > 2000) { this.dts.shift(); this.cpu.shift(); }
    if (this.enregistre) this.tout.push(dtMs);
    if (now - this.t < 250) return; this.t = now;
    const v = this.dts.map(x => x[1]), moy = v.reduce((a, b) => a + b, 0) / v.length, pire = Math.max(...v), cpu = this.cpu.reduce((a, b) => a + b, 0) / this.cpu.length;
    this.etat = { ips: 1000 / moy, moy, pire, cpu, appels: info.calls, triangles: info.triangles, taille };
    this.txt = `${(1000 / moy).toFixed(0)} images/s · ${moy.toFixed(1)} ms moy. · ${pire.toFixed(1)} ms pire (2 s) · travail CPU ${cpu.toFixed(1)} ms\n${info.calls} appels de dessin · ${Math.round(info.triangles / 1000)}k triangles · ${taille[0]} × ${taille[1]} px${extra}`;
    if (this.el && this.el.style.display !== 'none') this.el.textContent = this.txt;
  }
  bilan() { const v = [...this.tout].sort((a, b) => a - b), q = p => v[Math.min(v.length - 1, Math.floor(v.length * p))] || 0, moy = v.reduce((a, b) => a + b, 0) / Math.max(1, v.length);
    return { images: v.length, moy, mediane: q(0.5), p95: q(0.95), p99: q(0.99), pire: v[v.length - 1] || 0, sous16: v.filter(x => x <= 17.5).length / Math.max(1, v.length) }; }
}
