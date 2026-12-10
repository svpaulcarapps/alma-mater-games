// Juegos de Música (Alma Mater Games).
// ESQUELETO: el tema 1 es un ejemplo para probar el juego. Se sustituirá por los temas y el
// material que nos pase la seño de Música. Cada tema es una sección, igual que en los demás juegos.
// gameCatalog: nombre → [ruta de progreso, icono, descripción, icono de animal, retos por partida]
// Formato de cada reto: [pregunta, '', [respuesta correcta, distractor, distractor], explicación]
const gameCatalog = {
  "Teoría": [null, 9, "Repasa las ideas principales del tema.", 0, 0],
  "Cualidades del sonido": ["musica-1", 3, "Descubre si un sonido es largo, fuerte o agudo.", 1, 6],
  "Familias de instrumentos": ["musica-2", 4, "Agrupa los instrumentos por cómo suenan.", 2, 6]
};
const unidadEjemploMusica = () => ({
  "title": "1. ¡Suena la música! (tema de ejemplo)",
  "description": "Tema de prueba mientras preparamos los temas de la seño de Música.",
  "theory": [
    ["El sonido", "Todo lo que oímos son sonidos. El silencio es la ausencia de sonido y también forma parte de la música."],
    ["Cualidades del sonido", "Un sonido puede ser largo o corto (duración), fuerte o suave (intensidad) y agudo o grave (altura). El timbre nos ayuda a saber qué instrumento suena."],
    ["Familias de instrumentos", "Los de percusión se golpean, los de viento se soplan y los de cuerda tienen cuerdas que vibran."]
  ],
  "activities": {
    "Teoría": [],
    "Cualidades del sonido": [
      ["Un pajarito canta muy fino y alto. ¿Cómo es su sonido?", "", ["Agudo", "Grave", "Silencioso"], "Los sonidos finos y altos son agudos."],
      ["Un camión pasa con un ruido muy hondo. ¿Cómo es ese sonido?", "", ["Grave", "Agudo", "Corto"], "Los sonidos hondos y gruesos son graves."],
      ["Alguien da una palmada rápida. ¿Cómo es su duración?", "", ["Corta", "Larga", "Infinita"], "Una palmada suena muy poco tiempo: es un sonido corto."],
      ["Una sirena suena sin parar durante un rato. ¿Cómo es su duración?", "", ["Larga", "Corta", "Ninguna"], "Si el sonido se mantiene mucho tiempo, es largo."],
      ["Hablas bajito para no despertar a un bebé. ¿Qué intensidad usas?", "", ["Suave", "Fuerte", "Aguda"], "Hablar bajito es usar una intensidad suave."],
      ["¿Qué cualidad nos ayuda a saber si suena una flauta o un tambor?", "", ["El timbre", "La duración", "El silencio"], "El timbre es como la «voz» de cada instrumento."]
    ],
    "Familias de instrumentos": [
      ["¿Cómo se toca un tambor?", "", ["Golpeándolo", "Soplando", "Frotando una cuerda"], "El tambor es un instrumento de percusión: se golpea."],
      ["¿A qué familia pertenece la flauta dulce?", "", ["Viento", "Percusión", "Cuerda"], "La flauta suena al soplar: es de viento."],
      ["¿A qué familia pertenece la guitarra?", "", ["Cuerda", "Viento", "Percusión"], "La guitarra suena al pulsar sus cuerdas."],
      ["¿Qué instrumento es de percusión?", "", ["El pandero", "La trompeta", "El violín"], "El pandero se golpea o se agita: es de percusión."],
      ["¿Qué instrumento es de viento?", "", ["La trompeta", "El xilófono", "El arpa"], "La trompeta suena al soplar por la boquilla."],
      ["¿Qué tienen en común el violín y el arpa?", "", ["Tienen cuerdas que vibran", "Se soplan", "Se golpean con baquetas"], "Los dos son instrumentos de cuerda."]
    ]
  }
});
const courses = Object.fromEntries([1, 2, 3, 4, 5, 6].map(course => [course, [unidadEjemploMusica()]]));
