// Temas de Francés de 5.º y 6.º de Primaria (Élastique 1 y Élastique 2, Oxford).
// Cada tema es una sección, igual que en Inglés.
// Formato de cada reto: [texto, pregunta, respuesta correcta, [distractores], explicación, dibujo]
const frenchTopic = (course, number, title, description, data) => {
  const activities = {'Teoría': [], 'Word Hangman': []}
  let icon = 0
  for (const [name, [summary, rows]] of Object.entries(data.games)) {
    const route = 'frances-' + course + '-' + number + '-' + (icon + 1)
    gameCatalog[name] ??= [route, [0, 1, 2, 3, 4, 5, 6, 7][(number + icon) % 8], summary, null, 6]
    activities[name] = rows.map(([text, question, answer, wrong, explanation, picture]) =>
      [text, question, [answer, ...wrong], explanation, picture])
    icon++
  }
  return {title: number + '. ' + title, description, theory: data.theory, vocabulary: data.vocabulary, grammar: data.grammar, activities}
}

courses[5] = [
  frenchTopic(5, 1, 'On se présente !', 'Saludar, presentarse y presentar a alguien · Comment tu t’appelles ? · habiter', {
    theory: [
      ['Saluer', 'Bonjour (buenos días), Salut (hola), Au revoir (adiós), Ça va ? (¿qué tal?), Ça va bien / Ça va mal.'],
      ['Se présenter', 'Je m’appelle… (me llamo). Comment tu t’appelles ? Il / Elle s’appelle… Qui c’est ? C’est…'],
      ['Les personnes', 'Le garçon (el chico), la fille (la chica), le professeur, le voisin / la voisine (el vecino / la vecina).'],
      ['habiter', 'J’habite à Cartagena. Tu habites où ? Il / Elle habite rue de la Paix.']
    ],
    vocabulary: [
      ['Les salutations', [['Bonjour', 'buenos días', '👋'], ['Salut', 'hola', '🙋'], ['Au revoir', 'adiós', '👋'], ['Ça va ?', '¿qué tal?', '🙂']]],
      ['Les personnes', [['Le garçon', 'el chico', '👦'], ['La fille', 'la chica', '👧'], ['Le professeur', 'el profesor', '🧑‍🏫'], ['La voisine', 'la vecina', '👩'], ['Les parents', 'los padres', '👪']]]
    ],
    grammar: [
      ['Je m’appelle', 'Para decir tu nombre. Con él o ella: il / elle s’appelle.', 'Je m’appelle Léa. Il s’appelle Hugo.'],
      ['le, la, l’, les', 'Le para masculino, la para femenino, l’ delante de vocal y les en plural.', 'le garçon, la fille, l’homme, les enfants'],
      ['habiter', 'j’habite, tu habites, il / elle habite.', 'J’habite à Cartagena.']
    ],
    games: {
      'Bonjour !': ['Elige el saludo adecuado.', [
        ['Entras en clase por la mañana.', '¿Qué dices?', 'Bonjour !', ['Bonsoir !', 'Au revoir !'], 'Bonjour es el saludo habitual durante el día.', '🌅'],
        ['Te despides de tu amiga al salir del colegio.', '¿Qué dices?', 'Au revoir !', ['Bonjour !', 'Merci !'], 'Au revoir: adiós.', '👋'],
        ['Saludas a un amigo de forma informal.', '¿Qué dices?', 'Salut !', ['Bonsoir, madame !', 'Merci !'], 'Salut es el «hola» entre amigos.', '🙋'],
        ['Quieres preguntar «¿qué tal?».', '¿Qué dices?', 'Ça va ?', ['Qui c’est ?', 'Tu habites où ?'], 'Ça va ? pregunta cómo estás.', '🙂'],
        ['Te preguntan «Ça va ?» y estás muy bien.', '¿Qué respondes?', 'Ça va bien, merci !', ['Ça va mal.', 'Au revoir !'], 'Ça va bien: estoy bien.', '😀'],
        ['Saludas a la profesora con educación.', '¿Qué dices?', 'Bonjour, madame !', ['Salut, copine !', 'Au revoir !'], 'Con adultos usamos madame o monsieur.', '🧑‍🏫']
      ]],
      'Comment tu t’appelles ?': ['Preséntate y presenta a otras personas.', [
        ['Quieres decir «Me llamo Camille».', 'Elige la frase.', 'Je m’appelle Camille.', ['Tu t’appelles Camille.', 'Il s’appelle Camille.'], 'Je m’appelle significa «me llamo».', '👧'],
        ['Preguntas a un niño nuevo cómo se llama.', 'Elige la pregunta.', 'Comment tu t’appelles ?', ['Qui c’est ?', 'Ça va ?'], 'Comment tu t’appelles ? = ¿Cómo te llamas?', '❓'],
        ['Presentas a tu amigo Hugo.', 'Elige la frase.', 'Il s’appelle Hugo.', ['Elle s’appelle Hugo.', 'Je m’appelle Hugo.'], 'Hugo es un chico: il.', '👦'],
        ['Señalas a tu vecina en una foto.', 'Elige la frase.', 'C’est ma voisine.', ['C’est mon voisine.', 'Elle est voisin.'], 'Qui c’est ? C’est…: ¿Quién es? Es…', '👩'],
        ['Quieres decir «Tengo diez años».', 'Elige la frase.', 'J’ai dix ans.', ['Je suis dix ans.', 'J’ai dix.'], 'En francés la edad se dice con avoir.', '🎂'],
        ['Quieres decir «Vivo en Cartagena».', 'Elige la frase.', 'J’habite à Cartagena.', ['Je habite Cartagena.', 'Tu habites à Cartagena.'], 'J’habite à + ciudad.', '🏙️']
      ]],
      'Le, la, les': ['Elige el artículo correcto.', [
        ['___ garçon', 'Elige el artículo.', 'le', ['la', 'les'], 'Garçon es masculino: le.', '👦'],
        ['___ fille', 'Elige el artículo.', 'la', ['le', 'l’'], 'Fille es femenino: la.', '👧'],
        ['___ enfants', 'Elige el artículo.', 'les', ['le', 'la'], 'Plural: les.', '🧒'],
        ['___ homme', 'Elige el artículo.', 'l’', ['le', 'la'], 'Delante de vocal o h muda: l’.', '👨'],
        ['___ professeur', 'Elige el artículo.', 'le', ['les', 'la'], 'Professeur: le professeur.', '🧑‍🏫'],
        ['___ parents', 'Elige el artículo.', 'les', ['la', 'l’'], 'Plural: les parents.', '👪']
      ]]
    }
  }),
  frenchTopic(5, 2, 'À l’école !', 'El material escolar y la clase · un, une, des · Qu’est-ce que c’est ?', {
    theory: [
      ['La trousse', 'Un crayon (lápiz), un stylo (bolígrafo), une gomme (goma), une règle (regla), des ciseaux (tijeras), un taille-crayon (sacapuntas).'],
      ['La classe', 'Un cahier (cuaderno), un livre (libro), un cartable (mochila), une chaise, une table, le tableau (la pizarra).'],
      ['un, une, des', 'Un para masculino, une para femenino, des para plural. Qu’est-ce que c’est ? C’est un stylo. Ce sont des crayons.']
    ],
    vocabulary: [
      ['Le matériel', [['Un crayon', 'un lápiz', '✏️'], ['Un stylo', 'un bolígrafo', '🖊️'], ['Une gomme', 'una goma', '🧽'], ['Une règle', 'una regla', '📏'], ['Des ciseaux', 'unas tijeras', '✂️'], ['Un cahier', 'un cuaderno', '📓'], ['Un livre', 'un libro', '📘'], ['Un cartable', 'una mochila', '🎒']]]
    ],
    grammar: [
      ['un, une, des', 'Artículos indefinidos: un (masculino), une (femenino), des (plural).', 'un livre, une règle, des crayons'],
      ['Qu’est-ce que c’est ?', 'Para preguntar qué es algo. Respuesta: C’est… / Ce sont…', 'Qu’est-ce que c’est ? C’est une gomme.']
    ],
    games: {
      'Dans ma trousse': ['Reconoce el material escolar.', [
        ['Sirve para escribir y se puede borrar.', '¿Qué es?', 'Un crayon', ['Un stylo', 'Une règle'], 'Un crayon: un lápiz.', '✏️'],
        ['Sirve para borrar.', '¿Qué es?', 'Une gomme', ['Un cahier', 'Des ciseaux'], 'Une gomme: una goma.', '🧽'],
        ['Sirve para recortar papel.', '¿Qué son?', 'Des ciseaux', ['Une règle', 'Un livre'], 'Des ciseaux: unas tijeras.', '✂️'],
        ['Sirve para trazar líneas rectas.', '¿Qué es?', 'Une règle', ['Une gomme', 'Un stylo'], 'Une règle: una regla.', '📏'],
        ['Llevas dentro los libros al colegio.', '¿Qué es?', 'Un cartable', ['Une trousse', 'Un cahier'], 'Un cartable: una mochila o cartera.', '🎒'],
        ['Escribes con tinta azul.', '¿Qué es?', 'Un stylo', ['Un crayon', 'Une gomme'], 'Un stylo: un bolígrafo.', '🖊️']
      ]],
      'Un, une, des': ['Elige el artículo indefinido.', [
        ['___ livre', 'Elige el artículo.', 'un', ['une', 'des'], 'Livre es masculino: un livre.', '📘'],
        ['___ règle', 'Elige el artículo.', 'une', ['un', 'des'], 'Règle es femenino: une règle.', '📏'],
        ['___ crayons', 'Elige el artículo.', 'des', ['un', 'une'], 'Plural: des crayons.', '✏️'],
        ['___ gomme', 'Elige el artículo.', 'une', ['un', 'des'], 'Gomme es femenino.', '🧽'],
        ['___ cahier', 'Elige el artículo.', 'un', ['une', 'des'], 'Cahier es masculino.', '📓'],
        ['___ ciseaux', 'Elige el artículo.', 'des', ['un', 'une'], 'Ciseaux siempre va en plural.', '✂️']
      ]],
      'Qu’est-ce que c’est ?': ['Responde a la pregunta.', [
        ['📓', 'Qu’est-ce que c’est ?', 'C’est un cahier.', ['Ce sont un cahier.', 'C’est une cahier.'], 'Un objeto: C’est un…', '📓'],
        ['✏️✏️✏️', 'Qu’est-ce que c’est ?', 'Ce sont des crayons.', ['C’est des crayons.', 'C’est un crayons.'], 'Varios objetos: Ce sont des…', '✏️'],
        ['📏', 'Qu’est-ce que c’est ?', 'C’est une règle.', ['C’est un règle.', 'Ce sont une règle.'], 'Règle es femenino: une.', '📏'],
        ['Quieres preguntar «¿Qué es?».', 'Elige la pregunta.', 'Qu’est-ce que c’est ?', ['Qui c’est ?', 'Comment ça va ?'], 'Qu’est-ce que c’est ? pregunta por cosas; Qui c’est ? por personas.', '❓'],
        ['📘', 'Qu’est-ce que c’est ?', 'C’est un livre.', ['C’est une livre.', 'Ce sont des livre.'], 'Un livre: un libro.', '📘'],
        ['Señalas la pizarra de clase.', '¿Cómo se dice?', 'Le tableau', ['La table', 'Le cahier'], 'Le tableau: la pizarra. La table: la mesa.', '🧑‍🏫']
      ]]
    }
  }),
  frenchTopic(5, 3, 'Mes copains et copines !', 'Describir a los amigos: aspecto y carácter · être · masculino y femenino', {
    theory: [
      ['Le physique', 'Grand / grande (alto), petit / petite (bajo), blond / blonde (rubio), brun / brune (moreno), il a les yeux bleus (tiene los ojos azules).'],
      ['Le caractère', 'Sympa (simpático), drôle (gracioso), timide (tímido), gentil / gentille (amable), sportif / sportive (deportista).'],
      ['être', 'Je suis, tu es, il / elle est, nous sommes, vous êtes, ils / elles sont. En femenino el adjetivo suele añadir -e.']
    ],
    vocabulary: [
      ['Le physique', [['Grand', 'alto', '🦒'], ['Petit', 'bajo', '🐭'], ['Blond', 'rubio', '👱'], ['Brun', 'moreno', '🧑'], ['Les yeux bleus', 'los ojos azules', '👁️']]],
      ['Le caractère', [['Sympa', 'simpático', '😊'], ['Drôle', 'gracioso', '😂'], ['Timide', 'tímido', '🙈'], ['Gentil', 'amable', '🤝'], ['Sportif', 'deportista', '⚽']]]
    ],
    grammar: [
      ['être', 'Verbo ser/estar: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont.', 'Elle est drôle. Nous sommes copains.'],
      ['Masculin / féminin', 'Muchos adjetivos añaden -e en femenino. Si ya terminan en -e, no cambian.', 'Il est grand. Elle est grande. Il est timide. Elle est timide.']
    ],
    games: {
      'Comment il est ?': ['Describe el aspecto físico.', [
        ['Mide casi dos metros.', 'Il est…', 'grand', ['petit', 'blond'], 'Grand: alto.', '🦒'],
        ['Tiene el pelo muy claro.', 'Elle est…', 'blonde', ['brune', 'petite'], 'Blonde: rubia (femenino con -e).', '👱‍♀️'],
        ['Tiene el pelo oscuro.', 'Il est…', 'brun', ['blond', 'grand'], 'Brun: moreno.', '🧑'],
        ['Es la más baja de la clase.', 'Elle est…', 'petite', ['grande', 'blonde'], 'Petite: baja (femenino).', '🐭'],
        ['Sus ojos son del color del cielo.', 'Il a…', 'les yeux bleus', ['les yeux verts', 'les cheveux bleus'], 'Les yeux bleus: los ojos azules.', '👁️'],
        ['Quieres preguntar cómo es tu amigo.', 'Elige la pregunta.', 'Comment il est ?', ['Qui c’est ?', 'Il a quel âge ?'], 'Comment il est ? = ¿Cómo es?', '❓']
      ]],
      'Quel caractère !': ['Elige el carácter de cada amigo.', [
        ['Siempre cuenta chistes.', 'Elle est…', 'drôle', ['timide', 'sportive'], 'Drôle: graciosa.', '😂'],
        ['No habla mucho con gente nueva.', 'Il est…', 'timide', ['drôle', 'sympa'], 'Timide: tímido.', '🙈'],
        ['Juega al fútbol y al baloncesto.', 'Elle est…', 'sportive', ['sportif', 'timide'], 'Sportif → sportive en femenino.', '⚽'],
        ['Ayuda a todos sus compañeros.', 'Il est…', 'gentil', ['gentille', 'drôle'], 'Gentil (masculino) / gentille (femenino).', '🤝'],
        ['Es muy agradable con todo el mundo.', 'Il est…', 'sympa', ['timide', 'petit'], 'Sympa: simpático.', '😊'],
        ['Ayuda a todos sus compañeros.', 'Elle est…', 'gentille', ['gentil', 'gentile'], 'Femenino de gentil: gentille.', '🤝']
      ]],
      'Je suis, tu es': ['Conjuga el verbo être.', [
        ['Je ___ grand.', 'Elige la forma.', 'suis', ['es', 'est'], 'Je suis.', '🙋'],
        ['Tu ___ sympa.', 'Elige la forma.', 'es', ['suis', 'sont'], 'Tu es.', '😊'],
        ['Elle ___ drôle.', 'Elige la forma.', 'est', ['es', 'sommes'], 'Elle est.', '😂'],
        ['Nous ___ copains.', 'Elige la forma.', 'sommes', ['êtes', 'sont'], 'Nous sommes.', '👫'],
        ['Ils ___ timides.', 'Elige la forma.', 'sont', ['est', 'sommes'], 'Ils sont.', '🙈'],
        ['Vous ___ sportifs.', 'Elige la forma.', 'êtes', ['sont', 'es'], 'Vous êtes.', '⚽']
      ]]
    }
  }),
  frenchTopic(5, 4, 'Ma famille !', 'La familia · mon, ma, mes · avoir · ¿cuántos hermanos tienes?', {
    theory: [
      ['La famille', 'Le père (padre), la mère (madre), le frère (hermano), la sœur (hermana), le grand-père, la grand-mère, l’oncle (tío), la tante (tía), le cousin / la cousine (primo/a).'],
      ['mon, ma, mes', 'Mon con masculino, ma con femenino, mes con plural: mon père, ma mère, mes parents.'],
      ['avoir', 'J’ai, tu as, il / elle a, nous avons, vous avez, ils / elles ont. Tu as des frères ? J’ai une sœur.']
    ],
    vocabulary: [
      ['La famille', [['Le père', 'el padre', '👨'], ['La mère', 'la madre', '👩'], ['Le frère', 'el hermano', '👦'], ['La sœur', 'la hermana', '👧'], ['Le grand-père', 'el abuelo', '👴'], ['La grand-mère', 'la abuela', '👵'], ['La tante', 'la tía', '👩‍🦰'], ['Le cousin', 'el primo', '🧒']]]
    ],
    grammar: [
      ['mon, ma, mes', 'Posesivos de «mi / mis» según el género y el número.', 'mon frère, ma sœur, mes grands-parents'],
      ['avoir', 'Verbo tener: j’ai, tu as, il a, nous avons, vous avez, ils ont.', 'J’ai deux frères. Elle a un chat.']
    ],
    games: {
      'Qui est-ce ?': ['Reconoce a cada miembro de la familia.', [
        ['La madre de tu madre.', 'C’est…', 'ma grand-mère', ['ma tante', 'ma sœur'], 'La grand-mère: la abuela.', '👵'],
        ['El hermano de tu padre.', 'C’est…', 'mon oncle', ['mon cousin', 'mon frère'], 'L’oncle: el tío.', '🧔'],
        ['La hija de tu tía.', 'C’est…', 'ma cousine', ['ma sœur', 'ma tante'], 'La cousine: la prima.', '👧'],
        ['El hijo de tus padres que no eres tú.', 'C’est…', 'mon frère', ['mon oncle', 'mon père'], 'Le frère: el hermano.', '👦'],
        ['El padre de tu padre.', 'C’est…', 'mon grand-père', ['mon oncle', 'mon cousin'], 'Le grand-père: el abuelo.', '👴'],
        ['La hermana de tu madre.', 'C’est…', 'ma tante', ['ma grand-mère', 'ma cousine'], 'La tante: la tía.', '👩‍🦰']
      ]],
      'Mon, ma, mes': ['Elige el posesivo correcto.', [
        ['___ père', 'Elige el posesivo.', 'mon', ['ma', 'mes'], 'Père es masculino: mon.', '👨'],
        ['___ mère', 'Elige el posesivo.', 'ma', ['mon', 'mes'], 'Mère es femenino: ma.', '👩'],
        ['___ parents', 'Elige el posesivo.', 'mes', ['mon', 'ma'], 'Plural: mes.', '👪'],
        ['___ sœur', 'Elige el posesivo.', 'ma', ['mon', 'mes'], 'Sœur es femenino: ma.', '👧'],
        ['___ cousins', 'Elige el posesivo.', 'mes', ['ma', 'mon'], 'Plural: mes.', '🧒'],
        ['___ frère', 'Elige el posesivo.', 'mon', ['ma', 'mes'], 'Frère es masculino: mon.', '👦']
      ]],
      'J’ai, tu as': ['Conjuga el verbo avoir.', [
        ['J’___ une sœur.', 'Elige la forma.', 'ai', ['as', 'a'], 'J’ai.', '👧'],
        ['Tu ___ des frères ?', 'Elige la forma.', 'as', ['ai', 'avez'], 'Tu as.', '👦'],
        ['Il ___ deux cousins.', 'Elige la forma.', 'a', ['as', 'ont'], 'Il a.', '🧒'],
        ['Nous ___ un chien.', 'Elige la forma.', 'avons', ['avez', 'ont'], 'Nous avons.', '🐶'],
        ['Ils ___ trois enfants.', 'Elige la forma.', 'ont', ['a', 'avons'], 'Ils ont.', '👪'],
        ['Quieres decir «Tengo dos hermanos».', 'Elige la frase.', 'J’ai deux frères.', ['Je suis deux frères.', 'J’as deux frères.'], 'Tener: avoir → j’ai.', '👬']
      ]]
    }
  }),
  frenchTopic(5, 5, 'Chez moi !', 'La casa y sus habitaciones · Où est… ? · preposiciones de lugar · il y a', {
    theory: [
      ['La maison', 'La cuisine (cocina), le salon (salón), la chambre (dormitorio), la salle de bains (baño), le jardin (jardín), le garage.'],
      ['Les prépositions', 'Dans (dentro de), sur (encima de), sous (debajo de), devant (delante de), derrière (detrás de), à côté de (al lado de).'],
      ['il y a', 'Il y a significa «hay»: Dans ma chambre, il y a un lit et une armoire. Il n’y a pas de télé.']
    ],
    vocabulary: [
      ['La maison', [['La cuisine', 'la cocina', '🍳'], ['Le salon', 'el salón', '🛋️'], ['La chambre', 'el dormitorio', '🛏️'], ['La salle de bains', 'el baño', '🛁'], ['Le jardin', 'el jardín', '🌷'], ['Le garage', 'el garaje', '🚗']]],
      ['Où ?', [['Dans', 'dentro de', '📦'], ['Sur', 'encima de', '⬆️'], ['Sous', 'debajo de', '⬇️'], ['Derrière', 'detrás de', '↩️']]]
    ],
    grammar: [
      ['Où est… ?', 'Pregunta dónde está algo y responde con una preposición.', 'Où est le chat ? Il est sous le lit.'],
      ['il y a / il n’y a pas de', 'Para decir lo que hay y lo que no hay.', 'Il y a une table. Il n’y a pas de télé.']
    ],
    games: {
      'Dans quelle pièce ?': ['Reconoce las habitaciones de la casa.', [
        ['Aquí se prepara la comida.', 'C’est…', 'la cuisine', ['le salon', 'le garage'], 'La cuisine: la cocina.', ['pieces', 0]],
        ['Aquí duermes.', 'C’est…', 'la chambre', ['la salle de bains', 'le jardin'], 'La chambre: el dormitorio.', ['pieces', 1]],
        ['Aquí te duchas.', 'C’est…', 'la salle de bains', ['la cuisine', 'le salon'], 'La salle de bains: el baño.', ['pieces', 2]],
        ['Aquí ves la tele en el sofá.', 'C’est…', 'le salon', ['la chambre', 'le garage'], 'Le salon: el salón.', ['pieces', 3]],
        ['Aquí hay flores y árboles.', 'C’est…', 'le jardin', ['le garage', 'la cuisine'], 'Le jardin: el jardín.', ['pieces', 4]],
        ['Aquí se guarda el coche.', 'C’est…', 'le garage', ['le jardin', 'la chambre'], 'Le garage: el garaje.', ['pieces', 5]]
      ]],
      'Où est le chat ?': ['Usa las preposiciones de lugar.', [
        ['El gato está debajo de la cama.', 'Le chat est…', 'sous le lit', ['sur le lit', 'dans le lit'], 'Sous: debajo de.', ['positions', 0]],
        ['El libro está encima de la mesa.', 'Le livre est…', 'sur la table', ['sous la table', 'derrière la table'], 'Sur: encima de.', ['positions', 1]],
        ['La pelota está dentro de la caja.', 'Le ballon est…', 'dans la boîte', ['sur la boîte', 'devant la boîte'], 'Dans: dentro de.', ['positions', 2]],
        ['El perro está detrás de la puerta.', 'Le chien est…', 'derrière la porte', ['devant la porte', 'sur la porte'], 'Derrière: detrás de.', ['positions', 3]],
        ['La silla está al lado de la mesa.', 'La chaise est…', 'à côté de la table', ['sous la table', 'dans la table'], 'À côté de: al lado de.', ['positions', 4]],
        ['La bici está delante de la casa.', 'Le vélo est…', 'devant la maison', ['derrière la maison', 'dans la maison'], 'Devant: delante de.', ['positions', 5]]
      ]],
      'Il y a…': ['Di lo que hay y lo que no hay.', [
        ['Quieres decir «Hay una cama».', 'Elige la frase.', 'Il y a un lit.', ['Il est un lit.', 'Il a un lit.'], 'Hay: il y a.', '🛏️'],
        ['Quieres decir «No hay tele».', 'Elige la frase.', 'Il n’y a pas de télé.', ['Il y a pas une télé.', 'Il n’y a télé.'], 'Negativa: il n’y a pas de.', '📺'],
        ['Dans ma chambre, il y a ___ armoire.', 'Elige el artículo.', 'une', ['un', 'des'], 'Armoire es femenino.', '🚪'],
        ['Dans le salon, il y a ___ fauteuils.', 'Elige el artículo.', 'des', ['un', 'une'], 'Plural: des.', '🛋️'],
        ['Quieres preguntar «¿Dónde está la cocina?».', 'Elige la pregunta.', 'Où est la cuisine ?', ['Qu’est-ce que c’est ?', 'Qui est la cuisine ?'], 'Où est… ? = ¿Dónde está…?', '❓'],
        ['Il n’y a pas ___ jardin.', 'Elige la palabra.', 'de', ['un', 'le'], 'Tras il n’y a pas se usa de.', '🌷']
      ]]
    }
  }),
  frenchTopic(5, 6, 'Vivement les vacances !', 'Las vacaciones, el tiempo y las estaciones · aller à / en · Il fait beau', {
    theory: [
      ['Les vacances', 'La plage (la playa), la montagne, la campagne (el campo), la mer (el mar), le camping, la piscine.'],
      ['La météo', 'Il fait beau (hace buen tiempo), il fait chaud (calor), il fait froid (frío), il pleut (llueve), il neige (nieva), il y a du soleil / du vent.'],
      ['aller', 'Je vais, tu vas, il / elle va, nous allons. Je vais à la plage. Nous allons à la montagne.']
    ],
    vocabulary: [
      ['Les vacances', [['La plage', 'la playa', '🏖️'], ['La montagne', 'la montaña', '⛰️'], ['La campagne', 'el campo', '🌾'], ['La mer', 'el mar', '🌊'], ['La piscine', 'la piscina', '🏊']]],
      ['La météo', [['Il fait beau', 'hace buen tiempo', '☀️'], ['Il fait froid', 'hace frío', '🥶'], ['Il pleut', 'llueve', '🌧️'], ['Il neige', 'nieva', '❄️']]]
    ],
    grammar: [
      ['Quel temps fait-il ?', 'Para el tiempo usamos il fait, il pleut, il neige.', 'Quel temps fait-il ? Il fait chaud.'],
      ['aller à', 'Je vais à la plage, au camping, à la montagne.', 'Nous allons à la mer en été.']
    ],
    games: {
      'En vacances': ['Reconoce los lugares de vacaciones.', [
        ['Hay arena, sol y agua salada.', 'C’est…', 'la plage', ['la montagne', 'la campagne'], 'La plage: la playa.', '🏖️'],
        ['Subes muy alto y en invierno hay nieve.', 'C’est…', 'la montagne', ['la mer', 'la piscine'], 'La montagne: la montaña.', '⛰️'],
        ['Hay campos, vacas y granjas.', 'C’est…', 'la campagne', ['la plage', 'la montagne'], 'La campagne: el campo.', '🌾'],
        ['Duermes en una tienda de campaña.', 'C’est…', 'le camping', ['la piscine', 'la mer'], 'Le camping: el camping.', '⛺'],
        ['Nadas en agua con cloro.', 'C’est…', 'la piscine', ['la mer', 'la plage'], 'La piscine: la piscina.', '🏊'],
        ['El agua salada donde nadan los peces.', 'C’est…', 'la mer', ['la piscine', 'la campagne'], 'La mer: el mar.', '🌊']
      ]],
      'Quel temps fait-il ?': ['Describe el tiempo.', [
        ['☀️ Sol y temperatura agradable.', 'Quel temps fait-il ?', 'Il fait beau.', ['Il pleut.', 'Il neige.'], 'Il fait beau: hace buen tiempo.', '☀️'],
        ['🌧️ Cae agua del cielo.', 'Quel temps fait-il ?', 'Il pleut.', ['Il neige.', 'Il fait chaud.'], 'Il pleut: llueve.', '🌧️'],
        ['❄️ Todo está blanco.', 'Quel temps fait-il ?', 'Il neige.', ['Il pleut.', 'Il fait beau.'], 'Il neige: nieva.', '❄️'],
        ['🥶 Necesitas abrigo y bufanda.', 'Quel temps fait-il ?', 'Il fait froid.', ['Il fait chaud.', 'Il y a du soleil.'], 'Il fait froid: hace frío.', '🥶'],
        ['🥵 Necesitas agua y crema solar.', 'Quel temps fait-il ?', 'Il fait chaud.', ['Il fait froid.', 'Il neige.'], 'Il fait chaud: hace calor.', '🥵'],
        ['💨 Los árboles se mueven mucho.', 'Quel temps fait-il ?', 'Il y a du vent.', ['Il y a du soleil.', 'Il pleut.'], 'Il y a du vent: hace viento.', '💨']
      ]],
      'Je vais à la plage': ['Conjuga aller y di adónde vas.', [
        ['Je ___ à la plage.', 'Elige la forma.', 'vais', ['va', 'allons'], 'Je vais.', '🏖️'],
        ['Tu ___ à la montagne ?', 'Elige la forma.', 'vas', ['vais', 'va'], 'Tu vas.', '⛰️'],
        ['Elle ___ à la piscine.', 'Elige la forma.', 'va', ['vas', 'vont'], 'Elle va.', '🏊'],
        ['Nous ___ à la mer.', 'Elige la forma.', 'allons', ['allez', 'vont'], 'Nous allons.', '🌊'],
        ['Quieres decir «Voy al camping».', 'Elige la frase.', 'Je vais au camping.', ['Je vais à le camping.', 'Je va au camping.'], 'À + le = au.', '⛺'],
        ['Les vacances d’été, c’est en…', 'Elige la estación.', 'été', ['hiver', 'automne'], 'L’été: el verano.', '☀️']
      ]]
    }
  })
]

