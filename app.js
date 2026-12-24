/* Interacción. Los textos y las fotos se cambian en datos.js */
{
const $ = id => document.getElementById(id);
const R = REGALO, ROMANO = ['I','II','III','IV','V','VI','VII','VIII'];
const raiz = document.documentElement;
raiz.classList.add('js');

/* memoria del dispositivo: si no está disponible, la página funciona igual */
const guardado = {
  leer(k){ try { return JSON.parse(localStorage.getItem('cucha-' + k)); } catch { return null; } },
  poner(k, v){ try { localStorage.setItem('cucha-' + k, JSON.stringify(v)); } catch {} }
};
const el = (tag, props = {}, ...hijos) => { const e = Object.assign(document.createElement(tag), props); e.append(...hijos); return e; };

/* ---------- textos ---------- */
for (const n of document.querySelectorAll('[data-t]')) n.textContent = n.dataset.t.split('.').reduce((o, k) => o[k], R);
Object.assign($('pareja'), { src: R.dedicatoria.foto, alt: R.dedicatoria.alt });
$('dedica').append(...R.dedicatoria.parrafos.map(t => el('p', { textContent: t })));
$('cuerpo').append(...R.carta.parrafos.map(t => el('p', { textContent: t })));
$('versos').append(...R.cancion.versos.map(t => el('p', { textContent: t })));
const hoy = new Date();
$('dias').textContent = Math.round((Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) - Date.UTC(R.boda.anio, R.boda.mes - 1, R.boda.dia)) / 864e5);
$('pasos').append(...R.camino.pasos.map(p => {
  const li = el('li', { className: 'va' }, el('time', { textContent: p.fecha }), el('h3', { textContent: p.titulo }), el('p', { textContent: p.texto }));
  if (p.foto) li.append(el('img', { loading: 'lazy', src: p.foto, alt: p.titulo }));
  return li;
}));

/* ---------- movimiento ---------- */
const pref = matchMedia('(prefers-reduced-motion:reduce)');
let quieto = guardado.leer('quieto') ?? pref.matches;
const aplicarMovimiento = () => { raiz.classList.toggle('quieto', quieto); $('quieto').checked = quieto; };
aplicarMovimiento();
$('quieto').onchange = e => { quieto = e.target.checked; guardado.poner('quieto', quieto); aplicarMovimiento(); if (!quieto) polvo(); };

/* ---------- cajas ---------- */
const vestir = (caja, tipo, foto, foco) => {
  const capa = (clase, src) => el('img', { className: clase, src, alt: '', draggable: false });
  const l = el('span', { className: 'lienzo' }, capa('suelta', `escena/${tipo}-atras.webp`), el('span', { className: 'brillo' }));
  if (foto) { const f = el('img', { className: 'print', alt: '', loading: 'lazy' }); f.dataset.src = foto; f.style.objectPosition = foco; l.append(f); }
  l.append(capa('suelta', `escena/${tipo}-frente.webp`), capa('suelta tapa', `escena/${tipo}-tapa.webp`), capa('cerrada', `escena/${tipo}-cerrada.webp`));
  caja.prepend(l);
};
const mostrarFoto = caja => { const f = caja.querySelector('.print'); if (f && !f.src) f.src = f.dataset.src; };
vestir($('ultima'), $('ultima').dataset.caja);

const total = R.regalos.length;
const abiertos = new Set((guardado.leer('abiertos') || []).filter(i => i < total));
$('marcas').append(...R.regalos.map((_, i) => el('li', { textContent: ROMANO[i] })));

const dlg = $('recuerdo');
let origen = null, ocupado = false, recienCompleto = false;
const cajas = R.regalos.map((g, i) => {
  const b = el('button', { className: 'caja', type: 'button' }, el('span', { className: 'n', textContent: ROMANO[i] }));
  vestir(b, g.caja, g.foto, g.foco);
  b.onclick = () => abrir(i);
  return b;
});
$('cajas').append(...cajas);

const pintar = () => {
  cajas.forEach((b, i) => {
    const ya = abiertos.has(i);
    b.classList.toggle('abierta', ya);
    b.setAttribute('aria-label', ya ? `Ver otra vez el recuerdo ${i + 1}: ${R.regalos[i].texto}` : `Abrir el regalo ${i + 1} de ${total}`);
    $('marcas').children[i].classList.toggle('ya', ya);
    if (ya) mostrarFoto(b);
  });
  const n = abiertos.size, falta = total - n;
  $('cuenta').textContent = `${n} de ${total} recuerdos descubiertos`;
  $('faltan').textContent = falta === 1 ? 'Te falta uno.' : `Te faltan ${falta}.`;
  $('sorpresa').hidden = falta > 0;
  $('espera').hidden = falta === 0;
  $('preguntas').hidden = falta > 0 || !$('vale').hidden;
};

