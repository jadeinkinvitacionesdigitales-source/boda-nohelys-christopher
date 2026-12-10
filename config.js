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
  rsvpLimite: '15 de enero de 2027',

  // Dirección /exec del Apps Script (hoja de Google). Ahí llegan las confirmaciones y canciones,
  // y de ahí las lee el panel. Vacío = todavía no se puede confirmar ni enviar canciones.
  scriptUrl: '',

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
    final: 'media/fotos/A7V06850.webp',
    // Álbum: fotos verticales, una debajo de otra y en grande (lo pidió el novio)
    album: [
      'media/fotos/A7V07156.webp',
      'media/fotos/A7V06754.webp',
      'media/fotos/A7V06859.webp',
      'media/fotos/A7V06756.webp',
      'media/fotos/A7V06818.webp',
    ],
  },
};