courses[6] = [
  frenchTopic(6, 1, 'Mes activités !', 'La hora, los números hasta 60 y el tiempo libre · le futur proche · faire / jouer', {
    theory: [
      ['L’heure', 'Quelle heure est-il ? Il est huit heures. Il est huit heures et demie. Il est huit heures et quart. Il est neuf heures moins le quart.'],
      ['Les loisirs', 'Faire du vélo, faire de la natation, jouer au foot, jouer du piano, jouer aux jeux vidéo, lire, dessiner.'],
      ['Le futur proche', 'aller + infinitivo: Je vais jouer au tennis. Demain, nous allons faire du vélo.']
    ],
    vocabulary: [
      ['Les loisirs', [['Faire du vélo', 'montar en bici', '🚲'], ['Faire de la natation', 'hacer natación', '🏊'], ['Jouer au foot', 'jugar al fútbol', '⚽'], ['Jouer du piano', 'tocar el piano', '🎹'], ['Lire', 'leer', '📖'], ['Dessiner', 'dibujar', '🎨']]],
      ['Les matières', [['Les maths', 'las matemáticas', '➗'], ['Les sciences', 'las ciencias', '🔬'], ['La musique', 'la música', '🎵'], ['L’anglais', 'el inglés', '🇬🇧']]]
    ],
    grammar: [
      ['jouer au / jouer du', 'Jouer à + deporte o juego; jouer de + instrumento.', 'Je joue au foot. Je joue du piano.'],
      ['Le futur proche', 'Aller conjugado + infinitivo para planes.', 'Samedi, je vais faire du vélo.']
    ],
    games: {
      'Quelle heure est-il ?': ['Lee la hora en francés.', [
        ['🕗 8:00', 'Quelle heure est-il ?', 'Il est huit heures.', ['Il est huit heures et demie.', 'Il est sept heures.'], 'Hora en punto: … heures.', '🕗'],
        ['🕣 8:30', 'Quelle heure est-il ?', 'Il est huit heures et demie.', ['Il est huit heures et quart.', 'Il est neuf heures.'], 'Y media: et demie.', '🕣'],
        ['🕒 3:15', 'Quelle heure est-il ?', 'Il est trois heures et quart.', ['Il est trois heures moins le quart.', 'Il est quatre heures.'], 'Y cuarto: et quart.', '🕒'],
        ['🕘 8:45', 'Quelle heure est-il ?', 'Il est neuf heures moins le quart.', ['Il est huit heures et quart.', 'Il est neuf heures.'], 'Menos cuarto: … moins le quart.', '🕘'],
        ['¿Cómo se dice 40?', 'Elige el número.', 'quarante', ['quatorze', 'cinquante'], 'Quarante = 40.', '4️⃣'],
        ['¿Cómo se dice 60?', 'Elige el número.', 'soixante', ['seize', 'cinquante'], 'Soixante = 60.', '6️⃣']
      ]],
      'Mes loisirs': ['Elige la actividad de tiempo libre.', [
        ['Pedaleas por el parque.', 'Qu’est-ce que tu fais ?', 'Je fais du vélo.', ['Je joue du vélo.', 'Je fais de la natation.'], 'Faire du vélo.', '🚲'],
        ['Tocas un instrumento de teclas.', 'Qu’est-ce que tu fais ?', 'Je joue du piano.', ['Je joue au piano.', 'Je fais du piano.'], 'Instrumentos: jouer du…', '🎹'],
        ['Juegas con un balón y una portería.', 'Qu’est-ce que tu fais ?', 'Je joue au foot.', ['Je joue du foot.', 'Je fais au foot.'], 'Deportes de equipo: jouer au…', '⚽'],
        ['Nadas en la piscina.', 'Qu’est-ce que tu fais ?', 'Je fais de la natation.', ['Je joue de la natation.', 'Je fais du vélo.'], 'Faire de la natation.', '🏊'],
        ['Usas lápices de colores.', 'Qu’est-ce que tu fais ?', 'Je dessine.', ['Je lis.', 'Je chante.'], 'Dessiner: dibujar.', '🎨'],
        ['Una vez a la semana.', '¿Cómo se dice?', 'une fois par semaine', ['tous les jours', 'jamais'], 'Une fois par semaine: una vez por semana.', '📅']
      ]],
      'Demain, je vais…': ['Habla de planes con el futuro próximo.', [
        ['Mañana voy a jugar al tenis.', 'Elige la frase.', 'Demain, je vais jouer au tennis.', ['Demain, je joue au tennis hier.', 'Demain, je vais joue au tennis.'], 'Aller + infinitivo.', '🎾'],
        ['Nous ___ faire du vélo.', 'Elige la forma.', 'allons', ['allez', 'vont'], 'Nous allons.', '🚲'],
        ['Elle va ___ un livre.', 'Elige la forma.', 'lire', ['lit', 'lis'], 'Tras aller, el verbo en infinitivo.', '📖'],
        ['Ils ___ regarder un film.', 'Elige la forma.', 'vont', ['va', 'allons'], 'Ils vont.', '🎬'],
        ['Tu vas ___ du piano ?', 'Elige la forma.', 'jouer', ['joues', 'joué'], 'Infinitivo: jouer.', '🎹'],
        ['¿Qué significa «Je vais nager»?', 'Elige la traducción.', 'Voy a nadar.', ['Fui a nadar.', 'Nado siempre.'], 'Futuro próximo: voy a…', '🏊']
      ]]
    }
  }),
  frenchTopic(6, 2, 'Supermax !', 'El cuerpo, los deportes y las sensaciones · l’impératif · avoir mal / froid / chaud', {
    theory: [
      ['Le corps', 'La tête (cabeza), le bras (brazo), la main (mano), la jambe (pierna), le pied (pie), le ventre (barriga), le dos (espalda), les yeux, le nez, la bouche.'],
      ['L’impératif', 'Para dar órdenes: Lève le bras ! Touche ton nez ! Saute ! Cours ! Levez la main !'],
      ['Les sensations', 'J’ai mal à la tête (me duele la cabeza), j’ai mal au ventre, j’ai froid, j’ai chaud, j’ai faim, j’ai soif.']
    ],
    vocabulary: [
      ['Le corps', [['La tête', 'la cabeza', '🗣️'], ['Le bras', 'el brazo', '💪'], ['La main', 'la mano', '✋'], ['La jambe', 'la pierna', '🦵'], ['Le pied', 'el pie', '🦶'], ['Le ventre', 'la barriga', '🫃'], ['Le nez', 'la nariz', '👃'], ['La bouche', 'la boca', '👄']]]
    ],
    grammar: [
      ['L’impératif', 'Verbos en -er: quita la -s de tu (tu lèves → lève). Con vous: levez.', 'Lève la main ! Sautez !'],
      ['avoir mal au / à la / aux', 'Para decir qué te duele: au (masculino), à la (femenino), aux (plural).', 'J’ai mal au pied. J’ai mal à la tête. J’ai mal aux yeux.']
    ],
    games: {
      'Le corps humain': ['Reconoce las partes del cuerpo.', [
        ['Con ella escribes y saludas.', 'C’est…', 'la main', ['le pied', 'la jambe'], 'La main: la mano.', '✋'],
        ['Con ella hueles las flores.', 'C’est…', 'le nez', ['la bouche', 'la tête'], 'Le nez: la nariz.', '👃'],
        ['Llevas un zapato en él.', 'C’est…', 'le pied', ['le bras', 'la main'], 'Le pied: el pie.', '🦶'],
        ['Está entre el hombro y la mano.', 'C’est…', 'le bras', ['la jambe', 'le dos'], 'Le bras: el brazo.', '💪'],
        ['Con ella comes y hablas.', 'C’est…', 'la bouche', ['le nez', 'le ventre'], 'La bouche: la boca.', '👄'],
        ['Llevas la mochila sobre él.', 'C’est…', 'le dos', ['le ventre', 'le pied'], 'Le dos: la espalda.', '🎒']
      ]],
      'Jacques a dit': ['Da órdenes con el imperativo.', [
        ['Pide a un amigo que salte.', 'Elige la orden.', 'Saute !', ['Sauter !', 'Tu sautes ?'], 'Imperativo con tu: saute.', '🦘'],
        ['Pide a la clase que levante la mano.', 'Elige la orden.', 'Levez la main !', ['Lève la main !', 'Lever la main !'], 'A varios: levez.', '✋'],
        ['Pide a un amigo que toque su nariz.', 'Elige la orden.', 'Touche ton nez !', ['Touches ton nez !', 'Toucher ton nez !'], 'Tu touches → touche (sin -s).', '👃'],
        ['Pide a un amigo que corra.', 'Elige la orden.', 'Cours !', ['Courir !', 'Tu cours ?'], 'Imperativo de courir: cours.', '🏃'],
        ['Pide a la clase que no hable.', 'Elige la orden.', 'Ne parlez pas !', ['Parlez pas ne !', 'Ne parler pas !'], 'Negativo: ne + verbo + pas.', '🤫'],
        ['¿Qué significa «Ferme les yeux !»?', 'Elige la traducción.', '¡Cierra los ojos!', ['¡Abre los ojos!', '¡Mira!'], 'Fermer: cerrar.', '😌']
      ]],
      'J’ai mal !': ['Expresa dolores y sensaciones.', [
        ['Te duele la cabeza.', 'Elige la frase.', 'J’ai mal à la tête.', ['J’ai mal au tête.', 'Je suis mal à la tête.'], 'Tête es femenino: à la.', '🤕'],
        ['Te duele la barriga.', 'Elige la frase.', 'J’ai mal au ventre.', ['J’ai mal à la ventre.', 'J’ai mal aux ventre.'], 'Ventre es masculino: au.', '🫃'],
        ['Te duelen los ojos.', 'Elige la frase.', 'J’ai mal aux yeux.', ['J’ai mal au yeux.', 'J’ai mal à les yeux.'], 'Plural: aux.', '👁️'],
        ['Hace mucho frío y tiemblas.', 'Elige la frase.', 'J’ai froid.', ['Je suis froid.', 'J’ai chaud.'], 'Sensaciones con avoir: j’ai froid.', '🥶'],
        ['Acabas de correr y quieres agua.', 'Elige la frase.', 'J’ai soif.', ['J’ai faim.', 'Je suis soif.'], 'Avoir soif: tener sed.', '💧'],
        ['Te duele el pie.', 'Elige la frase.', 'J’ai mal au pied.', ['J’ai mal à la pied.', 'J’ai mal aux pied.'], 'Pied es masculino: au.', '🦶']
      ]]
    }
  }),
  frenchTopic(6, 3, 'J’ai faim !', 'Los alimentos y la cantidad · du, de la, des · manger, boire · il faut', {
    theory: [
      ['Les aliments', 'Le pain (pan), le fromage (queso), la viande (carne), le poisson (pescado), les légumes (verduras), les fruits, le lait (leche), l’eau (agua), les bonbons (golosinas).'],
      ['du, de la, des', 'Para una cantidad indeterminada: du pain, de la viande, de l’eau, des fruits. En negativa: pas de.'],
      ['La santé', 'Il faut manger des fruits (hay que comer fruta). Il ne faut pas manger trop de bonbons. Beaucoup de, pas assez de, trop de.']
    ],
    vocabulary: [
      ['Les aliments', [['Le pain', 'el pan', '🍞'], ['Le fromage', 'el queso', '🧀'], ['La viande', 'la carne', '🥩'], ['Le poisson', 'el pescado', '🐟'], ['Les légumes', 'las verduras', '🥦'], ['Les fruits', 'la fruta', '🍎'], ['Le lait', 'la leche', '🥛'], ['L’eau', 'el agua', '💧']]]
    ],
    grammar: [
      ['du, de la, de l’, des', 'Partitivos: du (masculino), de la (femenino), de l’ (vocal), des (plural).', 'Je mange du pain, de la viande et des fruits.'],
      ['manger, boire, prendre', 'Je mange, je bois, je prends. En negativa: je ne mange pas de viande.', 'Je bois de l’eau. Je ne bois pas de lait.']
    ],
    games: {
      'Au marché': ['Reconoce los alimentos.', [
        ['Se hace con leche y es amarillo.', 'C’est…', 'le fromage', ['le pain', 'le poisson'], 'Le fromage: el queso.', '🧀'],
        ['Nada en el mar y lo comemos.', 'C’est…', 'le poisson', ['la viande', 'le lait'], 'Le poisson: el pescado.', '🐟'],
        ['Lo compras en la panadería.', 'C’est…', 'le pain', ['le fromage', 'les fruits'], 'Le pain: el pan.', '🍞'],
        ['Brócoli, zanahorias y lechugas.', 'Ce sont…', 'les légumes', ['les fruits', 'les bonbons'], 'Les légumes: las verduras.', '🥦'],
        ['La bebes cuando tienes sed.', 'C’est…', 'l’eau', ['le lait', 'la viande'], 'L’eau: el agua.', '💧'],
        ['Manzanas, plátanos y peras.', 'Ce sont…', 'les fruits', ['les légumes', 'les bonbons'], 'Les fruits: la fruta.', '🍎']
      ]],
      'Du, de la, des': ['Elige el partitivo correcto.', [
        ['Je mange ___ pain.', 'Elige la palabra.', 'du', ['de la', 'des'], 'Pain es masculino: du.', '🍞'],
        ['Je mange ___ viande.', 'Elige la palabra.', 'de la', ['du', 'des'], 'Viande es femenino: de la.', '🥩'],
        ['Je bois ___ eau.', 'Elige la palabra.', 'de l’', ['du', 'de la'], 'Delante de vocal: de l’.', '💧'],
        ['Je mange ___ fruits.', 'Elige la palabra.', 'des', ['du', 'de la'], 'Plural: des.', '🍎'],
        ['Je ne mange pas ___ poisson.', 'Elige la palabra.', 'de', ['du', 'des'], 'En negativa: pas de.', '🐟'],
        ['Tu bois ___ lait ?', 'Elige la palabra.', 'du', ['de la', 'des'], 'Lait es masculino: du.', '🥛']
      ]],
      'Bon pour la santé': ['Decide qué es bueno para la salud.', [
        ['Comer fruta y verdura cada día.', '¿Es saludable?', 'Il faut le faire.', ['Il ne faut pas le faire.', 'Ça ne change rien.'], 'Il faut: hay que.', '🥦'],
        ['Comer muchas golosinas.', '¿Es saludable?', 'Il ne faut pas manger trop de bonbons.', ['Il faut manger beaucoup de bonbons.', 'Il faut manger des bonbons tous les jours.'], 'Trop de: demasiado.', '🍬'],
        ['Beber agua cuando haces deporte.', '¿Es saludable?', 'Il faut boire de l’eau.', ['Il ne faut pas boire d’eau.', 'Il faut boire du soda.'], 'Hay que hidratarse.', '💧'],
        ['Je ___ de l’eau.', 'Elige la forma de boire.', 'bois', ['boit', 'boivent'], 'Je bois.', '🥛'],
        ['Nous ___ du poisson le vendredi.', 'Elige la forma de manger.', 'mangeons', ['mangez', 'mange'], 'Nous mangeons (con e).', '🐟'],
        ['¿Qué significa «pas assez de»?', 'Elige la traducción.', 'no suficiente', ['demasiado', 'mucho'], 'Pas assez de: no suficiente.', '⚖️']
      ]]
    }
  }),
  frenchTopic(6, 4, 'Mes petites habitudes !', 'La rutina diaria y las tareas de casa · verbos pronominales · mettre', {
    theory: [
      ['La routine', 'Se réveiller (despertarse), se lever (levantarse), se laver (lavarse), s’habiller (vestirse), se brosser les dents (cepillarse los dientes), se coiffer (peinarse), se coucher (acostarse).'],
      ['Les tâches ménagères', 'Faire son lit (hacer la cama), mettre la table (poner la mesa), ranger sa chambre (ordenar el cuarto), faire la vaisselle (fregar), sortir la poubelle (sacar la basura).'],
      ['Les verbes pronominaux', 'Je me lève, tu te lèves, il / elle se lève, nous nous levons, vous vous levez, ils / elles se lèvent.']
    ],
    vocabulary: [
      ['La routine', [['Se réveiller', 'despertarse', '⏰'], ['Se lever', 'levantarse', '🛏️'], ['S’habiller', 'vestirse', '👕'], ['Se brosser les dents', 'cepillarse los dientes', '🪥'], ['Se coiffer', 'peinarse', '💇'], ['Se coucher', 'acostarse', '😴']]],
      ['À la maison', [['Mettre la table', 'poner la mesa', '🍽️'], ['Faire son lit', 'hacer la cama', '🛏️'], ['Ranger sa chambre', 'ordenar el cuarto', '🧸'], ['Faire la vaisselle', 'fregar los platos', '🧼']]]
    ],
    grammar: [
      ['Verbes pronominaux', 'Llevan me, te, se, nous, vous, se delante del verbo.', 'Je me lave. Elle se coiffe. Nous nous couchons à neuf heures.'],
      ['mettre', 'Je mets, tu mets, il met, nous mettons, vous mettez, ils mettent.', 'Je mets la table tous les soirs.']
    ],
    games: {
      'Ma routine': ['Reconoce cada paso de la rutina.', [
        ['Suena el despertador y abres los ojos.', 'Qu’est-ce que tu fais ?', 'Je me réveille.', ['Je me couche.', 'Je me coiffe.'], 'Se réveiller: despertarse.', '⏰'],
        ['Te pones el uniforme.', 'Qu’est-ce que tu fais ?', 'Je m’habille.', ['Je me lave.', 'Je me lève.'], 'S’habiller: vestirse.', '👕'],
        ['Usas el cepillo y la pasta.', 'Qu’est-ce que tu fais ?', 'Je me brosse les dents.', ['Je me coiffe.', 'Je m’habille.'], 'Se brosser les dents.', '🪥'],
        ['Usas el peine.', 'Qu’est-ce que tu fais ?', 'Je me coiffe.', ['Je me réveille.', 'Je me lave.'], 'Se coiffer: peinarse.', '💇'],
        ['Es de noche y te metes en la cama.', 'Qu’est-ce que tu fais ?', 'Je me couche.', ['Je me lève.', 'Je m’habille.'], 'Se coucher: acostarse.', '😴'],
        ['Sales de la cama.', 'Qu’est-ce que tu fais ?', 'Je me lève.', ['Je me couche.', 'Je me brosse les dents.'], 'Se lever: levantarse.', '🛏️']
      ]],
      'Je me lève, tu te lèves': ['Conjuga los verbos pronominales.', [
        ['Je ___ lave.', 'Elige el pronombre.', 'me', ['te', 'se'], 'Je me…', '🧼'],
        ['Tu ___ coiffes.', 'Elige el pronombre.', 'te', ['me', 'se'], 'Tu te…', '💇'],
        ['Elle ___ réveille à sept heures.', 'Elige el pronombre.', 'se', ['te', 'nous'], 'Il / elle se…', '⏰'],
        ['Nous ___ couchons tôt.', 'Elige el pronombre.', 'nous', ['vous', 'se'], 'Nous nous…', '😴'],
        ['Vous ___ habillez.', 'Elige el pronombre.', 'vous', ['nous', 'se'], 'Vous vous…', '👕'],
        ['Ils ___ lèvent tard le dimanche.', 'Elige el pronombre.', 'se', ['nous', 'te'], 'Ils / elles se…', '🛏️']
      ]],
      'J’aide à la maison': ['Reconoce las tareas de casa.', [
        ['Colocas platos, vasos y cubiertos.', 'Qu’est-ce que tu fais ?', 'Je mets la table.', ['Je fais la vaisselle.', 'Je range ma chambre.'], 'Mettre la table: poner la mesa.', '🍽️'],
        ['Lavas los platos sucios.', 'Qu’est-ce que tu fais ?', 'Je fais la vaisselle.', ['Je fais mon lit.', 'Je mets la table.'], 'Faire la vaisselle: fregar.', '🧼'],
        ['Guardas los juguetes en su sitio.', 'Qu’est-ce que tu fais ?', 'Je range ma chambre.', ['Je sors la poubelle.', 'Je me coiffe.'], 'Ranger sa chambre: ordenar el cuarto.', '🧸'],
        ['Estiras las sábanas por la mañana.', 'Qu’est-ce que tu fais ?', 'Je fais mon lit.', ['Je me couche.', 'Je fais la vaisselle.'], 'Faire son lit: hacer la cama.', '🛏️'],
        ['Llevas la bolsa de basura al contenedor.', 'Qu’est-ce que tu fais ?', 'Je sors la poubelle.', ['Je mets la table.', 'Je range ma chambre.'], 'Sortir la poubelle.', '🗑️'],
        ['Nous ___ la table.', 'Elige la forma de mettre.', 'mettons', ['mettez', 'met'], 'Nous mettons.', '🍽️']
      ]]
    }
  }),
  frenchTopic(6, 5, 'Bienvenue dans ma ville !', 'Los lugares de la ciudad, preguntar el camino y los animales salvajes · ce, cet, cette, ces · ordinales', {
    theory: [
      ['La ville', 'La boulangerie (panadería), la pharmacie, la poste, la gare (estación), le musée, le parc, la bibliothèque, le zoo, l’hôpital.'],
      ['Demander son chemin', 'Pour aller à la gare, s’il vous plaît ? Va tout droit (todo recto), tourne à gauche (gira a la izquierda), tourne à droite, prends la première rue.'],
      ['ce, cet, cette, ces', 'Demostrativos: ce musée, cet hôpital, cette rue, ces animaux.']
    ],
    vocabulary: [
      ['La ville', [['La boulangerie', 'la panadería', '🥖'], ['La pharmacie', 'la farmacia', '💊'], ['La gare', 'la estación', '🚉'], ['Le musée', 'el museo', '🏛️'], ['La bibliothèque', 'la biblioteca', '📚'], ['Le zoo', 'el zoo', '🦁']]],
      ['Les animaux sauvages', [['Le lion', 'el león', '🦁'], ['L’éléphant', 'el elefante', '🐘'], ['La girafe', 'la jirafa', '🦒'], ['Le singe', 'el mono', '🐒']]]
    ],
    grammar: [
      ['aller au / à la / aux', 'À + le = au; à + les = aux.', 'Je vais au musée, à la gare et aux magasins.'],
      ['Impératif pour le chemin', 'Tourne à gauche ! Ne traverse pas ici !', 'Va tout droit, puis tourne à droite.']
    ],
    games: {
      'En ville': ['Reconoce los lugares de la ciudad.', [
        ['Compras pan y cruasanes.', 'C’est…', 'la boulangerie', ['la pharmacie', 'la poste'], 'La boulangerie: la panadería.', '🥖'],
        ['Compras medicinas.', 'C’est…', 'la pharmacie', ['la gare', 'le musée'], 'La pharmacie: la farmacia.', '💊'],
        ['Coges el tren.', 'C’est…', 'la gare', ['la poste', 'le zoo'], 'La gare: la estación.', '🚉'],
        ['Ves cuadros y esculturas.', 'C’est…', 'le musée', ['la bibliothèque', 'la boulangerie'], 'Le musée: el museo.', '🏛️'],
        ['Tomas libros prestados.', 'C’est…', 'la bibliothèque', ['la librairie', 'la poste'], 'La bibliothèque: la biblioteca.', '📚'],
        ['Envías una carta.', 'C’est…', 'la poste', ['la gare', 'la pharmacie'], 'La poste: correos.', '📮']
      ]],
      'Tourne à gauche !': ['Pregunta y explica el camino.', [
        ['Quieres preguntar cómo ir a la estación.', 'Elige la pregunta.', 'Pour aller à la gare, s’il vous plaît ?', ['Où es la gare ?', 'C’est la gare ?'], 'Fórmula educada para preguntar el camino.', '🚉'],
        ['⬅️', '¿Qué indicación es?', 'Tourne à gauche.', ['Tourne à droite.', 'Va tout droit.'], 'À gauche: a la izquierda.', '⬅️'],
        ['➡️', '¿Qué indicación es?', 'Tourne à droite.', ['Tourne à gauche.', 'Va tout droit.'], 'À droite: a la derecha.', '➡️'],
        ['⬆️', '¿Qué indicación es?', 'Va tout droit.', ['Tourne à droite.', 'Traverse.'], 'Tout droit: todo recto.', '⬆️'],
        ['Coge la primera calle.', 'Elige la frase.', 'Prends la première rue.', ['Prends la deuxième rue.', 'Prends la premier rue.'], 'Première: primera.', '1️⃣'],
        ['¿Cómo se dice «la tercera»?', 'Elige el ordinal.', 'la troisième', ['la trois', 'la deuxième'], 'Ordinales con -ième: troisième.', '3️⃣']
      ]],
      'Au zoo': ['Animales salvajes y demostrativos.', [
        ['Tiene el cuello más largo de todos.', 'C’est…', 'la girafe', ['le lion', 'le singe'], 'La girafe: la jirafa.', '🦒'],
        ['Tiene trompa y orejas grandes.', 'C’est…', 'l’éléphant', ['la girafe', 'le singe'], 'L’éléphant: el elefante.', '🐘'],
        ['Es el rey de la selva.', 'C’est…', 'le lion', ['le singe', 'l’éléphant'], 'Le lion: el león.', '🦁'],
        ['___ singe est drôle.', 'Elige el demostrativo.', 'Ce', ['Cette', 'Cet'], 'Masculino con consonante: ce.', '🐒'],
        ['___ éléphant est énorme.', 'Elige el demostrativo.', 'Cet', ['Ce', 'Cette'], 'Masculino con vocal: cet.', '🐘'],
        ['___ girafes sont grandes.', 'Elige el demostrativo.', 'Ces', ['Cette', 'Ce'], 'Plural: ces.', '🦒']
      ]]
    }
  }),
  frenchTopic(6, 6, 'Dans mon armoire !', 'La ropa, las tiendas y los números hasta 100 · je voudrais · Combien ça coûte ?', {
    theory: [
      ['Les vêtements', 'Un pantalon, une jupe (falda), une robe (vestido), un tee-shirt, un pull (jersey), une chemise (camisa), un manteau (abrigo), des chaussures (zapatos), une casquette (gorra).'],
      ['Au magasin', 'Je voudrais un pull, s’il vous plaît. Combien ça coûte ? Ça coûte vingt euros. J’ai besoin d’un manteau.'],
      ['Les adjectifs', 'Concuerdan en género y número: un pull vert, une jupe verte, des chaussures vertes.']
    ],
    vocabulary: [
      ['Les vêtements', [['Un pantalon', 'un pantalón', '👖'], ['Une jupe', 'una falda', '👗'], ['Un tee-shirt', 'una camiseta', '👕'], ['Un pull', 'un jersey', '🧶'], ['Un manteau', 'un abrigo', '🧥'], ['Des chaussures', 'unos zapatos', '👟'], ['Une casquette', 'una gorra', '🧢'], ['Une écharpe', 'una bufanda', '🧣']]]
    ],
    grammar: [
      ['Je voudrais…', 'Para pedir algo con educación en una tienda.', 'Je voudrais une casquette, s’il vous plaît.'],
      ['Combien ça coûte ?', 'Para preguntar el precio. Respuesta: Ça coûte… / Ça fait…', 'Combien ça coûte ? Ça coûte quinze euros.']
    ],
    games: {
      'Qu’est-ce que tu portes ?': ['Reconoce las prendas de ropa.', [
        ['Te lo pones en invierno encima de todo.', 'C’est…', 'un manteau', ['un tee-shirt', 'une jupe'], 'Un manteau: un abrigo.', '🧥'],
        ['Te la pones alrededor del cuello cuando hace frío.', 'C’est…', 'une écharpe', ['une casquette', 'une robe'], 'Une écharpe: una bufanda.', '🧣'],
        ['Protege tu cabeza del sol.', 'C’est…', 'une casquette', ['un pull', 'des chaussures'], 'Une casquette: una gorra.', '🧢'],
        ['Los llevas en los pies.', 'Ce sont…', 'des chaussures', ['des pantalons', 'des pulls'], 'Des chaussures: zapatos.', '👟'],
        ['Una prenda de manga corta para el verano.', 'C’est…', 'un tee-shirt', ['un manteau', 'une écharpe'], 'Un tee-shirt: una camiseta.', '👕'],
        ['Una prenda de lana con mangas largas.', 'C’est…', 'un pull', ['une jupe', 'une casquette'], 'Un pull: un jersey.', '🧶']
      ]],
      'Au magasin': ['Compra en una tienda.', [
        ['Quieres pedir un jersey con educación.', 'Elige la frase.', 'Je voudrais un pull, s’il vous plaît.', ['Je veux pull !', 'Donne pull !'], 'Je voudrais: quisiera.', '🧶'],
        ['Quieres saber el precio.', 'Elige la pregunta.', 'Combien ça coûte ?', ['Quelle heure est-il ?', 'Où est le pull ?'], 'Combien ça coûte ? = ¿Cuánto cuesta?', '💶'],
        ['¿Cómo se dice 70?', 'Elige el número.', 'soixante-dix', ['septante', 'soixante'], 'En Francia: soixante-dix.', '7️⃣'],
        ['¿Cómo se dice 80?', 'Elige el número.', 'quatre-vingts', ['huitante', 'soixante-dix'], 'Ochenta: quatre-vingts (cuatro veintes).', '8️⃣'],
        ['¿Cómo se dice 100?', 'Elige el número.', 'cent', ['mille', 'dix'], 'Cent = 100.', '💯'],
        ['Necesitas un abrigo.', 'Elige la frase.', 'J’ai besoin d’un manteau.', ['Je suis besoin d’un manteau.', 'J’ai besoin un manteau.'], 'Avoir besoin de: necesitar.', '🧥']
      ]],
      'Un pull vert': ['Concordancia de los adjetivos.', [
        ['un pull ___ (verde)', 'Elige el adjetivo.', 'vert', ['verte', 'verts'], 'Masculino singular: vert.', '🧶'],
        ['une jupe ___ (verde)', 'Elige el adjetivo.', 'verte', ['vert', 'verts'], 'Femenino: + e.', '👗'],
        ['des chaussures ___ (negro)', 'Elige el adjetivo.', 'noires', ['noir', 'noire'], 'Femenino plural: + es.', '👟'],
        ['des pantalons ___ (azul)', 'Elige el adjetivo.', 'bleus', ['bleu', 'bleues'], 'Masculino plural: + s.', '👖'],
        ['une robe ___ (rojo)', 'Elige el adjetivo.', 'rouge', ['rougee', 'rouges'], 'Rouge ya termina en -e: no cambia.', '👗'],
        ['un manteau ___ (blanco)', 'Elige el adjetivo.', 'blanc', ['blanche', 'blancs'], 'Masculino: blanc. Femenino: blanche.', '🧥']
      ]]
    }
  })
]
