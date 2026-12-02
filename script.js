(function () {
  /* ===== Personaliza aquí ===== */
  var CONFIG = { para: 'Ingrid', de: 'Jimena', anio: 2026 };
  var MES = 11; /* diciembre */
var MENSAJES = {
    1:  { tipo: 'Mensaje',  titulo: 'Empezamos', texto: 'Hoy empieza diciembre y quise empezarlo contigo, aunque nos separen los kilómetros. Durante 24 días vas a encontrar una sorpresa en cada puerta. Esta es la primera: gracias por seguir aquí después de tantos años.' },
    2:  { tipo: 'Cupón',    titulo: 'Videollamada sin hora', texto: 'Vale por una videollamada larga, sin mirar el reloj y sin prisa por colgar. Tú eliges el día.' },
    3:  { tipo: 'Recuerdo', titulo: 'Cinco años', texto: 'Hace cinco años nos conocimos sin saber todo lo que venía. Si pudiera volver a ese día, te hablaría igual de nerviosa.' },
    4:  { tipo: 'Reto',     titulo: 'Foto de hoy', texto: 'Mándame una foto de lo que estás viendo ahora mismo. Quiero asomarme un momento a tu día, aunque sea por la pantalla.' },
    5:  { tipo: 'Mensaje',  titulo: 'Lo que más me gusta', texto: 'Me gusta cómo te ríes cuando algo te parece gracioso de verdad. Es mi sonido favorito, incluso cuando me llega con un poco de lag.' },
    6:  { tipo: 'Cupón',    titulo: 'Película a la par', texto: 'Vale por una noche de película en videollamada. Tú eliges cuál, y las dos le damos play al mismo tiempo.' },
    7:  { tipo: 'Mensaje',  titulo: 'Las cosas pequeñas', texto: 'No necesito grandes planes. Me alcanza con que me cuentes cómo te fue y con escucharte contarlo.' },
    8:  { tipo: 'Reto',     titulo: 'Una canción', texto: 'Elige una canción que te recuerde a nosotras y mándamela. La voy a escuchar todo el día.' },
    9:  { tipo: 'Cupón',    titulo: 'Un audio largo', texto: 'Vale por un audio mío de varios minutos, contándote lo que quieras. Para escuchar cuando me extrañes.' },
    10: { tipo: 'Recuerdo', titulo: 'Lo que aprendí de ti', texto: 'Contigo aprendí que la paciencia también es una forma de cariño. Cinco años a distancia me lo enseñaron, y fue gracias a ti.' },
    11: { tipo: 'Mensaje',  titulo: 'Tu abrazo pendiente', texto: 'Tengo un abrazo guardado para ti desde hace mucho. Cuando nos veamos, va a ser largo.' },
    12: { tipo: 'Cupón',    titulo: 'Pregunta sin filtro', texto: 'Vale por una pregunta que me hagas sobre lo que quieras, y la respondo con toda la sinceridad. Me la mandas cuando se te ocurra.' },
    13: { tipo: 'Mensaje',  titulo: 'Ya pasó la mitad', texto: 'Ya pasamos la mitad del calendario. Y lo mejor de este diciembre sigue siendo que lo estoy pasando contigo, cerca o lejos.' },
    14: { tipo: 'Reto',     titulo: 'Tres cosas', texto: 'Escríbeme tres cosas que te hicieron sonreír esta semana. Yo te escribo las mías.' },
    15: { tipo: 'Cupón',    titulo: 'Elige el plan', texto: 'Hoy mandas tú. Elige qué hacemos en nuestra próxima videollamada, y yo me apunto sin quejarme.' },
    16: { tipo: 'Recuerdo', titulo: 'Un día cualquiera', texto: 'Los días normales contigo son mis favoritos. Nada especial, solo tú y yo hablando de todo y de nada.' },
    17: { tipo: 'Mensaje',  titulo: 'Gracias', texto: 'Gracias por escucharme cuando estaba cansada y por celebrar conmigo cuando algo salió bien. Desde lejos, siempre estás.' },
    18: { tipo: 'Cupón',    titulo: 'Playlist para ti', texto: 'Vale por una playlist armada solo para ti, con canciones que me hacen pensarte.' },
    19: { tipo: 'Reto',     titulo: 'Carta al futuro', texto: 'Escribe en tu celular una frase para nosotras dentro de un año. Guárdala, que la vamos a leer juntas.' },
    20: { tipo: 'Mensaje',  titulo: 'Mi deseo', texto: 'Mi deseo para este diciembre es simple: que no te falte nada de lo que te hace feliz. Y que el próximo diciembre tenga menos distancia.' },
    21: { tipo: 'Cupón',    titulo: 'Una carta', texto: 'Vale por una carta escrita a mano por mí. Llegará cuando menos lo esperes.' },
    22: { tipo: 'Recuerdo', titulo: 'Lo que viene', texto: 'Tengo muchas ganas de lo que viene el año que entra. Y lo quiero vivir contigo, cada vez más cerca.' },
    23: { tipo: 'Mensaje',  titulo: 'Casi Navidad', texto: 'Mañana es Nochebuena y hoy quería recordarte que estas semanas han sido mi regalo preferido.' },
    24: { tipo: 'El gran día', titulo: 'Feliz Navidad', texto: 'Llegaste a la última puerta. Gracias por abrirlas todas conmigo. Este año quise decirte en pequeño lo que siento en grande: te quiero, me haces mejor y, cinco años después, te sigo eligiendo. Aunque estemos lejos, cada puerta fue una forma de decirte que aquí estoy. Feliz Navidad, mi amor.' }
  };

  /* [día, columna, ancho, fila, alto, estilo] sobre una malla de 4 columnas y 9 filas */
  var SLOTS = [
    [7, 1, 2, 1, 1, 'red'],   [15, 3, 1, 1, 1, 'cream'],  [1, 4, 1, 1, 2, 'stripe'],
    [4, 1, 1, 2, 1, 'maroon'],[20, 2, 1, 2, 1, 'plaid'],  [11, 3, 1, 2, 1, 'red'],
    [13, 1, 1, 3, 2, 'cream'],[24, 2, 2, 3, 2, 'gold'],   [2, 4, 1, 3, 1, 'maroon'],
    [18, 4, 1, 4, 1, 'red'],  [9, 1, 1, 5, 2, 'stripe'],  [22, 2, 2, 5, 1, 'cream'],
    [6, 4, 1, 5, 2, 'maroon'],[17, 2, 1, 6, 1, 'red'],    [3, 3, 1, 6, 1, 'plaid'],
    [10, 1, 1, 7, 1, 'maroon'],[23, 2, 1, 7, 1, 'stripe'],[14, 3, 2, 7, 1, 'cream'],
    [5, 1, 1, 8, 2, 'red'],   [19, 2, 1, 8, 1, 'cream'],  [8, 3, 1, 8, 1, 'maroon'],
    [21, 4, 1, 8, 2, 'stripe'],[12, 2, 1, 9, 1, 'maroon'],[16, 3, 1, 9, 1, 'cream']
  ];
  /* ============================== */

  var LOCK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 0 1 4 0v2h-4V7Z"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  var STAR = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 2c.6 5.2 3.8 8.4 10 10-6.2 1.6-9.4 4.8-10 10-.6-5.2-3.8-8.4-10-10 6.2-1.6 9.4-4.8 10-10Z"/></svg>';
  var BOW = '<svg class="lazo" viewBox="0 0 120 80" aria-hidden="true"><g fill="#fff8eb" stroke="#c98f1f" stroke-width="2" stroke-linejoin="round"><path d="M60 44C30 10 6 14 14 36c6 16 32 14 46 8Z"/><path d="M60 44c30-34 54-30 46-8-6 16-32 14-46 8Z"/><path d="M54 50 36 76l14-4 8-18Z"/><path d="M66 50l18 26-14-4-8-18Z"/><circle cx="60" cy="44" r="9"/></g></svg>';

  var $ = function (s) { return document.querySelector(s); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fmt = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long' });
  var pad = function (n) { return n < 10 ? '0' + n : '' + n; };

  /* Nombres */
  CONFIG.firma = 'Con cariño, ' + CONFIG.de;
  $('#introTitulo').textContent = CONFIG.de + ' te espera dentro';
  $('#placa').textContent = CONFIG.para;
  $('#titulo').textContent = CONFIG.para;
  $('#firma').textContent = CONFIG.firma;

  /* Puertas abiertas, guardadas solo en este navegador */
  var KEY = 'las24puertas-' + CONFIG.anio;
  var abiertas = new Set();
  try { abiertas = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) {}
  function guardar() { try { localStorage.setItem(KEY, JSON.stringify(Array.from(abiertas))); } catch (e) {} }

  function vistaPrevia() { return location.hash === '#vista-previa'; }
  function fechaPuerta(d) { return new Date(CONFIG.anio, MES, d, 0, 0, 0); }
  function desbloqueada(d) { return vistaPrevia() || Date.now() >= fechaPuerta(d).getTime(); }
  function esHoy(d) {
    var n = new Date();
    return !vistaPrevia() && n.getFullYear() === CONFIG.anio && n.getMonth() === MES && n.getDate() === d;
  }
  function textoFecha(d) { return fmt.format(fechaPuerta(d)).replace(',', ''); }

  /* Mosaico */
  var malla = $('#malla');
  SLOTS.forEach(function (s) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'puerta v-' + s[5];
    b.dataset.dia = s[0];
    b.style.gridColumn = s[1] + ' / span ' + s[2];
    b.style.gridRow = s[3] + ' / span ' + s[4];
    b.innerHTML = '<span class="num">' + s[0] + '</span><span class="ins"></span>' +
      (s[5] === 'gold' ? '<span class="rotulo">El gran día</span>' + BOW : '');
    malla.appendChild(b);
  });
  var tiles = Array.prototype.slice.call(malla.children);

  function actualizar() {
    tiles.forEach(function (b) {
      var d = +b.dataset.dia, u = desbloqueada(d), o = abiertas.has(d);
      b.classList.toggle('bloqueada', !u);
      b.classList.toggle('hoy', esHoy(d));
      b.classList.toggle('nueva', u && !o);
      b.classList.toggle('abierta', u && o);
      b.querySelector('.ins').innerHTML = !u ? LOCK : (o ? CHECK : STAR);
      b.setAttribute('aria-label', 'Puerta ' + d + (!u ? ', bloqueada hasta el ' + textoFecha(d) : (o ? ', ya abierta' : ', lista para abrir')));
    });
    var n = tiles.filter(function (b) { return abiertas.has(+b.dataset.dia) && desbloqueada(+b.dataset.dia); }).length;
    $('#progTxt').textContent = n + ' de 24 abiertas';
    $('#barra').style.width = (n / 24 * 100) + '%';
    $('#vista').hidden = !vistaPrevia();
  }

  /* Cuenta atrás hasta la próxima puerta */
  var ultimaProx = -1;
  function tic() {
    var prox = 0, d;
    for (d = 1; d <= 24; d++) { if (!desbloqueada(d)) { prox = d; break; } }
    if (prox !== ultimaProx) { ultimaProx = prox; actualizar(); }
    if (!prox) {
      $('#relojEtq').textContent = 'Feliz Navidad';
      $('#reloj').textContent = 'Todas las puertas están abiertas';
      return;
    }
    var diff = Math.max(0, fechaPuerta(prox).getTime() - Date.now());
    var dias = Math.floor(diff / 864e5), h = Math.floor(diff % 864e5 / 36e5),
        m = Math.floor(diff % 36e5 / 6e4), s = Math.floor(diff % 6e4 / 1e3);
    $('#relojEtq').textContent = 'La puerta ' + prox + ' se abre en';
    $('#reloj').innerHTML = (dias > 0 ? '<b>' + dias + '</b><i>d</i>' : '') +
      '<b>' + pad(h) + '</b><i>h</i><b>' + pad(m) + '</b><i>min</i><b>' + pad(s) + '</b><i>s</i>';
  }

  /* Avisos */
  var avisoT;
  function aviso(t) {
    var a = $('#aviso'); a.textContent = t; a.classList.add('ver');
    clearTimeout(avisoT); avisoT = setTimeout(function () { a.classList.remove('ver'); }, 2600);
  }

  /* Confeti del día 24 */
  var confId = 0;
  function confeti() {
    if (reduce) return;
    var c = $('#confeti'), x = c.getContext('2d'), id = ++confId;
    c.width = innerWidth; c.height = innerHeight;
    var cols = ['#e9b94a', '#d93a2d', '#f8efe2', '#9fdcbc'];
    var ps = [], i;
    for (i = 0; i < 110; i++) ps.push({
      x: Math.random() * c.width, y: -20 - Math.random() * c.height * .5,
      vx: (Math.random() - .5) * 2, vy: 2 + Math.random() * 3,
      r: 4 + Math.random() * 5, a: Math.random() * 6, va: (Math.random() - .5) * .2,
      c: cols[(Math.random() * 4) | 0]
    });
    var t0 = performance.now();
    (function f(t) {
      if (id !== confId) { x.clearRect(0, 0, c.width, c.height); return; }
      x.clearRect(0, 0, c.width, c.height);
      ps.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.a += p.va;
        x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c;
        x.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); x.restore();
      });
      if (t - t0 < 4500) requestAnimationFrame(f); else x.clearRect(0, 0, c.width, c.height);
    })(t0);
  }

  /* Mensaje de cada puerta */
  var velo = $('#velo'), hoja = $('#hoja'), ultimoFoco = null;
  function abrir(d, b) {
    var m = MENSAJES[d];
    ultimoFoco = b;
    $('#hDia').textContent = d;
    $('#hTipo').textContent = m.tipo;
    $('#hTitulo').textContent = m.titulo;
    $('#hTexto').textContent = m.texto;
    $('#hFirma').textContent = CONFIG.firma;
    hoja.className = 'hoja' + (m.tipo === 'Cupón' ? ' cupon' : '') + (d === 24 ? ' oro' : '');
    abiertas.add(d); guardar(); actualizar();
    velo.hidden = false;
    $('#cerrar').focus();
    if (d === 24) confeti();
  }
  function cerrar() {
    confId++;
    velo.hidden = true;
    if (ultimoFoco) ultimoFoco.focus();
  }
  $('#cerrar').addEventListener('click', cerrar);
  velo.addEventListener('click', function (e) { if (e.target === velo) cerrar(); });
  document.addEventListener('keydown', function (e) {
    if (velo.hidden) return;
    if (e.key === 'Escape') cerrar();
    if (e.key === 'Tab') { e.preventDefault(); $('#cerrar').focus(); }
  });

  malla.addEventListener('click', function (e) {
    var b = e.target.closest('.puerta');
    if (!b) return;
    var d = +b.dataset.dia;
    if (desbloqueada(d)) { abrir(d, b); return; }
    b.classList.remove('sacude'); void b.offsetWidth; b.classList.add('sacude');
    aviso('La puerta ' + d + ' se abre el ' + textoFecha(d) + '.');
  });

  window.addEventListener('hashchange', function () { ultimaProx = -1; tic(); });

  /* Puerta de entrada */
  var intro = $('#intro'), portal = $('#portal');
  function terminar() {
    intro.hidden = true;
    $('#titulo').focus({ preventScroll: true });
  }
  portal.addEventListener('click', function () {
    portal.disabled = true;
    if (reduce) { terminar(); return; }
    portal.classList.add('golpea');
    setTimeout(function () { portal.classList.add('abierto'); }, 600);
    setTimeout(function () { intro.classList.add('fuera'); }, 1700);
    setTimeout(terminar, 2500);
  });

  actualizar();
  tic();
  setInterval(tic, 1000);
})();
/* ===== Copos de nieve ===== */