const ver = i => {
  const g = R.regalos[i];
  Object.assign($('r-foto'), { src: g.foto, alt: g.alt });
  $('r-numero').textContent = `Recuerdo ${ROMANO[i]} de ${ROMANO[total - 1]}`;
  $('r-texto').textContent = g.texto;
  origen = cajas[i];
  dlg.showModal(); dlg.scrollTop = 0;
};
const abrir = i => {
  if (ocupado) return;
  if (abiertos.has(i)) return ver(i);
  const b = cajas[i];
  new Image().src = R.regalos[i].foto;
  abiertos.add(i); guardado.poner('abiertos', [...abiertos]);
  recienCompleto = abiertos.size === total;
  b.classList.add('abriendo'); pintar();
  if (quieto) { b.classList.remove('abriendo'); return ver(i); }
  ocupado = true;
  setTimeout(() => { ver(i); ocupado = false; b.classList.remove('abriendo'); }, 1500);
};
document.querySelector('.cerrar').onclick = $('r-guardar').onclick = () => dlg.close();
dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
dlg.onclose = () => {
  if (recienCompleto) {
    recienCompleto = false; destello(120);
    $('sorpresa').focus({ preventScroll: true });
    $('sorpresa').scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' });
  } else origen?.focus({ preventScroll: true });
};

/* ---------- último regalo ---------- */
let q = 0;
const preguntar = foco => {
  const p = R.final.preguntas[q];
  $('numero').textContent = `Pregunta ${q + 1} de ${R.final.preguntas.length} para abrirlo`;
  $('pregunta').textContent = p.texto; $('aviso').textContent = '';
  $('opciones').replaceChildren(...p.opciones.map((t, i) => el('button', { type: 'button', textContent: t, onclick(e) {
    if (i !== p.correcta) { e.target.classList.add('no'); $('aviso').textContent = R.final.fallo; return; }
    if (++q < R.final.preguntas.length) return preguntar(true);
    $('preguntas').hidden = true; $('vale').hidden = false; $('envolver').hidden = false;
    $('ultima').classList.add('abierta', 'abriendo'); destello(170);
    $('ultima').scrollIntoView({ block: 'start', behavior: quieto ? 'auto' : 'smooth' });
    $('vale').focus({ preventScroll: true });
  } })));
  if (foco) $('pregunta').focus({ preventScroll: true });
};
$('envolver').onclick = () => {
  abiertos.clear(); guardado.poner('abiertos', []); q = 0;
  $('vale').hidden = true; $('envolver').hidden = true; $('ultima').classList.remove('abierta', 'abriendo');
  pintar(); preguntar(); $('regalos').scrollIntoView();
};
pintar(); preguntar();

/* ---------- video y opciones ---------- */
const v = $('pelicula'); v.poster = R.video.portada; v.src = R.video.archivo;
$('abrir-ajustes').onclick = () => { const ver = $('ajustes').hidden; $('ajustes').hidden = !ver; $('abrir-ajustes').setAttribute('aria-expanded', ver); };

/* ---------- aparición y hilo dorado ---------- */
for (const n of document.querySelectorAll('#dedicatoria .texto,#regalos>h2,#cancion>h2,#versos,.hoja,#camino>h2,blockquote,#video .texto')) n.classList.add('va');
const mirar = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); mirar.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.va').forEach(n => mirar.observe(n));
let pend = false;
const hilo = () => { pend = false; $('progreso').classList.toggle('pegado', $('progreso').getBoundingClientRect().top <= 0); const r = $('pasos').getBoundingClientRect(); $('pasos').style.setProperty('--p', Math.min(1, Math.max(0, (innerHeight * .62 - r.top) / r.height))); };
addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(hilo); } }, { passive: true }); hilo();

/* ---------- polvo dorado ---------- */
const cv = $('polvo'), c = cv.getContext('2d'); let W, H, corre = false; const extra = [];
const medir = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; }; medir(); addEventListener('resize', medir);
const motas = Array.from({ length: 26 }, () => ({ x: Math.random(), y: Math.random(), r: .5 + Math.random() * 1.3, v: .08 + Math.random() * .22, f: Math.random() * 6.3 }));
const destello = n => { if (quieto) return; for (let i = 0; i < n; i++) extra.push({ x: Math.random() * W, y: -Math.random() * H * .6, r: .8 + Math.random() * 1.9, v: 1 + Math.random() * 1.8, f: Math.random() * 6.3 }); };
const polvo = () => { if (!corre) { corre = true; requestAnimationFrame(cuadro); } };
const cuadro = t => {
  c.clearRect(0, 0, W, H);
  if (quieto) { corre = false; extra.length = 0; return; }
  const punto = (x, y, r, a) => { c.globalAlpha = a; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  c.fillStyle = '#E8C98B';
  for (const p of motas) { p.y += p.v / H; if (p.y > 1.02) p.y = -.02; punto(p.x * W + Math.sin(t / 3200 + p.f) * 18, p.y * H, p.r, .22 + .3 * Math.sin(t / 1100 + p.f) ** 2); }
  for (let i = extra.length; i--;) { const p = extra[i]; p.y += p.v; if (p.y > H) { extra.splice(i, 1); continue; } punto(p.x + Math.sin(t / 700 + p.f) * 16, p.y, p.r, .4 + .6 * Math.sin(t / 260 + p.f) ** 2); }
  requestAnimationFrame(cuadro);
};
polvo();
}
