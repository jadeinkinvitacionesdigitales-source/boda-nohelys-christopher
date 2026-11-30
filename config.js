// ============================================================
// DATOS QUE CAMBIAN — edita aquí (los textos están en index.html)
// Lo usan la invitación (index.html) y el panel (panel.html).
// ============================================================
window.BODA = {
  nombre: 'Nohelys & Christopher',
  // Fecha y hora de la boda (hora de Panamá, -05:00). OJO: la hora 6:00 p. m. es provisional, falta confirmarla.
  fecha: '2027-03-06T18:00:00-05:00',
  fin: '2027-03-07T01:00:00-05:00',
  fechaTexto: 'Sábado 6 de marzo de 2027',
  hora: '6:00 p. m.',
  lugar: 'JW Marriott Panamá, Salón Vista Pacific, piso 66',
  mapa: 'https://www.google.com/maps/search/?api=1&query=JW+Marriott+Panama',
  rsvpLimite: '15 de enero de 2027',

  // Dirección /exec del Apps Script (hoja de Google). Ahí llegan las confirmaciones y canciones,
  // y de ahí las lee el panel. Vacío = todavía no se puede confirmar ni enviar canciones.
  scriptUrl: '',

  // Carpeta de Google Drive para que los invitados suban sus fotos
  // (compartida como "Cualquier persona con el enlace — Editor"). Vacío = el botón no se muestra.
  drive: '',

  // Canción: pon el archivo en media/ (ej. 'media/nobody-gets-me.mp3'). Vacío = sin música.
  cancion: 'media/cancion.mp3', // Nobody Gets Me (SZA cover) · Queen Charlotte, ya recortada desde el minuto 0:40
  cancionInicio: 0, // el archivo ya empieza en el 0:40

  // Fotos de los novios (solo de los dos juntos). Vacías = recuadro "Foto de los novios".
  // Después de "|" va qué parte de la foto se ve cuando se recorta (horizontal vertical).
  fotos: {
    portada: 'media/fotos/portada.webp',
    dressCode: 'media/fotos/dress.webp | 74% 40%',
    obsequios: 'media/fotos/obsequios.webp | 66% 50%',
    final: 'media/fotos/final.webp',
    album: [
      'media/fotos/album-1.webp | 42% 50%',
      'media/fotos/album-2.webp | 62% 50%',
      'media/fotos/album-3.webp',
      'media/fotos/album-4.webp | 26% 50%',
      'media/fotos/album-5.webp | 55% 50%',
      'media/fotos/album-6.webp | 55% 50%',
      'media/fotos/album-7.webp | 48% 50%',
      'media/fotos/album-8.webp | 60% 50%',
      'media/fotos/album-9.webp | 50% 50%',
      'media/fotos/album-10.webp | 52% 50%',
    ],
  },
};