(function () {
  var c = document.getElementById('nieve');
  if (!c) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var x = c.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var w, h, copos = [], N;

  function medir() {
    w = innerWidth; h = innerHeight;
    c.width = w * dpr; c.height = h * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    N = w < 600 ? 35 : 65; /* cantidad de copos */
  }
  function nuevo(arriba) {
    return {
      x: Math.random() * w,
      y: arriba ? -12 : Math.random() * h,
      r: 3 + Math.random() * 7,          /* tamaño del copo */
      v: .4 + Math.random() * 1.0,       /* velocidad de caída */
      f: Math.random() * 6.28,
      d: .3 + Math.random() * .7,        /* vaivén lateral */
      a: Math.random() * 6.28,           /* giro actual */
      va: (Math.random() - .5) * .02,    /* velocidad de giro */
      o: .45 + Math.random() * .5        /* transparencia */
    };
  }

  /* Dibuja un copo de seis puntas con ramitas */
  function copo(p) {
    x.save();
    x.translate(p.x, p.y);
    x.rotate(p.a);
    x.strokeStyle = 'rgba(255,255,255,' + p.o + ')';
    x.lineWidth = Math.max(.9, p.r * .22);
    x.lineCap = 'round';
    x.beginPath();
    for (var k = 0; k < 6; k++) {
      x.rotate(Math.PI / 3);
      x.moveTo(0, 0);
      x.lineTo(0, p.r);
      x.moveTo(0, p.r * .55);
      x.lineTo(p.r * .3, p.r * .85);
      x.moveTo(0, p.r * .55);
      x.lineTo(-p.r * .3, p.r * .85);
    }
    x.stroke();
    x.restore();
  }

  medir();
  for (var i = 0; i < 65; i++) copos.push(nuevo(false));
  addEventListener('resize', medir);

  function pasa() {
    x.clearRect(0, 0, w, h);
    for (var i = 0; i < N && i < copos.length; i++) {
      var p = copos[i];
      p.y += p.v; p.f += .01; p.x += Math.sin(p.f) * p.d; p.a += p.va;
      if (p.y > h + 14) copos[i] = p = nuevo(true);
      if (p.x > w + 14) p.x = -14;
      if (p.x < -14) p.x = w + 14;
      copo(p);
    }
    requestAnimationFrame(pasa);
  }
  pasa();
})();
