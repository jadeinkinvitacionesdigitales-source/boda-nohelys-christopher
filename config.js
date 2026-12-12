// ============================================================
// DATOS QUE CAMBIAN — edita aquí (los textos están en index.html)
// Lo usan la invitación (index.html) y el panel (panel.html).
// ============================================================
window.BODA = {
  nombre: 'Nohelys & Christopher',
  // Fecha y hora de la ceremonia (hora de Panamá, -05:00). Confirmada por la novia: 7:00 p. m. en la iglesia.
  fecha: '2027-03-06T19:00:00-05:00',
  fin: '2027-03-07T01:00:00-05:00',
  fechaTexto: 'Sábado 6 de marzo de 2027',
  hora: '7:00 p. m.',
  // Ceremonia religiosa
  ceremonia: 'Parroquia San Mateo · Templo de la Divina Misericordia',
  mapaCeremonia: 'https://www.google.com/maps/search/?api=1&query=Parroquia+San+Mateo+Templo+de+la+Divina+Misericordia+Panama',
  // Recepción
  lugar: 'JW Marriott Panamá, Salón Vista Pacific, piso 66',
  mapa: 'https://www.google.com/maps/search/?api=1&query=JW+Marriott+Panama',
  rsvpLimite: '6 de febrero de 2027',

  // Dirección /exec del Apps Script (hoja de Google). Ahí llegan las confirmaciones y canciones,
  // y de ahí las lee el panel. Vacío = todavía no se puede confirmar ni enviar canciones.
  scriptUrl: 'https://script.google.com/macros/s/AKfycbyMIds6olMhoXrUKJyEJODhmG_qM7BHTgoT_PxmsQeIRM6osH-rD0MIPTywpBGqvM9U1A/exec',

  // Carpeta de Google Drive para que los invitados suban sus fotos
  // (compartida como "Cualquier persona con el enlace — Editor"). Vacío = el botón no se muestra.
  drive: 'https://drive.google.com/drive/folders/160iRaxCryhGuXSO_RYPb7LQXwaXSG_kZ?usp=sharing',

  // Canción: pon el archivo en media/ (ej. 'media/nobody-gets-me.mp3'). Vacío = sin música.
  cancion: 'media/cancion.mp3', // Nobody Gets Me (SZA cover) · Queen Charlotte, ya recortada desde el minuto 0:40
  cancionInicio: 0, // el archivo ya empieza en el 0:40

  // Fotos de los novios (solo de los dos juntos). Vacías = recuadro "Foto de los novios".
  // Después de "|" va qué parte de la foto se ve cuando se recorta (horizontal vertical).
  fotos: {
    portada: 'media/fotos/portada-principal.webp',
    dressCode: 'media/fotos/A7V06586.webp',
    obsequios: 'media/fotos/A7V06615.webp',
    // Álbum: carrusel con las 18 fotos a pantalla grande (orden del video de referencia)
    album: [
      'media/fotos/carrusel-01.webp',
      'media/fotos/carrusel-02.webp',
      'media/fotos/carrusel-03.webp',
      'media/fotos/carrusel-04.webp',
      'media/fotos/carrusel-05.webp',
      'media/fotos/carrusel-06.webp',
      'media/fotos/carrusel-07.webp',
      'media/fotos/carrusel-08.webp',
      'media/fotos/carrusel-09.webp',
      'media/fotos/carrusel-10.webp',
      'media/fotos/carrusel-11.webp',
      'media/fotos/carrusel-12.webp',
      'media/fotos/carrusel-13.webp',
      'media/fotos/carrusel-14.webp',
      'media/fotos/carrusel-15.webp',
      'media/fotos/carrusel-16.webp',
      'media/fotos/carrusel-17.webp',
      'media/fotos/carrusel-18.webp',
    ],
  },
};
