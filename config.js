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
  drive: 'https://drive.google.com/drive/folders/160iRaxCryhGuXSO_RYPb7LQXwaXSG_kZ?usp=sharing',

  // Canción: pon el archivo en media/ (ej. 'media/nobody-gets-me.mp3'). Vacío = sin música.
  cancion: 'media/cancion.mp3', // Nobody Gets Me (SZA cover) · Queen Charlotte, ya recortada desde el minuto 0:40
  cancionInicio: 0, // el archivo ya empieza en el 0:40

  // Fotos de los novios (solo de los dos juntos). Vacías = recuadro "Foto de los novios".
  // Después de "|" va qué parte de la foto se ve cuando se recorta (horizontal vertical).
  fotos: {
    portada: 'media/fotos/A7V06513.webp',
    dressCode: 'media/fotos/A7V06586.webp',
    obsequios: 'media/fotos/A7V06615.webp',
    final: 'media/fotos/A7V06850.webp',
    album: [
      'media/fotos/A7V06513.webp',
      'media/fotos/A7V07156.webp',
      'media/fotos/A7V06586.webp',
      'media/fotos/A7V06615.webp',
      'media/fotos/A7V06766.webp',
      'media/fotos/A7V06850.webp',
      'media/fotos/A7V06714.webp',
      'media/fotos/A7V07135.webp',
      'media/fotos/A7V06960.webp',
      'media/fotos/A7V06859.webp',
    ],
  },
};
