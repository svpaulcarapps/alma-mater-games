// Catálogo de actividades de Inglés 3.º de Primaria.
// Formato: nombre → [ruta de registro, índice de icono, descripción, animal (no usado), máximo de retos]
const gameCatalog = {
  'Word Hangman': [null, 9, 'Adivina palabras de la unidad letra a letra con una pista.', null, 0],
  'Alphabet Tiles': [null, 10, 'Escucha, ordena y completa el abecedario con fichas.', null, 0],
  'Identifica el animal': ['identifica-animal', 0, 'Reconoce cada animal por sus pistas.', null, 6],
  'Describe el animal': ['describe-animal', 1, 'Elige el adjetivo que mejor describe cada animal.', null, 6],
  'Singular o plural': ['singular-plural', 2, 'Elige la frase correcta con it is o they are.', null, 6],
  'Preguntas breves': ['preguntas-breves', 3, 'Responde a Is it…? y Are they…? con respuestas breves.', null, 6],
  'Reconoce el objeto': ['reconoce-objeto', 4, 'Identifica muebles y objetos del dormitorio.', null, 6],
  'Esto es o estos son': ['esto-es', 5, 'Completa con This is, These are, my o our.', null, 6],
  'Hay o no hay': ['hay', 6, 'Responde a Is there…? con Yes, there is o No, there isn’t.', null, 6],
  'Dónde está': ['donde-esta', 7, 'Localiza objetos con in, on, under, next to y between.', null, 6],
  'Teoría': [null, 8, 'Repasa el vocabulario y las frases de la unidad.', null, 0]
};

// Iconos de las actividades (emojis), indexados por el campo de icono de gameCatalog
const iconEmoji = ['🐾', '🔎', '🧩', '❓', '🛏️', '🧸', '📍', '🗺️', '📖', '🎈', '⭐'];

// Temas de la app: 3.º de Primaria
const courses = {
  3: [englishUnit1, englishUnit2]
};
