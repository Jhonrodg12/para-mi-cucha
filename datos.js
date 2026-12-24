/* ============================================================
   TODO LO PERSONAL VIVE AQUÍ: textos, fotos, fechas y video.
   Cambia lo que va entre comillas y guarda. No toques las comas.
   Las fotos están en la carpeta "fotos".
   ============================================================ */
const REGALO = {
  boda: { anio: 2024, mes: 4, dia: 13 },

  portada: {
    saludo: 'Para ti, mi amor',
    titulo: 'Ocho regalos, una historia de amor',
    frase: 'Hay momentos que merecen ser guardados para siempre.',
    boton: 'Abrir mis regalos'
  },

  dedicatoria: {
    foto: 'fotos/pareja.jpg',
    alt: 'Jhon y Daniela juntos, con el agua y las montañas detrás',
    nombre: 'Cucha',
    lema: 'Este regalo de Navidad no cabe en una caja. Lo hice para ti.',
    parrafos: [
      'Esta Navidad quiero regalarte ocho pedacitos de nuestra historia.',
      'Abre cada regalo y descubre lo que guardo para ti.'
    ],
    firma: 'Con todo mi amor, tu esposo.',
    contador: 'días desde que nos casamos, el 13 de abril de 2024. Y contando.'
  },

  /* Los ocho regalos, en orden del I al VIII.
     caja: a = terciopelo borgoña, b = papel champagne, c = terciopelo vino, d = papel crema
     foco: qué parte de la foto se ve en la miniatura (horizontal vertical) */
  regalos: [
    { caja: 'a', foto: 'fotos/cucha.jpg',    foco: '40% 20%', texto: 'Mi Cucha.', alt: 'Daniela con chaqueta beige frente al espejo' },
    { caja: 'b', foto: 'fotos/iglesia.jpg',  foco: '50% 60%', texto: '13 de abril de 2024: nosotros cuatro, ante Dios.', alt: 'La familia en la iglesia el día de la boda' },
    { caja: 'd', foto: 'fotos/caras.jpg',    foco: '40% 45%', texto: 'Mi plan favorito: ustedes, haciendo caras.', alt: 'La familia haciendo caras en un restaurante' },
    { caja: 'c', foto: 'fotos/treinta.jpg',  foco: '65% 30%', texto: 'Tus 30: una nueva versión de ti, más bella y más sabia que nunca.', alt: 'Daniela con su torta de 30 años' },
    { caja: 'c', foto: 'fotos/boda.jpg',     foco: '65% 40%', texto: 'Los mejores invitados de nuestra boda.', alt: 'La familia en el sofá durante la fiesta de boda' },
    { caja: 'd', foto: 'fotos/espejo.jpg',   foco: '45% 20%', texto: 'Yo solo soy un gran admirador de tu belleza.', alt: 'Daniela con blusa plateada en un probador' },
    { caja: 'b', foto: 'fotos/comunion.jpg', foco: '60% 40%', texto: 'El día que nuestros hijos recibieron a Jesús por primera vez. Gracias por llevarlos de la mano hasta Él.', alt: 'La familia con el sacerdote en la primera comunión' },
    { caja: 'a', foto: 'fotos/navidad.jpg',  foco: '35% 30%', texto: 'Para recordar siempre lo más importante: somos una familia.', alt: 'La familia con sacos navideños junto al árbol' }
  ],

  /* Aparece al abrir los ocho */
  sorpresa: {
    titulo: 'Los abriste todos, Cucha',
    texto: 'Pero guardé uno más. Está al final, después de mi carta.',
    boton: 'Leer la carta'
  },

  carta: {
    saludo: 'Mi Cucha:',
    parrafos: [
      'Quiero empezar por lo más importante: le agradezco a Dios por ponerte en mi camino.',
      'Gracias por darme un hogar. Gracias por darme una familia. Cuando miro a Juanes y a Guada, y te miro a ti, sé que tengo mucho más de lo que alguna vez pedí.',
      'En 2023 los dos hicimos el retiro de Emaús, primero yo y unos meses después tú. Al año siguiente nos casamos, con nuestros hijos al lado. Y este noviembre los vimos hacer su primera comunión. Dios ha estado en cada paso, y en cada paso has estado tú.',
      'No tengo un regalo más grande que este: seguir dándole gracias a Él, todos los días, por cada día compartido contigo.',
      'Feliz Navidad, mi amor.'
    ],
    firma: 'Jhon'
  },

  /* Cada línea de la dedicatoria va entre comillas. Una línea vacía separa estrofas */
  cancion: {
    titulo: 'Hay una canción que dice lo que te amo',
    versos: [
      'Te amo en lo grande y en lo de todos los días:',
      'en la mesa servida, en la risa de los niños,',
      'en la fe que caminamos juntos.',
      '',
      'A tu lado descanso,',
      'a tu lado encuentro el rumbo,',
      'y todo lo que sueño lleva tu nombre.',
      '',
      'Si me dieran a escoger mil veces, mil veces serías tú.'
    ],
    nota: 'Se llama «Mi corazón encantado», y tiene una estrofa que define lo que siento por ti.'
  },

  camino: {
    titulo: 'Nuestro camino',
    pasos: [
      { fecha: 'Julio de 2023', titulo: 'Mi retiro de Emaús', texto: 'El primero en caminar fui yo.' },
      { fecha: 'Octubre de 2023', titulo: 'Tu retiro de Emaús', texto: 'Tres meses después caminaste tú.' },
      { fecha: '13 de abril de 2024', titulo: 'Nuestro matrimonio', texto: 'El día que nos dijimos que sí.', foto: 'fotos/iglesia.jpg' },
      { fecha: 'Noviembre de 2025', titulo: 'Coveñas', texto: 'Tú, el mar y ese pañuelo rojo.', foto: 'fotos/covenas.jpg' },
      { fecha: 'Noviembre de 2026', titulo: 'Primera comunión de nuestros hijos', texto: 'Juanes y Guada, con su vela en la mano.', foto: 'fotos/comunion.jpg' }
    ],
    cita: '«¿No ardía nuestro corazón en nosotros, mientras nos hablaba en el camino?»',
    fuente: 'Lucas 24, 32'
  },

  video: {
    titulo: 'Gracias, Cucha',
    texto: 'Sube el volumen. Dura poco más de un minuto.',
    archivo: 'video/gracias.mp4',
    portada: 'video/portada.jpg'
  },

  /* correcta: 0 es la primera opción, 1 la segunda, 2 la tercera */
  final: {
    cerrado: 'El último regalo',
    espera: 'Se abre cuando hayas descubierto los otros ocho.',
    volver: 'Volver a los regalos',
    fallo: 'Casi, Cucha. Prueba otra vez.',
    preguntas: [
      { texto: '¿Qué día nos casamos?', opciones: ['14 de abril de 2024', '13 de abril de 2024', '13 de mayo de 2024'], correcta: 1 },
      { texto: '¿Quién fue primero al retiro de Emaús?', opciones: ['Jhon', 'Daniela', 'Fuimos juntos'], correcta: 0 },
      { texto: '¿A dónde fuimos en noviembre de 2025?', opciones: ['Santa Marta', 'Cartagena', 'Coveñas'], correcta: 2 }
    ],
    vale: 'Vale por darle gracias a Dios, todos los días, por cada día compartido contigo',
    validez: 'Válido desde hoy y para siempre.',
    firma: 'Jhon'
  }
};
