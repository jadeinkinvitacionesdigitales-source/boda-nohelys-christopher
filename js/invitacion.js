// Invitación Nohelys & Christopher: sobre, cuenta regresiva, fotos, música, galería, RSVP por WhatsApp.
(function () {
  const C = window.BODA || {};
  const q = (s) => document.querySelector(s);
  const params = new URLSearchParams(location.search);

  // ---------- Aviso para papás: solo en el enlace con ?ninos=1 ----------
  // Se recuerda en el navegador para que siga apareciendo si vuelven a abrir la invitación sin el ?ninos=1
  let conNinos = params.get('ninos') === '1';
  try {
    if (conNinos) localStorage.setItem('boda-nc-ninos', '1');
    else conNinos = localStorage.getItem('boda-nc-ninos') === '1';
  } catch (e) { /* sin almacenamiento */ }
  if (conNinos) q('#aviso-ninos').hidden = false;

  // ---------- Música ----------
  const botonMusica = q('#musica');
  let audio = null;
  if (C.cancion) {
    audio = new Audio(C.cancion);
    audio.loop = true;
    audio.preload = 'none';
    let primera = true;
    botonMusica.hidden = false;
    const pintar = () => {
      const suena = !audio.paused;
      botonMusica.classList.toggle('sonando', suena);
      botonMusica.setAttribute('aria-label', suena ? 'Pausar música' : 'Reproducir música');
    };
    audio.addEventListener('play', pintar);
    audio.addEventListener('pause', pintar);
    audio.reproducir = () => {
      if (primera && C.cancionInicio > 0) {
        const saltar = () => { audio.currentTime = C.cancionInicio; };
        if (audio.readyState >= 1) saltar(); else audio.addEventListener('loadedmetadata', saltar, { once: true });
      }
      primera = false;
      audio.play().catch(() => {});
    };
    botonMusica.addEventListener('click', () => (audio.paused ? audio.reproducir() : audio.pause()));
  }

  // ---------- Sobre de apertura ----------
  const sobre = q('#sobre');
  const video = q('#sobre-video');
  video.muted = true; // Safari necesita la propiedad, no solo el atributo
  let abierto = false;
  const terminar = () => {
    if (sobre.classList.contains('sale')) return;
    sobre.classList.add('sale');
    document.body.classList.remove('sobre-cerrado');
    setTimeout(() => sobre.remove(), 1200);
    revisarAparecer();
  };
  if (location.hash) {
    // Enlace directo a una sección: sin sobre
    sobre.remove();
    document.body.classList.remove('sobre-cerrado');
  } else {
    sobre.addEventListener('click', () => {
      if (abierto) return;
      abierto = true;
      sobre.classList.add('abriendo');
      if (audio) audio.reproducir();
      video.play().catch(terminar);
      video.addEventListener('ended', terminar, { once: true });
      setTimeout(terminar, 11000); // por si el video se traba
    });
  }

  // ---------- Fotos ----------
  const fotos = C.fotos || {};
  // Cada foto puede ser 'media/x.webp' o 'media/x.webp | 40% 50%' (qué parte de la foto se ve al recortar)
  const ponerFoto = (el, valor) => {
    const [src, pos] = String(valor || '').split('|').map((t) => t.trim());
    if (!src) { el.classList.add('vacia'); return; }
    el.style.backgroundImage = `url("${encodeURI(src)}")`;
    if (pos) el.style.backgroundPosition = pos;
  };
  document.querySelectorAll('[data-foto]').forEach((el) => ponerFoto(el, fotos[el.dataset.foto]));

  // Álbum: carrusel con puntos
  const carrusel = q('#carrusel');
  const puntos = q('#carrusel-puntos');
  const album = (fotos.album && fotos.album.length ? fotos.album : ['', '', '']);
  album.forEach((src, i) => {
    const el = document.createElement('div');
    el.className = 'foto';
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'Foto ' + (i + 1) + ' de los novios');
    if (src) {
      const [ruta] = src.split('|').map((texto) => texto.trim());
      const imagen = document.createElement('img');
      imagen.src = ruta;
      imagen.alt = el.getAttribute('aria-label');
      imagen.loading = 'lazy';
      imagen.decoding = 'async';
      el.removeAttribute('role');
      el.removeAttribute('aria-label');
      el.append(imagen);
    } else {
      ponerFoto(el, src);
    }
    carrusel.append(el);
    puntos.append(document.createElement('span'));
  });
  const marcarPunto = () => {
    const ancho = carrusel.firstElementChild ? carrusel.firstElementChild.offsetWidth + 14 : 1;
    const i = Math.round(carrusel.scrollLeft / ancho);
    [...puntos.children].forEach((p, j) => p.classList.toggle('activo', j === i));
  };
  carrusel.addEventListener('scroll', marcarPunto, { passive: true });
  marcarPunto();

  // ---------- Enlaces ----------
  q('#ver-ubicacion').href = C.mapa || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(C.lugar || ''));
  if (C.drive && /^https:\/\//.test(C.drive)) {
    const d = q('#btn-drive');
    d.href = C.drive;
    d.hidden = false;
  }
  // ---------- Cortes difuminados entre secciones (3 capas de ola) ----------
  const OLAS = [
    'M0 30 C 80 6 170 54 260 26 S 370 10 400 24 V60 H0Z',
    'M0 38 C 100 12 190 60 290 32 S 380 22 400 30 V60 H0Z',
    'M0 46 C 110 26 200 64 300 40 S 380 34 400 40 V60 H0Z',
  ];
  document.querySelectorAll('[data-ola]').forEach((sec) => {
    sec.dataset.ola.split(/\s+/).forEach((par) => {
      const [lado, color] = par.split(':');
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 400 60');
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('class', `ola ola-${lado} ola-${color}`);
      OLAS.forEach((d, i) => {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', d);
        path.setAttribute('opacity', ['.3', '.55', '1'][i]);
        svg.append(path);
      });
      sec.append(svg);
    });
  });

  document.querySelectorAll('[data-dato]').forEach((el) => { if (C[el.dataset.dato]) el.textContent = C[el.dataset.dato]; });

  // Agendar en Google Calendar
  const inicio = new Date(C.fecha);
  const fin = new Date(C.fin || inicio.getTime() + 6 * 3600e3);
  const utc = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  if (!isNaN(inicio)) {
    q('#agendar').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + encodeURIComponent('Boda de Nohelys & Christopher') +
      '&dates=' + utc(inicio) + '/' + utc(fin) +
      '&location=' + encodeURIComponent(C.lugar || '') +
      '&details=' + encodeURIComponent(location.href.split(/[?#]/)[0]);
  }

  // ---------- Cuenta regresiva ----------
  const caja = q('#cuenta');
  const campos = ['#cr-dias', '#cr-horas', '#cr-min', '#cr-seg'].map(q);
  let reloj = null;
  const actualizar = () => {
    const falta = inicio.getTime() - Date.now();
    if (isNaN(falta)) return;
    if (falta <= 0) {
      caja.innerHTML = '<p class="cr-final">¡Hoy es el gran día!</p>';
      clearInterval(reloj);
      return;
    }
    const s = Math.floor(falta / 1000);
    const v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
    campos.forEach((c, i) => { c.textContent = i === 0 ? v[i] : String(v[i]).padStart(2, '0'); });
  };
  reloj = setInterval(actualizar, 1000);
  actualizar();

  // ---------- Ventanas ----------
  document.querySelectorAll('[data-abrir]').forEach((b) => b.addEventListener('click', () => {
    const m = document.getElementById(b.dataset.abrir);
    if (m && m.showModal) m.showModal();
  }));
  document.querySelectorAll('.modal').forEach((m) => {
    m.addEventListener('click', (e) => { if (e.target === m) m.close(); }); // tocar fuera cierra
    m.querySelectorAll('[data-cerrar]').forEach((b) => b.addEventListener('click', () => m.close()));
  });

  // ---------- Pase personal: ?n=Nombre&p=2 (lo crea el panel) ----------
  const invitado = (params.get('n') || '').trim().slice(0, 120);
  const puestos = Math.min(20, parseInt(params.get('p'), 10) || 0);
  if (invitado || puestos) {
    q('#pase').hidden = false;
    q('#pase-nombre').textContent = invitado || 'Nuestro invitado';
    if (puestos) {
      q('#pase-num').textContent = puestos;
      q('#pase-lbl').textContent = puestos === 1 ? 'puesto' : 'puestos';
      q('#pase-texto').textContent = puestos === 1
        ? 'Hemos reservado un lugar para ti'
        : `Hemos reservado ${puestos} lugares en tu honor`;
    } else {
      q('#pase-puestos').hidden = true;
    }
  }

  // ---------- Envío a la hoja de Google (la lee el panel) ----------
  const SCRIPT = String(C.scriptUrl || '').trim();
  async function enviar(datos) {
    if (!SCRIPT) throw new Error('sin-conexion');
    const r = await fetch(SCRIPT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(datos) });
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || 'error');
    return j;
  }
  const mensajeError = (err) => (err.message === 'sin-conexion'
    ? 'Todavía no está activo. Inténtalo más tarde.'
    : 'No se pudo enviar. Revisa tu conexión e inténtalo de nuevo.');

  // ---------- Confirmación de asistencia ----------
  const form = q('#form-rsvp');
  const personas = q('#r-personas');
  const maximo = puestos || 10;
  for (let i = 1; i <= maximo; i++) personas.add(new Option(i + (i === 1 ? ' persona' : ' personas'), i));
  personas.value = String(puestos || 1);
  if (invitado) form.elements.nombre.value = invitado;
  const campoPersonas = q('#campo-personas');
  form.addEventListener('change', () => { campoPersonas.hidden = form.elements.asiste.value === 'no'; });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const error = q('#r-error');
    const aviso = q('#r-aviso');
    const nombre = form.elements.nombre.value.trim();
    const asiste = form.elements.asiste.value;
    error.textContent = '';
    aviso.hidden = true;
    if (!nombre) { error.textContent = 'Escribe tu nombre.'; form.elements.nombre.focus(); return; }
    if (!asiste) { error.textContent = 'Elige si asistirás o no.'; return; }
    const boton = form.querySelector('button[type=submit]');
    boton.disabled = true;
    boton.textContent = 'Enviando…';
    try {
      await enviar({
        action: 'rsvp', nombre, asiste,
        personas: asiste === 'si' ? Number(personas.value) : 0,
        puestos: puestos || '', invitado,
        mensaje: form.elements.mensaje.value.trim(),
      });
      aviso.textContent = asiste === 'si'
        ? `¡Gracias, ${nombre}! Tu asistencia quedó confirmada. ¡Te esperamos! 💌`
        : `Gracias por avisarnos, ${nombre}. ¡Te extrañaremos!`;
      aviso.hidden = false;
      boton.textContent = 'Enviado ✓';
      setTimeout(() => { q('#modal-rsvp').close(); boton.disabled = false; boton.textContent = 'Enviar confirmación'; aviso.hidden = true; }, 3200);
    } catch (err) {
      error.textContent = mensajeError(err);
      boton.disabled = false;
      boton.textContent = 'Enviar confirmación';
    }
  });

  // ---------- ¿Bailamos?: sugerir canción ----------
  const formCancion = q('#form-cancion');
  formCancion.addEventListener('submit', async (e) => {
    e.preventDefault();
    const campo = q('#c-cancion');
    const aviso = q('#c-aviso');
    const cancion = campo.value.trim();
    if (!cancion) { aviso.textContent = 'Escribe la canción que quieres bailar 🎶'; aviso.hidden = false; campo.focus(); return; }
    const boton = formCancion.querySelector('button[type=submit]');
    boton.disabled = true;
    aviso.textContent = 'Enviando…';
    aviso.hidden = false;
    try {
      await enviar({ action: 'cancion', cancion, nombre: invitado || form.elements.nombre.value.trim() });
      aviso.textContent = `¡Gracias! «${cancion}» ya está en la lista 🎶`;
      campo.value = '';
    } catch (err) {
      aviso.textContent = mensajeError(err);
    }
    boton.disabled = false;
  });

  // ---------- Aparecer al bajar ----------
  let observador = null;
  function revisarAparecer() {
    if (observador) return;
    const elementos = document.querySelectorAll('.aparece');
    if (!('IntersectionObserver' in window)) { elementos.forEach((el) => el.classList.add('visible')); return; }
    observador = new IntersectionObserver((entradas) => entradas.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('visible');
      observador.unobserve(en.target);
    }), { rootMargin: '0px 0px -6% 0px' });
    elementos.forEach((el) => observador.observe(el));
  }
  if (!document.getElementById('sobre')) revisarAparecer();
})();
