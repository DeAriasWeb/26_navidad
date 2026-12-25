/* ==========================================================================
   CONFIGURACIÓN CENTRALIZADA · NAVIDAD
   --------------------------------------------------------------------------
   Aquí cambias TODO: tu nombre, textos, fecha, deseos, fotos, colores y música.
   - Tu nombre va en  names.from  y en  texts.thanksSign / texts.quoteSign.
   - Fotos: portada, bola, chimenea y árbol son dibujos; las fotos se usan en el sobre,
     la postal (frase), la cuenta regresiva y el final (sección photos).
     Foto propia: { src: 'assets/images/mi-foto.jpg' }  ·  Unsplash: { id: '...' }
   ========================================================================== */

window.EVENTS = {

  'navidad-2026': {
    type: 'navidad',
    lang: 'es',
    fullscreen: true,

    names: {
      first: 'Feliz Navidad',
      second: '',
      from: 'Tu nombre',
      initials: '★',
      together: 'Feliz Navidad 2026'
    },

    date: {
      iso: '2026-12-25T00:00:00-05:00',
      display: '25 · 12 · 2026',
      long: 'Viernes, 25 de diciembre de 2026',
      time: '12:00 a. m.'
    },

    texts: {
      envelopeKicker: 'Tengo algo para ti',
      envelopeHint: 'Toca para abrir',
      heroKicker: 'Con todo mi cariño',
      heroRing: 'FELIZ NAVIDAD ✦ 25 · 12 · 2026 ✦ PAZ Y AMOR ✦ ',
      heroBadge: '2026',
      heroScroll: 'Desliza',

      quoteBg: 'Paz',
      quoteKicker: 'Un mensaje para ti',
      quote: 'Que esta Navidad llene tu casa de luz, tu corazón de paz y tu mesa de las personas que más quieres.',
      quoteSign: 'Tu nombre',

      countdownKicker: 'Falta muy poco',
      countdownTitle: 'La magia ya viene en camino',
      countdownDone: '¡Es Navidad!',
      labels: { days: 'Días', hours: 'Horas', minutes: 'Minutos', seconds: 'Segundos' },

      globeKicker: 'Magia de invierno',
      globeTitle: 'Agita la bola de nieve',
      globeHint: 'Agítala con el dedo o toca el botón',
      globeBtn: 'Agitar',
      globeFirst: 'Agítala y descubre quién aparece ✨',
      globeChars: [
        { id: 'snowman',  text: '¡Un amigo de nieve te abraza!' },
        { id: 'c-santa',  text: '¡Jo, jo, jo! Feliz Navidad' },
        { id: 'c-reindeer', text: 'Rodolfo te trae buenas noticias' },
        { id: 'c-tree',   text: 'Que tu hogar brille como este árbol' },
        { id: 'c-ginger', text: 'Un dulce abrazo de jengibre' },
        { id: 'c-gift',   text: 'Tú eres el mejor regalo' },
        { id: 'c-candy',  text: 'Que tu año sea dulce' }
      ],

      fireKicker: 'Calor de hogar',
      fireTitle: 'Las medias de la chimenea',
      fireHint: 'Toca una media',
      fireFirst: 'Toca una media y descubre qué te dejó Papá Noel',
      stockings: [
        { item: 'candy', text: 'Un dulce para endulzar tu año.' },
        { item: 'gift',  text: 'Un abrazo grande y apretado, de esos que curan.' },
        { item: 'star',  text: 'Una estrella para que nunca pierdas tu luz.' },
        { item: 'bell',  text: 'Que suenen campanas de alegría en tu casa.' }
      ],

      treeKicker: 'Noche de luces',
      treeTitle: 'Enciende el árbol',
      treeHint: 'Toca el árbol para encenderlo',
      treeHintOn: 'Toca otra vez para apagarlo',
      treeMsg1: 'Feliz Navidad',
      treeMsg2: 'Cuídate mucho',

      wishKicker: 'Noche de paz',
      wishTitle: 'Pide un deseo',
      wishBtn: 'Lanzar estrella',
      wishFirst: 'Toca el botón y deja que una estrella te traiga un deseo',
      wishes: [
        'Que nunca te falte salud para cumplir tus sueños.',
        'Que el 2027 te abrace con todo lo bueno que mereces.',
        'Que cada día tengas un motivo nuevo para sonreír.',
        'Cuídate mucho: eres más valioso de lo que imaginas.',
        'Que la paz viva siempre en tu casa y en tu corazón.',
        'Que lleguen los abrazos largos y las mesas llenas.',
        'Te deseo lo mejor, hoy y siempre.',
        'Que Dios te bendiga a ti y a toda tu familia.'
      ],

      infoKicker: 'De mi corazón al tuyo',
      infoTitle: 'Mis deseos para ti',
      schedule: [
        { time: '01', ampm: 'deseo', title: 'Salud y bienestar', text: 'Que tu cuerpo y tu mente estén fuertes, y que siempre encuentres tiempo para cuidarte.' },
        { time: '02', ampm: 'deseo', title: 'Paz en tu hogar',   text: 'Que nunca falten la risa, el abrazo largo y la mesa llena de gente que te quiere.' },
        { time: '03', ampm: 'deseo', title: 'Sueños cumplidos',  text: 'Que el próximo año te sorprenda con todo lo bueno que mereces y más.' }
      ],
      dressKicker: 'Un consejo de amigo',
      dress: 'Cuídate mucho, abraza fuerte a los tuyos y recuerda que eres más valioso de lo que imaginas.',

      placeKicker: 'Mi postal para ti',
      placeTitle: 'Te deseo lo mejor',
      placeText: 'Hoy y siempre. Que la vida te devuelva todo el cariño que das.',
      shareBtn: 'Compartir esta postal',
      shareText: 'Mira esta postal de Navidad que me llegó 🎄✨',

      thanksKicker: 'Feliz Navidad',
      thanksTitle: 'Gracias por ser parte de mi año',
      thanksText: 'Cuídate mucho. Que Dios te bendiga, y que el 2027 te abrace con todo lo bueno.',
      thanksSign: 'Con cariño, tu nombre'
    },

    music: {
      src: 'assets/audio/musica.mp3',
      autoplayOnOpen: true,
      volume: 0.55
    },

    theme: {
      ink: '#0b2a22',
      ink2: '#14463a',
      paper: '#f5f9fb',
      paper2: '#e3eef3',
      gold: '#c8932c',
      goldLight: '#f3d58a',
      blush: '#fbe3e3',
      seal: '#b8821f',
      sealLight: '#f3d58a'
    },

    photos: {
      sobre:      { id: '1482517967863-00e15c9b44be', alt: 'Fondo nevado' },
      carta:      { id: '1512389142860-9c449e58a543', alt: 'Árbol de Navidad' },
      portada:    { id: '1543589077-47d81606c1bf', alt: 'Luces de Navidad' },
      pareja:     { id: '1512389142860-9c449e58a543', alt: 'Árbol de Navidad' },
      frase:      { id: '1576919228236-a097c32a5cd4', alt: 'Navidad' },
      cuenta:     { id: '1482517967863-00e15c9b44be', alt: 'Nieve' },
      rasca:      { id: '1545622783-b3e021430fee', alt: 'Sorpresa' },
      ubicacion:  { id: '1543589077-47d81606c1bf', alt: 'Postal' },
      gracias:    { id: '1482517967863-00e15c9b44be', alt: 'Gracias' },
      vistaPrevia:{ src: 'assets/images/vista-previa.jpg' }
    },

    /* Respaldo para cualquier efecto sin lista propia (mínimo 8 fotos) */
    gallery: [
      { id: '1512389142860-9c449e58a543', caption: 'Luz de Navidad' },
      { id: '1543589077-47d81606c1bf',    caption: 'Hogar cálido' },
      { id: '1576919228236-a097c32a5cd4', caption: 'En familia' },
      { id: '1545622783-b3e021430fee',    caption: 'Regalos' },
      { id: '1482517967863-00e15c9b44be', caption: 'Primera nieve' },
      { id: '1607344645866-009c320b63e0', caption: 'Dulces fechas' },
      { id: '1511268011861-691ed210aae8', caption: 'Brindis' },
      { id: '1513297887119-d46091b24bfa', caption: 'Magia' }
    ],

    og: {
      title: '🎄 Feliz Navidad',
      description: 'Una pequeña sorpresa navideña para ti.',
      siteName: 'Postal de Navidad',
      imageAlt: 'Postal de Navidad'
    }
  }
};

window.DEFAULT_EVENT = 'navidad-2026';
