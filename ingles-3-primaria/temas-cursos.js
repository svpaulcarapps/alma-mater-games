// Temas de Inglés de 3.º (unidades 4-6), 4.º, 5.º y 6.º de Primaria.
// Siguen el índice de Open Up 3, 4, 5 y 6 (Oxford). Cada tema es una sección, igual que 3.º.
// Formato de cada reto: [texto, pregunta, respuesta correcta, [distractores], explicación, dibujo]
const englishTopic = (course, number, title, description, data) => {
  const activities = {'Teoría': [], 'Word Hangman': []}
  let icon = 0
  for (const [name, [summary, rows]] of Object.entries(data.games)) {
    const route = 'ingles-' + course + '-' + number + '-' + (icon + 1)
    gameCatalog[name] ??= [route, [0, 1, 2, 3, 4, 5, 6, 7][(number + icon) % 8], summary, null, 6]
    activities[name] = rows.map(([text, question, answer, wrong, explanation, picture]) =>
      [text, question, [answer, ...wrong], explanation, picture])
    icon++
  }
  return {title: number + '. ' + title, description, theory: data.theory, vocabulary: data.vocabulary, grammar: data.grammar, activities}
}

const englishMoreUnits3 = [
  englishTopic(3, 4, 'Fun', 'Actividades de ocio y momentos de la semana · I play… / Do you…? Yes, I do.', {
    theory: [
      ['Free time', 'Play football (jugar al fútbol), ride a bike (montar en bici), read comics (leer cómics), watch TV (ver la tele), go swimming (ir a nadar).'],
      ['When?', 'In the morning, in the afternoon, in the evening, at the weekend, on Monday…'],
      ['Present simple', 'I play tennis on Saturday. I don’t watch TV in the morning. Do you read comics? Yes, I do. / No, I don’t.']
    ],
    vocabulary: [
      ['Free time', [['Play football', 'jugar al fútbol', '⚽'], ['Ride a bike', 'montar en bici', '🚲'], ['Read comics', 'leer cómics', '📖'], ['Watch TV', 'ver la tele', '📺'], ['Go swimming', 'ir a nadar', '🏊'], ['Play the piano', 'tocar el piano', '🎹']]],
      ['Time', [['Morning', 'mañana', '🌅'], ['Afternoon', 'tarde', '🌤️'], ['Evening', 'tarde-noche', '🌙'], ['Weekend', 'fin de semana', '🎉']]]
    ],
    grammar: [
      ['I play / I don’t play', 'Para decir lo que haces normalmente usa el verbo tal cual. Para negar, don’t.', 'I play football. / I don’t watch TV.'],
      ['Do you…?', 'Pregunta con Do al principio y responde con do o don’t.', 'Do you ride a bike? Yes, I do. / No, I don’t.']
    ],
    games: {
      'What do you do?': ['Relaciona cada actividad con su nombre en inglés.', [
        ['You kick a ball with your friends.', 'What do you do?', 'Play football', ['Read comics', 'Watch TV'], 'Play football: jugar al fútbol.', '⚽'],
        ['You sit down and look at pictures and words in a book.', 'What do you do?', 'Read comics', ['Go swimming', 'Ride a bike'], 'Read comics: leer cómics.', '📖'],
        ['You go to the pool.', 'What do you do?', 'Go swimming', ['Play the piano', 'Watch TV'], 'Go swimming: ir a nadar.', '🏊'],
        ['You use two wheels and pedals.', 'What do you do?', 'Ride a bike', ['Play football', 'Read comics'], 'Ride a bike: montar en bici.', '🚲'],
        ['You press black and white keys.', 'What do you do?', 'Play the piano', ['Go swimming', 'Ride a bike'], 'Play the piano: tocar el piano.', '🎹'],
        ['You sit on the sofa and look at a screen.', 'What do you do?', 'Watch TV', ['Play football', 'Play the piano'], 'Watch TV: ver la tele.', '📺']
      ]],
      'Do or don’t?': ['Completa frases en afirmativa, negativa y pregunta.', [
        ['I ___ football on Saturday. (sí)', 'Choose the word.', 'play', ['don’t play', 'plays'], 'Con I, el verbo va sin cambios: I play.', '⚽'],
        ['I ___ TV in the morning. (no)', 'Choose the words.', 'don’t watch', ['watch', 'doesn’t watch'], 'Para negar con I usamos don’t.', '📺'],
        ['___ you ride a bike?', 'Choose the word.', 'Do', ['Are', 'Is'], 'Las preguntas en presente empiezan con Do.', '🚲'],
        ['Do you go swimming? (sí)', 'Choose the answer.', 'Yes, I do.', ['Yes, I am.', 'Yes, I can.'], 'Respondemos con la misma palabra: do.', '🏊'],
        ['Do you read comics? (no)', 'Choose the answer.', 'No, I don’t.', ['No, I not.', 'No, I isn’t.'], 'La respuesta negativa es No, I don’t.', '📖'],
        ['We ___ the piano in the evening. (no)', 'Choose the words.', 'don’t play', ['not play', 'doesn’t play'], 'Con we también usamos don’t.', '🎹']
      ]],
      'Times of the day': ['Elige el momento del día o de la semana.', [
        ['The sun comes up and you have breakfast.', 'When is it?', 'In the morning', ['In the evening', 'At the weekend'], 'Morning: la mañana.', '🌅'],
        ['Saturday and Sunday.', 'What is it?', 'The weekend', ['The morning', 'Monday'], 'Weekend: el fin de semana.', '🎉'],
        ['You have lunch and then go to the park.', 'When is it?', 'In the afternoon', ['In the morning', 'At night'], 'Afternoon: la tarde, después de comer.', '🌤️'],
        ['It is dark and you have dinner.', 'When is it?', 'In the evening', ['In the morning', 'In the afternoon'], 'Evening: la última parte del día.', '🌙'],
        ['The day after Sunday.', 'What day is it?', 'Monday', ['Friday', 'Saturday'], 'Monday es lunes.', '📅'],
        ['The day before Saturday.', 'What day is it?', 'Friday', ['Tuesday', 'Sunday'], 'Friday es viernes.', '📅']
      ]]
    }
  }),
  englishTopic(3, 5, 'Food', 'Comida y sabores · He likes… / She doesn’t like… · some / any', {
    theory: [
      ['Food', 'Cheese (queso), bread (pan), fruit (fruta), chocolate, lemons (limones), crisps (patatas fritas de bolsa), olives (aceitunas).'],
      ['Tastes', 'Sweet (dulce), sour (ácido), salty (salado), spicy (picante).'],
      ['He / She', 'Con he y she el verbo lleva -s: She likes olives. He doesn’t like lemons. Does she like cheese? Yes, she does.']
    ],
    vocabulary: [
      ['Food', [['Cheese', 'queso', '🧀'], ['Bread', 'pan', '🍞'], ['Lemon', 'limón', '🍋'], ['Chocolate', 'chocolate', '🍫'], ['Crisps', 'patatas de bolsa', '🥔'], ['Olives', 'aceitunas', '🫒']]],
      ['Tastes', [['Sweet', 'dulce', '🍬'], ['Sour', 'ácido', '🍋'], ['Salty', 'salado', '🧂'], ['Spicy', 'picante', '🌶️']]]
    ],
    grammar: [
      ['He likes / She doesn’t like', 'Con he y she añadimos -s al verbo. Para negar, doesn’t.', 'He likes cheese. / She doesn’t like lemons.'],
      ['Does he…?', 'Pregunta con Does y responde con does o doesn’t.', 'Does she like olives? Yes, she does.'],
      ['some / any', 'Some en frases afirmativas; any en preguntas y negativas.', 'He wants some bread. / Do you want any crisps?']
    ],
    games: {
      'Sweet or sour?': ['Descubre el sabor de cada alimento.', [
        ['Chocolate', 'What does it taste like?', 'Sweet', ['Sour', 'Salty'], 'El chocolate es dulce: sweet.', '🍫'],
        ['A lemon', 'What does it taste like?', 'Sour', ['Sweet', 'Spicy'], 'El limón es ácido: sour.', '🍋'],
        ['Crisps', 'What do they taste like?', 'Salty', ['Sweet', 'Sour'], 'Las patatas de bolsa son saladas: salty.', '🥔'],
        ['A red chilli', 'What does it taste like?', 'Spicy', ['Sweet', 'Sour'], 'La guindilla pica: spicy.', '🌶️'],
        ['Olives', 'What do they taste like?', 'Salty', ['Sweet', 'Spicy'], 'Las aceitunas suelen ser saladas.', '🫒'],
        ['Honey', 'What does it taste like?', 'Sweet', ['Salty', 'Sour'], 'La miel es dulce.', '🍯']
      ]],
      'Likes and dislikes': ['Usa likes y doesn’t like con he y she.', [
        ['Tom 😋 cheese.', 'Choose the sentence.', 'He likes cheese.', ['He like cheese.', 'He don’t like cheese.'], 'Con he añadimos -s: likes.', '🧀'],
        ['Mia 😖 lemons.', 'Choose the sentence.', 'She doesn’t like lemons.', ['She don’t like lemons.', 'She not likes lemons.'], 'Con she negamos con doesn’t.', '🍋'],
        ['___ she like olives?', 'Choose the word.', 'Does', ['Do', 'Is'], 'Con he y she preguntamos con Does.', '🫒'],
        ['Does he like chocolate? (sí)', 'Choose the answer.', 'Yes, he does.', ['Yes, he do.', 'Yes, he likes.'], 'Respuesta corta: Yes, he does.', '🍫'],
        ['Does she like crisps? (no)', 'Choose the answer.', 'No, she doesn’t.', ['No, she don’t.', 'No, she isn’t.'], 'Respuesta corta: No, she doesn’t.', '🥔'],
        ['My brother ___ spicy food.', 'Choose the words.', 'likes', ['like', 'liking'], 'My brother = he, así que likes.', '🌶️']
      ]],
      'Some or any?': ['Elige some o any.', [
        ['He wants ___ bread.', 'Choose the word.', 'some', ['any', 'a'], 'Frase afirmativa: some.', '🍞'],
        ['Do you want ___ cheese?', 'Choose the word.', 'any', ['some', 'an'], 'En preguntas usamos any.', '🧀'],
        ['She doesn’t want ___ olives.', 'Choose the word.', 'any', ['some', 'a'], 'En negativas usamos any.', '🫒'],
        ['I want ___ chocolate, please.', 'Choose the word.', 'some', ['any', 'an'], 'Pedir algo en afirmativa: some.', '🍫'],
        ['Are there ___ lemons?', 'Choose the word.', 'any', ['some', 'a'], 'Pregunta: any.', '🍋'],
        ['We’ve got ___ crisps for the party.', 'Choose the word.', 'some', ['any', 'an'], 'Afirmativa: some.', '🥔']
      ]]
    }
  }),
  englishTopic(3, 6, 'Entertainers', 'Artistas y habilidades · I can… / She can’t… · Can you…?', {
    theory: [
      ['Entertainers', 'Juggler (malabarista), acrobat (acróbata), magician (mago), clown (payaso), dancer (bailarín), singer (cantante).'],
      ['Skills', 'Juggle (hacer malabares), do a handstand (hacer el pino), do magic tricks (hacer trucos de magia), sing, dance.'],
      ['can / can’t', 'Can sirve para decir lo que sabes hacer: I can juggle. She can’t sing. Can you dance? Yes, I can. / No, I can’t.']
    ],
    vocabulary: [
      ['Entertainers', [['Juggler', 'malabarista', '🤹'], ['Acrobat', 'acróbata', '🤸'], ['Magician', 'mago', '🎩'], ['Clown', 'payaso', '🤡'], ['Dancer', 'bailarín', '💃'], ['Singer', 'cantante', '🎤']]]
    ],
    grammar: [
      ['can / can’t', 'Can no cambia con he ni she. Para negar, can’t.', 'He can juggle. / She can’t sing.'],
      ['Can you…?', 'Pon Can al principio y responde con can o can’t.', 'Can you do a handstand? Yes, I can.']
    ],
    games: {
      'Who is it?': ['Adivina el artista por lo que hace.', [
        ['He throws and catches three balls.', 'Who is he?', 'A juggler', ['A singer', 'A clown'], 'Juggler: malabarista.', '🤹'],
        ['She jumps and turns in the air.', 'Who is she?', 'An acrobat', ['A magician', 'A singer'], 'Acrobat: acróbata.', '🤸'],
        ['He takes a rabbit out of a hat.', 'Who is he?', 'A magician', ['A dancer', 'A juggler'], 'Magician: mago.', '🎩'],
        ['He has got a red nose and big shoes.', 'Who is he?', 'A clown', ['An acrobat', 'A singer'], 'Clown: payaso.', '🤡'],
        ['She moves to the music on the stage.', 'Who is she?', 'A dancer', ['A magician', 'A clown'], 'Dancer: bailarina.', '💃'],
        ['He holds a microphone and sings a song.', 'Who is he?', 'A singer', ['A juggler', 'An acrobat'], 'Singer: cantante.', '🎤']
      ]],
      'Can or can’t?': ['Practica can y can’t.', [
        ['Lucy ✅ juggle.', 'Choose the sentence.', 'She can juggle.', ['She cans juggle.', 'She can’t juggle.'], 'Can no lleva -s.', '🤹'],
        ['Max ❌ sing.', 'Choose the sentence.', 'He can’t sing.', ['He don’t can sing.', 'He can sing.'], 'Para negar: can’t.', '🎤'],
        ['___ you dance?', 'Choose the word.', 'Can', ['Do', 'Are'], 'Preguntamos habilidades con Can.', '💃'],
        ['Can you do a handstand? (sí)', 'Choose the answer.', 'Yes, I can.', ['Yes, I do.', 'Yes, I am.'], 'Respuesta corta: Yes, I can.', '🤸'],
        ['Can he do magic tricks? (no)', 'Choose the answer.', 'No, he can’t.', ['No, he doesn’t.', 'No, he isn’t.'], 'Respuesta corta: No, he can’t.', '🎩'],
        ['We ___ ride a unicycle. (no)', 'Choose the word.', 'can’t', ['don’t', 'aren’t'], 'Negativa de can: can’t.', '🎪']
      ]],
      'Circus show': ['Lee y responde sobre el espectáculo.', [
        ['Bea is an acrobat. She can do a handstand but she can’t sing.', 'Can Bea sing?', 'No, she can’t.', ['Yes, she can.', 'Yes, she does.'], 'El texto dice que no sabe cantar.', '🤸'],
        ['Leo is a juggler. He can juggle five balls.', 'What can Leo do?', 'Juggle', ['Dance', 'Do magic tricks'], 'Leo es malabarista.', '🤹'],
        ['The magician can make a coin disappear.', 'Who can do magic tricks?', 'The magician', ['The clown', 'The singer'], 'Magician: el que hace magia.', '🎩'],
        ['The clown is funny. He can’t juggle but he can dance.', 'Can the clown dance?', 'Yes, he can.', ['No, he can’t.', 'Yes, he is.'], 'El texto dice que sabe bailar.', '🤡'],
        ['Sara is a singer and a dancer.', 'How many skills has Sara got?', 'Two', ['One', 'Three'], 'Sabe cantar y bailar: two.', '🎤'],
        ['All the entertainers bow at the end.', 'What do they do at the end?', 'They bow', ['They juggle', 'They sing'], 'Bow: hacer una reverencia.', '🎪']
      ]]
    }
  })
]

courses[4] = [
  englishTopic(4, 1, 'Community', 'Lugares de la localidad · How often…? · always, usually, sometimes, never · He works / She doesn’t work', {
    theory: [
      ['Places', 'Library (biblioteca), hospital, fire station (parque de bomberos), police station (comisaría), post office (correos), supermarket, park.'],
      ['How often?', 'Always (siempre), usually (normalmente), sometimes (a veces), never (nunca). Van antes del verbo: I always go to the library on Monday.'],
      ['He / She', 'Con he y she el verbo lleva -s: She works at the hospital. He doesn’t work at the bank.']
    ],
    vocabulary: [
      ['Places', [['Library', 'biblioteca', '📚'], ['Hospital', 'hospital', '🏥'], ['Fire station', 'parque de bomberos', '🚒'], ['Police station', 'comisaría', '🚓'], ['Post office', 'oficina de correos', '📮'], ['Supermarket', 'supermercado', '🛒']]],
      ['How often?', [['Always', 'siempre', '🟢'], ['Usually', 'normalmente', '🟡'], ['Sometimes', 'a veces', '🟠'], ['Never', 'nunca', '🔴']]]
    ],
    grammar: [
      ['How often…?', 'Pregunta con How often y responde con un adverbio de frecuencia antes del verbo.', 'How often do you go to the park? I sometimes go to the park.'],
      ['He works / She doesn’t work', 'Con he y she el verbo lleva -s; en negativa, doesn’t + verbo sin -s.', 'He works at the fire station. / She doesn’t work at the library.']
    ],
    games: {
      'Where are we?': ['Descubre el lugar de la localidad.', [
        ['You borrow books here.', 'Where are you?', 'At the library', ['At the hospital', 'At the post office'], 'Library: biblioteca, no librería.', '📚'],
        ['Doctors and nurses work here.', 'Where are they?', 'At the hospital', ['At the fire station', 'At the supermarket'], 'Hospital.', '🏥'],
        ['You send a letter here.', 'Where are you?', 'At the post office', ['At the library', 'At the police station'], 'Post office: correos.', '📮'],
        ['The fire engine is here.', 'Where is it?', 'At the fire station', ['At the hospital', 'At the park'], 'Fire station: parque de bomberos.', '🚒'],
        ['You buy milk and bread here.', 'Where are you?', 'At the supermarket', ['At the post office', 'At the library'], 'Supermarket.', '🛒'],
        ['Police officers work here.', 'Where are they?', 'At the police station', ['At the supermarket', 'At the library'], 'Police station: comisaría.', '🚓']
      ]],
      'How often?': ['Ordena la frecuencia y colócala bien.', [
        ['🟢🟢🟢🟢🟢🟢🟢 (every day)', 'How often?', 'Always', ['Sometimes', 'Never'], 'Todos los días: always.', '🟢'],
        ['🔴 (not one day)', 'How often?', 'Never', ['Usually', 'Always'], 'Ningún día: never.', '🔴'],
        ['🟠🟠 (two days a week)', 'How often?', 'Sometimes', ['Always', 'Never'], 'Algunos días: sometimes.', '🟠'],
        ['🟡🟡🟡🟡🟡 (five days a week)', 'How often?', 'Usually', ['Never', 'Sometimes'], 'Casi siempre: usually.', '🟡'],
        ['I / go / always / to the park', 'Choose the sentence.', 'I always go to the park.', ['I go always to the park.', 'Always I to the park go.'], 'El adverbio va antes del verbo.', '🌳'],
        ['___ do you go to the library?', 'Choose the words.', 'How often', ['How many', 'What time'], 'Para preguntar por la frecuencia: How often.', '📚']
      ]],
      'He works, she works': ['Usa la tercera persona del presente.', [
        ['My mum ___ at the hospital.', 'Choose the word.', 'works', ['work', 'working'], 'Con she (my mum) el verbo lleva -s.', '🏥'],
        ['Dan ___ at the post office. (no)', 'Choose the words.', 'doesn’t work', ['don’t work', 'doesn’t works'], 'Negativa con he: doesn’t + verbo sin -s.', '📮'],
        ['The firefighter ___ the fire engine.', 'Choose the word.', 'drives', ['drive', 'drivers'], 'Con he/she: drives.', '🚒'],
        ['She ___ to the library on Fridays.', 'Choose the word.', 'goes', ['go', 'gos'], 'Go con she se convierte en goes.', '📚'],
        ['They ___ at the supermarket.', 'Choose the word.', 'work', ['works', 'working'], 'Con they el verbo no lleva -s.', '🛒'],
        ['My grandpa never ___ the bus.', 'Choose the word.', 'takes', ['take', 'taking'], 'Con he: takes.', '🚌']
      ]]
    }
  }),
  englishTopic(4, 2, 'My day', 'Rutina diaria y la hora · What time do you…? · When does she…?', {
    theory: [
      ['Daily routine', 'Get up (levantarse), have a shower (ducharse), get dressed (vestirse), have breakfast (desayunar), go to school, do homework, go to bed.'],
      ['The time', 'It’s seven o’clock. It’s half past eight. It’s quarter past… It’s quarter to…'],
      ['Questions', 'What time do you get up? I get up at seven o’clock. When does she do her homework? She does her homework in the afternoon.']
    ],
    vocabulary: [
      ['Routine', [['Get up', 'levantarse', '⏰'], ['Have a shower', 'ducharse', '🚿'], ['Get dressed', 'vestirse', '👕'], ['Have breakfast', 'desayunar', '🥣'], ['Do homework', 'hacer los deberes', '✏️'], ['Go to bed', 'irse a la cama', '🛏️']]],
      ['Time', [['O’clock', 'en punto', '🕖'], ['Half past', 'y media', '🕣'], ['Quarter past', 'y cuarto', '🕒'], ['Quarter to', 'menos cuarto', '🕘']]]
    ],
    grammar: [
      ['What time…?', 'Pregunta la hora de una acción y responde con at.', 'What time do you have breakfast? At half past seven.'],
      ['Does she…?', 'Con he y she preguntamos con Does y el verbo va sin -s.', 'Does she go to bed at nine? Yes, she does.']
    ],
    games: {
      'Morning routine': ['Reconoce cada paso de la rutina.', [
        ['The alarm clock rings and you leave your bed.', 'What do you do?', 'Get up', ['Go to bed', 'Do homework'], 'Get up: levantarse.', '⏰'],
        ['You wash your body with water.', 'What do you do?', 'Have a shower', ['Have breakfast', 'Get dressed'], 'Have a shower: ducharse.', '🚿'],
        ['You put on your school uniform.', 'What do you do?', 'Get dressed', ['Get up', 'Go to school'], 'Get dressed: vestirse.', '👕'],
        ['You eat cereal and drink milk in the morning.', 'What do you do?', 'Have breakfast', ['Have a shower', 'Do homework'], 'Have breakfast: desayunar.', '🥣'],
        ['You write in your notebook at home.', 'What do you do?', 'Do homework', ['Go to bed', 'Get up'], 'Do homework: hacer los deberes.', '✏️'],
        ['It is night and you are tired.', 'What do you do?', 'Go to bed', ['Get dressed', 'Have breakfast'], 'Go to bed: irse a la cama.', '🛏️']
      ]],
      'What time is it?': ['Lee los relojes en inglés.', [
        ['🕖 7:00', 'What time is it?', 'It’s seven o’clock.', ['It’s half past seven.', 'It’s quarter to seven.'], 'Hora en punto: o’clock.', '🕖'],
        ['🕣 8:30', 'What time is it?', 'It’s half past eight.', ['It’s eight o’clock.', 'It’s quarter past eight.'], 'Y media: half past.', '🕣'],
        ['🕒 3:15', 'What time is it?', 'It’s quarter past three.', ['It’s quarter to three.', 'It’s half past three.'], 'Y cuarto: quarter past.', '🕒'],
        ['🕘 8:45', 'What time is it?', 'It’s quarter to nine.', ['It’s quarter past eight.', 'It’s nine o’clock.'], 'Menos cuarto se dice con la hora siguiente: quarter to nine.', '🕘'],
        ['🕙 10:30', 'What time is it?', 'It’s half past ten.', ['It’s half past eleven.', 'It’s ten o’clock.'], 'Half past ten: las diez y media.', '🕙'],
        ['🕐 1:00', 'What time is it?', 'It’s one o’clock.', ['It’s quarter past one.', 'It’s half past twelve.'], 'One o’clock: la una en punto.', '🕐']
      ]],
      'Ask about the day': ['Haz preguntas sobre la rutina.', [
        ['___ time do you get up?', 'Choose the word.', 'What', ['Where', 'Who'], 'What time…? pregunta la hora.', '⏰'],
        ['What time do you go to school? (8:45)', 'Choose the answer.', 'At quarter to nine.', ['In quarter to nine.', 'On quarter to nine.'], 'Con horas usamos at.', '🏫'],
        ['___ she have a shower in the morning?', 'Choose the word.', 'Does', ['Do', 'Is'], 'Con she: Does.', '🚿'],
        ['Does he do his homework after school? (sí)', 'Choose the answer.', 'Yes, he does.', ['Yes, he do.', 'Yes, he is.'], 'Respuesta corta: Yes, he does.', '✏️'],
        ['When ___ your brother go to bed?', 'Choose the word.', 'does', ['do', 'is'], 'Your brother = he: does.', '🛏️'],
        ['She ___ breakfast at half past seven.', 'Choose the word.', 'has', ['have', 'haves'], 'Have con she se convierte en has.', '🥣']
      ]]
    }
  }),
  englishTopic(4, 3, 'Cooking', 'Comida e ingredientes · There is some… / There aren’t any… · I’d like…, please.', {
    theory: [
      ['Food', 'Beans (judías), meat (carne), noodles (fideos), onions (cebollas), prawns (gambas), rice (arroz), soup (sopa), tomato sauce (salsa de tomate).'],
      ['There is / There are', 'There is some rice. There are some onions. There isn’t any soup. There aren’t any prawns. Is there any meat? Are there any beans?'],
      ['Ordering food', 'I’d like a bowl of soup, please. Anything else? Some noodles, please.']
    ],
    vocabulary: [
      ['Food', [['Beans', 'judías', '🫘'], ['Meat', 'carne', '🥩'], ['Noodles', 'fideos', '🍜'], ['Onions', 'cebollas', '🧅'], ['Prawns', 'gambas', '🦐'], ['Rice', 'arroz', '🍚'], ['Soup', 'sopa', '🥣'], ['Tomato sauce', 'salsa de tomate', '🍅']]]
    ],
    grammar: [
      ['There is some / There are some', 'Is con una cosa o con lo que no se cuenta; are con varias.', 'There is some rice. / There are some prawns.'],
      ['any', 'En preguntas y negativas usamos any.', 'Is there any soup? / There aren’t any onions.'],
      ['I’d like…', 'Para pedir con educación: I’d like… please.', 'I’d like some noodles, please.']
    ],
    games: {
      'In the kitchen': ['Reconoce los ingredientes.', [
        ['Small white grains. Very popular in paella.', 'What is it?', 'Rice', ['Noodles', 'Beans'], 'Rice: arroz.', '🍚'],
        ['Small pink sea animals.', 'What are they?', 'Prawns', ['Onions', 'Beans'], 'Prawns: gambas.', '🦐'],
        ['They can make you cry when you cut them.', 'What are they?', 'Onions', ['Prawns', 'Noodles'], 'Onions: cebollas.', '🧅'],
        ['Long and thin. You eat them with chopsticks.', 'What are they?', 'Noodles', ['Rice', 'Meat'], 'Noodles: fideos.', '🍜'],
        ['A hot liquid food in a bowl.', 'What is it?', 'Soup', ['Tomato sauce', 'Rice'], 'Soup: sopa.', '🥣'],
        ['Red and made with tomatoes. Good with pasta.', 'What is it?', 'Tomato sauce', ['Soup', 'Beans'], 'Tomato sauce: salsa de tomate.', '🍅']
      ]],
      'Is there any…?': ['Practica there is, there are, some y any.', [
        ['___ some rice in the bowl.', 'Choose the words.', 'There is', ['There are', 'Are there'], 'Rice no se cuenta: There is.', '🍚'],
        ['___ some prawns on the plate.', 'Choose the words.', 'There are', ['There is', 'Is there'], 'Varias gambas: There are.', '🦐'],
        ['There aren’t ___ onions.', 'Choose the word.', 'any', ['some', 'a'], 'Negativa: any.', '🧅'],
        ['Is there ___ soup?', 'Choose the word.', 'any', ['some', 'an'], 'Pregunta: any.', '🥣'],
        ['Are there any beans? (sí)', 'Choose the answer.', 'Yes, there are.', ['Yes, there is.', 'Yes, they are.'], 'Respuesta corta con are.', '🫘'],
        ['Is there any meat? (no)', 'Choose the answer.', 'No, there isn’t.', ['No, there aren’t.', 'No, it isn’t.'], 'Respuesta corta con is.', '🥩']
      ]],
      'At the restaurant': ['Pide comida con educación.', [
        ['You want soup.', 'What do you say?', 'I’d like some soup, please.', ['Give me soup.', 'I like soup.'], 'I’d like… please es la forma educada.', '🥣'],
        ['The waiter asks if you want more.', 'What does he say?', 'Anything else?', ['How old are you?', 'What time is it?'], 'Anything else?: ¿algo más?', '🧑‍🍳'],
        ['You want noodles too.', 'Choose the answer.', 'Some noodles, please.', ['Any noodles, please.', 'A noodles, please.'], 'Al pedir usamos some.', '🍜'],
        ['You don’t want anything else.', 'Choose the answer.', 'No, thank you.', ['Yes, I do.', 'I’m fine.'], 'No, thank you: no, gracias.', '🙂'],
        ['“I like rice” / “I’d like rice”', 'Which one is ordering food?', 'I’d like rice.', ['I like rice.', 'Both are the same.'], 'I like = me gusta; I’d like = quisiera.', '🍚'],
        ['A bowl of ___', 'Choose the food.', 'soup', ['bread', 'prawn'], 'Un tazón de sopa: a bowl of soup.', '🥣']
      ]]
    }
  }),
  englishTopic(4, 4, 'We can!', 'Habilidades y acciones · Present continuous · He is running / Are they swimming?', {
    theory: [
      ['Actions', 'Climb (trepar), jump (saltar), run (correr), skip (saltar a la comba), swim (nadar), throw (lanzar), catch (atrapar), kick (dar una patada).'],
      ['Present continuous', 'Para lo que ocurre ahora: am/is/are + verbo con -ing. She is running. They are swimming. He isn’t jumping.'],
      ['Questions', 'Is he climbing? Yes, he is. Are they kicking the ball? No, they aren’t.']
    ],
    vocabulary: [
      ['Actions', [['Climb', 'trepar', '🧗'], ['Jump', 'saltar', '🦘'], ['Run', 'correr', '🏃'], ['Swim', 'nadar', '🏊'], ['Throw', 'lanzar', '🤾'], ['Catch', 'atrapar', '🥎'], ['Kick', 'dar una patada', '⚽'], ['Skip', 'saltar a la comba', '🪢']]]
    ],
    grammar: [
      ['am / is / are + -ing', 'Habla de lo que está pasando ahora mismo.', 'She is running. / They are swimming.'],
      ['Is he…? / Are they…?', 'Pon is o are delante para preguntar.', 'Is he jumping? Yes, he is. / Are they climbing? No, they aren’t.']
    ],
    games: {
      'Action words': ['Reconoce cada acción.', [
        ['You go up a wall or a tree.', 'What are you doing?', 'Climbing', ['Running', 'Kicking'], 'Climb: trepar.', '🧗'],
        ['You move fast with your legs.', 'What are you doing?', 'Running', ['Swimming', 'Catching'], 'Run: correr.', '🏃'],
        ['You move in the water.', 'What are you doing?', 'Swimming', ['Jumping', 'Throwing'], 'Swim: nadar.', '🏊'],
        ['You hit the ball with your foot.', 'What are you doing?', 'Kicking', ['Catching', 'Skipping'], 'Kick: dar una patada.', '⚽'],
        ['You take the ball with your hands when it comes to you.', 'What are you doing?', 'Catching', ['Throwing', 'Climbing'], 'Catch: atrapar.', '🥎'],
        ['You jump over a rope again and again.', 'What are you doing?', 'Skipping', ['Swimming', 'Running'], 'Skip: saltar a la comba.', '🪢']
      ]],
      'Right now!': ['Forma el presente continuo.', [
        ['She ___ (run) in the park.', 'Choose the words.', 'is running', ['are running', 'is runing'], 'She + is; run dobla la n: running.', '🏃'],
        ['They ___ (swim) in the sea.', 'Choose the words.', 'are swimming', ['is swimming', 'are swiming'], 'They + are; swim dobla la m.', '🏊'],
        ['I ___ (jump) now.', 'Choose the words.', 'am jumping', ['is jumping', 'are jumping'], 'I + am.', '🦘'],
        ['He ___ (not climb).', 'Choose the words.', 'isn’t climbing', ['aren’t climbing', 'don’t climbing'], 'Negativa con he: isn’t.', '🧗'],
        ['We ___ (throw) the ball.', 'Choose the words.', 'are throwing', ['am throwing', 'is throwing'], 'We + are.', '🤾'],
        ['The dog ___ (catch) a stick.', 'Choose the words.', 'is catching', ['are catching', 'catching'], 'The dog = it: is.', '🐕']
      ]],
      'What are they doing?': ['Pregunta y responde en presente continuo.', [
        ['___ he kicking the ball?', 'Choose the word.', 'Is', ['Are', 'Does'], 'Con he: Is.', '⚽'],
        ['Are they skipping? (sí)', 'Choose the answer.', 'Yes, they are.', ['Yes, they do.', 'Yes, they is.'], 'Respuesta corta con are.', '🪢'],
        ['Is she swimming? (no)', 'Choose the answer.', 'No, she isn’t.', ['No, she doesn’t.', 'No, she aren’t.'], 'Respuesta corta con is.', '🏊'],
        ['What ___ you doing?', 'Choose the word.', 'are', ['is', 'do'], 'You + are.', '❓'],
        ['What is Tom doing? (🧗)', 'Choose the answer.', 'He’s climbing.', ['He climbs.', 'He’s climb.'], 'Ahora mismo: He’s climbing.', '🧗'],
        ['Look! The children ___ !', 'Choose the words.', 'are running', ['is running', 'runs'], 'The children = they: are running.', '🏃']
      ]]
    }
  }),
  englishTopic(4, 5, 'Our things', 'Objetos y posesiones · Whose is it? It’s mine / hers · this, that, these, those', {
    theory: [
      ['Things', 'Backpack (mochila), watch (reloj), skateboard (monopatín), headphones (auriculares), water bottle (botella de agua), cap (gorra), wallet (cartera).'],
      ['Whose…?', 'Whose watch is this? It’s mine. It’s his. It’s hers. It’s ours. It’s theirs.'],
      ['this / that / these / those', 'This y these para lo que está cerca; that y those para lo que está lejos. This, that: uno. These, those: varios.']
    ],
    vocabulary: [
      ['Things', [['Backpack', 'mochila', '🎒'], ['Watch', 'reloj de pulsera', '⌚'], ['Skateboard', 'monopatín', '🛹'], ['Headphones', 'auriculares', '🎧'], ['Water bottle', 'botella de agua', '🧴'], ['Cap', 'gorra', '🧢']]],
      ['Possessives', [['Mine', 'mío', '👆'], ['Yours', 'tuyo', '👉'], ['His', 'de él', '👦'], ['Hers', 'de ella', '👧']]]
    ],
    grammar: [
      ['Whose…?', 'Pregunta de quién es algo y responde con mine, yours, his, hers, ours, theirs.', 'Whose cap is this? It’s his.'],
      ['this / that / these / those', 'Cerca: this (uno), these (varios). Lejos: that (uno), those (varios).', 'This is my watch. / Those are their headphones.']
    ],
    games: {
      'My things': ['Reconoce los objetos personales.', [
        ['You carry your books in it.', 'What is it?', 'A backpack', ['A cap', 'A watch'], 'Backpack: mochila.', '🎒'],
        ['You wear it on your wrist to know the time.', 'What is it?', 'A watch', ['Headphones', 'A wallet'], 'Watch: reloj de pulsera.', '⌚'],
        ['You stand on it and it has four wheels.', 'What is it?', 'A skateboard', ['A backpack', 'A water bottle'], 'Skateboard: monopatín.', '🛹'],
        ['You put them on your ears to listen to music.', 'What are they?', 'Headphones', ['Caps', 'Watches'], 'Headphones: auriculares.', '🎧'],
        ['You wear it on your head in the sun.', 'What is it?', 'A cap', ['A watch', 'A skateboard'], 'Cap: gorra.', '🧢'],
        ['You drink from it after PE.', 'What is it?', 'A water bottle', ['A wallet', 'A backpack'], 'Water bottle: botella de agua.', '🧴']
      ]],
      'Whose is it?': ['Usa mine, yours, his, hers, ours y theirs.', [
        ['This is my backpack. It’s ___.', 'Choose the word.', 'mine', ['my', 'me'], 'My backpack = mine.', '🎒'],
        ['That is Anna’s cap. It’s ___.', 'Choose the word.', 'hers', ['his', 'her'], 'De ella: hers.', '🧢'],
        ['These are Leo’s headphones. They’re ___.', 'Choose the word.', 'his', ['hers', 'him'], 'De él: his.', '🎧'],
        ['It’s our skateboard. It’s ___.', 'Choose the word.', 'ours', ['our', 'us'], 'Nuestro: ours.', '🛹'],
        ['___ watch is this?', 'Choose the word.', 'Whose', ['Who', 'Where'], 'Whose pregunta de quién es.', '⌚'],
        ['They’re the twins’ bottles. They’re ___.', 'Choose the word.', 'theirs', ['their', 'them'], 'De ellos: theirs.', '🧴']
      ]],
      'This or that?': ['Cerca o lejos, uno o varios.', [
        ['👇 one cap here', 'Choose the word.', 'This', ['These', 'Those'], 'Uno y cerca: this.', '🧢'],
        ['👉 two watches over there', 'Choose the word.', 'Those', ['This', 'These'], 'Varios y lejos: those.', '⌚'],
        ['👇 three backpacks here', 'Choose the word.', 'These', ['That', 'Those'], 'Varios y cerca: these.', '🎒'],
        ['👉 one skateboard over there', 'Choose the word.', 'That', ['These', 'This'], 'Uno y lejos: that.', '🛹'],
        ['___ are my headphones. (cerca)', 'Choose the word.', 'These', ['This', 'That'], 'Headphones es plural y están cerca.', '🎧'],
        ['___ is your bottle. (lejos)', 'Choose the word.', 'That', ['Those', 'These'], 'Una botella lejos: that.', '🧴']
      ]]
    }
  }),
  englishTopic(4, 6, 'Summer', 'Actividades de verano · Present simple: afirmativa, negativa y preguntas', {
    theory: [
      ['Summer activities', 'Go camping (ir de acampada), go to the beach, build sandcastles (hacer castillos de arena), go fishing (ir a pescar), eat ice cream, go sailing (navegar).'],
      ['Present simple', 'I go to the beach in summer. She doesn’t go camping. Do you go fishing? Does he eat ice cream?'],
      ['Summer words', 'Sun cream (crema solar), sunglasses (gafas de sol), tent (tienda de campaña), towel (toalla).']
    ],
    vocabulary: [
      ['Summer', [['Go camping', 'ir de acampada', '⛺'], ['Go to the beach', 'ir a la playa', '🏖️'], ['Build sandcastles', 'hacer castillos de arena', '🏰'], ['Go fishing', 'ir a pescar', '🎣'], ['Go sailing', 'navegar', '⛵'], ['Eat ice cream', 'comer helado', '🍦']]],
      ['Things', [['Sun cream', 'crema solar', '🧴'], ['Sunglasses', 'gafas de sol', '🕶️'], ['Tent', 'tienda de campaña', '⛺'], ['Towel', 'toalla', '🏝️']]]
    ],
    grammar: [
      ['Present simple', 'I/you/we/they: verbo sin cambios. He/she/it: verbo con -s.', 'We go camping. / She goes sailing.'],
      ['Do / Does', 'Preguntas y negativas con do (I, you, we, they) o does (he, she, it).', 'Does he go fishing? No, he doesn’t.']
    ],
    games: {
      'Summer fun': ['Reconoce las actividades de verano.', [
        ['You sleep in a tent in the mountains.', 'What do you do?', 'Go camping', ['Go sailing', 'Go fishing'], 'Go camping: ir de acampada.', '⛺'],
        ['You make a castle with sand.', 'What do you do?', 'Build sandcastles', ['Eat ice cream', 'Go camping'], 'Build sandcastles.', '🏰'],
        ['You wait for a fish with a rod.', 'What do you do?', 'Go fishing', ['Go sailing', 'Go to the beach'], 'Go fishing: ir a pescar.', '🎣'],
        ['You travel on the sea in a small boat with a sail.', 'What do you do?', 'Go sailing', ['Go camping', 'Build sandcastles'], 'Go sailing: navegar.', '⛵'],
        ['You put it on your skin to protect it from the sun.', 'What is it?', 'Sun cream', ['A towel', 'A tent'], 'Sun cream: crema solar.', '🧴'],
        ['You wear them to protect your eyes.', 'What are they?', 'Sunglasses', ['Towels', 'Sandcastles'], 'Sunglasses: gafas de sol.', '🕶️']
      ]],
      'Holiday habits': ['Afirmativa y negativa del presente simple.', [
        ['We ___ to the beach every summer.', 'Choose the word.', 'go', ['goes', 'going'], 'We + verbo sin -s.', '🏖️'],
        ['My sister ___ sailing.', 'Choose the word.', 'goes', ['go', 'gos'], 'She: goes.', '⛵'],
        ['I ___ go fishing. (no)', 'Choose the word.', 'don’t', ['doesn’t', 'not'], 'I: don’t.', '🎣'],
        ['Dad ___ like camping. (no)', 'Choose the word.', 'doesn’t', ['don’t', 'isn’t'], 'He: doesn’t.', '⛺'],
        ['They ___ ice cream after lunch.', 'Choose the word.', 'eat', ['eats', 'eating'], 'They + verbo sin -s.', '🍦'],
        ['Grandma ___ sun cream.', 'Choose the word.', 'uses', ['use', 'using'], 'She: uses.', '🧴']
      ]],
      'Summer questions': ['Pregunta y responde en presente simple.', [
        ['___ you go camping in summer?', 'Choose the word.', 'Do', ['Does', 'Are'], 'You: Do.', '⛺'],
        ['___ she build sandcastles?', 'Choose the word.', 'Does', ['Do', 'Is'], 'She: Does.', '🏰'],
        ['Do they go sailing? (sí)', 'Choose the answer.', 'Yes, they do.', ['Yes, they does.', 'Yes, they are.'], 'They: do.', '⛵'],
        ['Does he eat ice cream? (no)', 'Choose the answer.', 'No, he doesn’t.', ['No, he don’t.', 'No, he isn’t.'], 'He: doesn’t.', '🍦'],
        ['Where ___ you go in summer?', 'Choose the word.', 'do', ['does', 'are'], 'You: do.', '🗺️'],
        ['What does she take to the beach?', 'Choose the answer.', 'She takes a towel.', ['She take a towel.', 'She taking a towel.'], 'She takes: con -s.', '🏝️']
      ]]
    }
  })
]

courses[5] = [
  englishTopic(5, 1, 'School', 'Asignaturas y actividades del colegio · Present simple y present continuous', {
    theory: [
      ['Subjects', 'Maths, Science, Art, Music, PE (educación física), History, Geography, ICT (informática).'],
      ['Present simple', 'Para rutinas, con every day, on Mondays, usually: We have Maths every day.'],
      ['Present continuous', 'Para lo que pasa ahora, con now, at the moment, today: We are doing a science experiment now.']
    ],
    vocabulary: [
      ['Subjects', [['Maths', 'matemáticas', '➗'], ['Science', 'ciencias', '🔬'], ['Art', 'plástica', '🎨'], ['Music', 'música', '🎵'], ['PE', 'educación física', '🏀'], ['History', 'historia', '🏛️'], ['Geography', 'geografía', '🗺️'], ['ICT', 'informática', '💻']]]
    ],
    grammar: [
      ['Present simple', 'Rutinas y costumbres: every day, usually, on Fridays.', 'We usually have PE on Fridays.'],
      ['Present continuous', 'Acciones que están ocurriendo ahora: now, at the moment.', 'Look! They are painting in Art now.']
    ],
    games: {
      'School subjects': ['Adivina la asignatura.', [
        ['You add, subtract and multiply.', 'Which subject is it?', 'Maths', ['Music', 'History'], 'Maths: matemáticas.', '➗'],
        ['You use a microscope and do experiments.', 'Which subject is it?', 'Science', ['Art', 'Geography'], 'Science: ciencias.', '🔬'],
        ['You paint and draw.', 'Which subject is it?', 'Art', ['ICT', 'Maths'], 'Art: plástica.', '🎨'],
        ['You run, jump and play sports.', 'Which subject is it?', 'PE', ['Music', 'Science'], 'PE: educación física.', '🏀'],
        ['You learn about maps, rivers and mountains.', 'Which subject is it?', 'Geography', ['History', 'Art'], 'Geography: geografía.', '🗺️'],
        ['You learn about the past and old civilizations.', 'Which subject is it?', 'History', ['ICT', 'PE'], 'History: historia.', '🏛️']
      ]],
      'Now or every day?': ['Elige presente simple o continuo.', [
        ['We ___ Music every Tuesday.', 'Choose the words.', 'have', ['are having', 'having'], 'Every Tuesday: rutina, presente simple.', '🎵'],
        ['Look! The teacher ___ on the board now.', 'Choose the words.', 'is writing', ['writes', 'write'], 'Now: presente continuo.', '✍️'],
        ['She usually ___ her lunch at school.', 'Choose the words.', 'eats', ['is eating', 'eat'], 'Usually: presente simple.', '🍱'],
        ['At the moment we ___ a science experiment.', 'Choose the words.', 'are doing', ['do', 'does'], 'At the moment: presente continuo.', '🔬'],
        ['He ___ his computer in ICT on Mondays.', 'Choose the word.', 'uses', ['is using', 'use'], 'On Mondays: presente simple.', '💻'],
        ['Shh! The children ___ a test today.', 'Choose the words.', 'are doing', ['do', 'does'], 'Today, en este momento: presente continuo.', '📝']
      ]],
      'Science fair': ['Lee y responde sobre la feria de ciencias.', [
        ['Our school has a science fair every year. This year, Eva is making a volcano.', 'What is Eva making?', 'A volcano', ['A robot', 'A rocket'], 'Eva está haciendo un volcán.', '🌋'],
        ['The volcano uses vinegar and baking soda.', 'What does the volcano use?', 'Vinegar and baking soda', ['Water and salt', 'Milk and sugar'], 'Vinegar: vinagre; baking soda: bicarbonato.', '🧪'],
        ['Hugo usually builds robots, but today he is helping Eva.', 'What is Hugo doing today?', 'He is helping Eva.', ['He is building a robot.', 'He builds a volcano.'], 'Today: is helping.', '🤖'],
        ['The fair is in the school gym on Friday.', 'Where is the fair?', 'In the gym', ['In the library', 'In the classroom'], 'Gym: gimnasio.', '🏫'],
        ['Families visit the fair and vote for the best project.', 'Who votes?', 'The families', ['The teachers only', 'The robots'], 'Las familias votan.', '🗳️'],
        ['The winner gets a medal.', 'What does the winner get?', 'A medal', ['A book', 'A cake'], 'Medal: medalla.', '🏅']
      ]]
    }
  }),
  englishTopic(5, 2, 'In nature', 'Paisajes y espacios naturales · Comparativos y superlativos regulares', {
    theory: [
      ['Landscapes', 'Mountain (montaña), river (río), lake (lago), waterfall (cascada), forest (bosque), desert (desierto), island (isla), valley (valle).'],
      ['Comparatives', 'Comparamos dos cosas con -er + than: The river is longer than the stream. Con adjetivos largos: more beautiful than.'],
      ['Superlatives', 'Para el mayor de todos: the + -est: It’s the highest mountain. The most beautiful lake.']
    ],
    vocabulary: [
      ['Landscapes', [['Mountain', 'montaña', '⛰️'], ['River', 'río', '🏞️'], ['Lake', 'lago', '🌊'], ['Waterfall', 'cascada', '💧'], ['Forest', 'bosque', '🌲'], ['Desert', 'desierto', '🏜️'], ['Island', 'isla', '🏝️'], ['Valley', 'valle', '🌄']]]
    ],
    grammar: [
      ['Comparatives', 'Adjetivo + -er + than para comparar dos cosas.', 'The lake is deeper than the river.'],
      ['Superlatives', 'The + adjetivo + -est para el que más.', 'Everest is the highest mountain in the world.']
    ],
    games: {
      'Nature words': ['Reconoce los paisajes.', [
        ['Water falls from a high rock.', 'What is it?', 'A waterfall', ['A lake', 'A desert'], 'Waterfall: cascada.', '💧'],
        ['A place with lots of trees.', 'What is it?', 'A forest', ['An island', 'A river'], 'Forest: bosque.', '🌲'],
        ['Land with water all around it.', 'What is it?', 'An island', ['A valley', 'A mountain'], 'Island: isla.', '🏝️'],
        ['A very dry place with sand and little rain.', 'What is it?', 'A desert', ['A forest', 'A lake'], 'Desert: desierto.', '🏜️'],
        ['Water that moves from the mountains to the sea.', 'What is it?', 'A river', ['A lake', 'An island'], 'River: río.', '🏞️'],
        ['Low land between two mountains.', 'What is it?', 'A valley', ['A waterfall', 'A desert'], 'Valley: valle.', '🌄']
      ]],
      'Bigger and better': ['Compara con -er + than.', [
        ['A river is ___ than a stream. (long)', 'Choose the word.', 'longer', ['longest', 'more long'], 'Comparativo: long → longer.', '🏞️'],
        ['The mountain is ___ than the hill. (high)', 'Choose the word.', 'higher', ['highest', 'more high'], 'High → higher.', '⛰️'],
        ['The desert is ___ than the forest. (dry)', 'Choose the word.', 'drier', ['dryer', 'more dry'], 'Dry → drier: la y cambia a i.', '🏜️'],
        ['The lake is ___ than the pool. (big)', 'Choose the word.', 'bigger', ['biger', 'more big'], 'Big → bigger: dobla la g.', '🌊'],
        ['This forest is ___ than that one. (beautiful)', 'Choose the words.', 'more beautiful', ['beautifuler', 'most beautiful'], 'Adjetivos largos: more + adjetivo.', '🌲'],
        ['The island is smaller ___ the continent.', 'Choose the word.', 'than', ['that', 'then'], 'Comparamos con than.', '🏝️']
      ]],
      'The best in the world': ['Usa los superlativos.', [
        ['Everest is ___ mountain in the world. (high)', 'Choose the words.', 'the highest', ['the higher', 'highest'], 'Superlativo: the + -est.', '🏔️'],
        ['The Nile is one of ___ rivers. (long)', 'Choose the words.', 'the longest', ['the longer', 'longest'], 'The longest: el más largo.', '🏞️'],
        ['The Sahara is ___ hot desert. (large)', 'Choose the words.', 'the largest', ['the larger', 'the most large'], 'Large → the largest.', '🏜️'],
        ['This is ___ waterfall in the park. (beautiful)', 'Choose the words.', 'the most beautiful', ['the beautifulest', 'more beautiful'], 'Adjetivos largos: the most.', '💧'],
        ['It’s ___ day of the year. (hot)', 'Choose the words.', 'the hottest', ['the hotest', 'the hotter'], 'Hot → hottest: dobla la t.', '☀️'],
        ['Which is the deepest lake?', 'What does deepest mean?', 'El más profundo', ['Más profundo que', 'Profundo'], 'Deepest es superlativo.', '🌊']
      ]]
    }
  }),
  englishTopic(5, 3, 'Carnival', 'Carnaval y personalidad · There was / There were · was / were', {
    theory: [
      ['Carnival', 'Parade (desfile), costume (disfraz), mask (máscara), float (carroza), fireworks (fuegos artificiales), band (banda de música), confetti.'],
      ['Personality', 'Brave (valiente), funny (gracioso), shy (tímido), kind (amable), clever (listo), friendly (simpático).'],
      ['Past of be', 'I/he/she/it was; you/we/they were. There was a parade. There were fireworks. It wasn’t cold.']
    ],
    vocabulary: [
      ['Carnival', [['Parade', 'desfile', '🎉'], ['Costume', 'disfraz', '🦸'], ['Mask', 'máscara', '🎭'], ['Float', 'carroza', '🚚'], ['Fireworks', 'fuegos artificiales', '🎆'], ['Band', 'banda de música', '🥁']]],
      ['Personality', [['Brave', 'valiente', '🦁'], ['Funny', 'gracioso', '😂'], ['Shy', 'tímido', '🙈'], ['Kind', 'amable', '🤝']]]
    ],
    grammar: [
      ['There was / There were', 'Pasado de there is / there are.', 'There was a big float. / There were lots of masks.'],
      ['was / were', 'Pasado de be. Was con I, he, she, it; were con you, we, they.', 'She was a pirate. / We weren’t shy.']
    ],
    games: {
      'Carnival time': ['Reconoce las palabras del carnaval.', [
        ['You wear it to cover your face.', 'What is it?', 'A mask', ['A float', 'A band'], 'Mask: máscara.', '🎭'],
        ['Lights and colours explode in the night sky.', 'What are they?', 'Fireworks', ['Costumes', 'Confetti'], 'Fireworks: fuegos artificiales.', '🎆'],
        ['A big decorated vehicle in the parade.', 'What is it?', 'A float', ['A mask', 'A band'], 'Float: carroza.', '🚚'],
        ['People walk and dance through the streets.', 'What is it?', 'A parade', ['A costume', 'Fireworks'], 'Parade: desfile.', '🎉'],
        ['Musicians play drums and trumpets.', 'What is it?', 'A band', ['A float', 'A mask'], 'Band: banda de música.', '🥁'],
        ['You dress up as a pirate or a superhero.', 'What do you wear?', 'A costume', ['Fireworks', 'A float'], 'Costume: disfraz.', '🦸']
      ]],
      'What are they like?': ['Elige el adjetivo de personalidad.', [
        ['He isn’t afraid of the dark.', 'What is he like?', 'Brave', ['Shy', 'Funny'], 'Brave: valiente.', '🦁'],
        ['She always makes us laugh.', 'What is she like?', 'Funny', ['Shy', 'Brave'], 'Funny: gracioso.', '😂'],
        ['He doesn’t like talking to new people.', 'What is he like?', 'Shy', ['Funny', 'Kind'], 'Shy: tímido.', '🙈'],
        ['She helps everybody.', 'What is she like?', 'Kind', ['Shy', 'Brave'], 'Kind: amable.', '🤝'],
        ['He knows the answer to every question.', 'What is he like?', 'Clever', ['Shy', 'Funny'], 'Clever: listo.', '🧠'],
        ['She says hello to everyone and smiles.', 'What is she like?', 'Friendly', ['Shy', 'Brave'], 'Friendly: simpático.', '😊']
      ]],
      'Yesterday’s carnival': ['Usa was, were, there was y there were.', [
        ['___ a big parade yesterday.', 'Choose the words.', 'There was', ['There were', 'There is'], 'Un desfile en pasado: There was.', '🎉'],
        ['___ lots of fireworks.', 'Choose the words.', 'There were', ['There was', 'There are'], 'Varios en pasado: There were.', '🎆'],
        ['My brother ___ a pirate.', 'Choose the word.', 'was', ['were', 'is'], 'He: was.', '🏴‍☠️'],
        ['We ___ in the parade.', 'Choose the word.', 'were', ['was', 'are'], 'We: were.', '🎭'],
        ['It ___ cold. (no)', 'Choose the word.', 'wasn’t', ['weren’t', 'isn’t'], 'It: wasn’t.', '🌡️'],
        ['The masks ___ very colourful.', 'Choose the word.', 'were', ['was', 'is'], 'The masks = they: were.', '🎭']
      ]]
    }
  }),
  englishTopic(5, 4, 'My weekend', 'Actividades del fin de semana y la granja · Past simple irregular · Did you…?', {
    theory: [
      ['Weekend activities', 'Go to the cinema, visit my grandparents, have a picnic, go for a walk, make a cake, see friends, feed the animals (dar de comer a los animales).'],
      ['Irregular verbs', 'go → went, have → had, see → saw, make → made, eat → ate, buy → bought, take → took.'],
      ['Questions', 'Did you go to the farm? Yes, I did. / No, I didn’t. I didn’t see the cows.']
    ],
    vocabulary: [
      ['Weekend', [['Have a picnic', 'hacer un pícnic', '🧺'], ['Go for a walk', 'dar un paseo', '🚶'], ['Visit grandparents', 'visitar a los abuelos', '👵'], ['Make a cake', 'hacer un pastel', '🎂'], ['Go to the cinema', 'ir al cine', '🎬'], ['Feed the animals', 'dar de comer a los animales', '🐄']]],
      ['Past', [['Went', 'fui (go)', '➡️'], ['Had', 'tuve (have)', '🤲'], ['Saw', 'vi (see)', '👀'], ['Made', 'hice (make)', '🛠️']]]
    ],
    grammar: [
      ['Past simple irregular', 'Muchos verbos cambian en pasado y son iguales para todas las personas.', 'I went to the farm. She saw a horse.'],
      ['Did…? / didn’t', 'Preguntas y negativas con did; el verbo vuelve a su forma base.', 'Did you have a picnic? No, I didn’t. I didn’t go.']
    ],
    games: {
      'Weekend plans': ['Reconoce las actividades del fin de semana.', [
        ['You eat sandwiches on a blanket in the park.', 'What do you do?', 'Have a picnic', ['Go to the cinema', 'Make a cake'], 'Have a picnic.', '🧺'],
        ['You watch a film on a big screen.', 'What do you do?', 'Go to the cinema', ['Go for a walk', 'Feed the animals'], 'Go to the cinema.', '🎬'],
        ['You mix flour, eggs and sugar and bake it.', 'What do you do?', 'Make a cake', ['Have a picnic', 'Visit grandparents'], 'Make a cake.', '🎂'],
        ['You give food to the hens and cows.', 'What do you do?', 'Feed the animals', ['Go for a walk', 'Make a cake'], 'Feed the animals.', '🐄'],
        ['You go to see Granny and Grandpa.', 'What do you do?', 'Visit my grandparents', ['Go to the cinema', 'Have a picnic'], 'Visit grandparents.', '👵'],
        ['You walk in the countryside with your dog.', 'What do you do?', 'Go for a walk', ['Make a cake', 'Go to the cinema'], 'Go for a walk.', '🚶']
      ]],
      'Irregular past': ['Elige el pasado irregular.', [
        ['go', 'Past simple?', 'went', ['goed', 'gone'], 'Go → went.', '➡️'],
        ['see', 'Past simple?', 'saw', ['seed', 'seen'], 'See → saw.', '👀'],
        ['have', 'Past simple?', 'had', ['haved', 'has'], 'Have → had.', '🤲'],
        ['make', 'Past simple?', 'made', ['maked', 'make'], 'Make → made.', '🛠️'],
        ['eat', 'Past simple?', 'ate', ['eated', 'eaten'], 'Eat → ate.', '🍽️'],
        ['buy', 'Past simple?', 'bought', ['buyed', 'brought'], 'Buy → bought.', '🛍️']
      ]],
      'Did you…?': ['Preguntas y negativas en pasado.', [
        ['___ you go to the farm?', 'Choose the word.', 'Did', ['Do', 'Were'], 'Pregunta en pasado: Did.', '🚜'],
        ['Did she see the horses? (sí)', 'Choose the answer.', 'Yes, she did.', ['Yes, she saw.', 'Yes, she does.'], 'Respuesta corta: did.', '🐴'],
        ['Did they have a picnic? (no)', 'Choose the answer.', 'No, they didn’t.', ['No, they don’t.', 'No, they hadn’t.'], 'Respuesta corta: didn’t.', '🧺'],
        ['I didn’t ___ to the cinema.', 'Choose the word.', 'go', ['went', 'goes'], 'Tras didn’t, el verbo en forma base.', '🎬'],
        ['What did you ___ at the weekend?', 'Choose the word.', 'do', ['did', 'done'], 'Tras did, forma base: do.', '❓'],
        ['We ___ a cake on Sunday.', 'Choose the word.', 'made', ['make', 'did make'], 'Afirmativa en pasado: made.', '🎂']
      ]]
    }
  }),
  englishTopic(5, 5, 'Wild animals', 'Animales salvajes · Comparativos y superlativos irregulares: better, worse, the best', {
    theory: [
      ['Wild animals', 'Baboon (babuino), cheetah (guepardo), crocodile (cocodrilo), gorilla, hippo, rhino, eagle (águila), penguin (pingüino).'],
      ['Adjectives', 'Fast (rápido), dangerous (peligroso), heavy (pesado), strong (fuerte), good, bad.'],
      ['Irregular', 'good → better → the best; bad → worse → the worst; far → further → the furthest.']
    ],
    vocabulary: [
      ['Wild animals', [['Cheetah', 'guepardo', '🐆'], ['Crocodile', 'cocodrilo', '🐊'], ['Gorilla', 'gorila', '🦍'], ['Hippo', 'hipopótamo', '🦛'], ['Rhino', 'rinoceronte', '🦏'], ['Eagle', 'águila', '🦅'], ['Penguin', 'pingüino', '🐧'], ['Baboon', 'babuino', '🐒']]]
    ],
    grammar: [
      ['good / bad', 'Comparativos irregulares: better, worse.', 'Cheetahs are better runners than hippos.'],
      ['the best / the worst', 'Superlativos irregulares.', 'The eagle has the best eyes of all.']
    ],
    games: {
      'Into the wild': ['Reconoce los animales salvajes.', [
        ['It is the fastest land animal. It has spots.', 'What is it?', 'A cheetah', ['A hippo', 'A rhino'], 'Cheetah: guepardo.', '🐆'],
        ['It lives in rivers and has very big teeth.', 'What is it?', 'A crocodile', ['A penguin', 'An eagle'], 'Crocodile: cocodrilo.', '🐊'],
        ['It has a horn on its nose.', 'What is it?', 'A rhino', ['A gorilla', 'A baboon'], 'Rhino: rinoceronte.', '🦏'],
        ['It is a bird but it can’t fly. It swims in cold water.', 'What is it?', 'A penguin', ['An eagle', 'A cheetah'], 'Penguin: pingüino.', '🐧'],
        ['It is a big bird with excellent eyes.', 'What is it?', 'An eagle', ['A penguin', 'A crocodile'], 'Eagle: águila.', '🦅'],
        ['It is very big and spends the day in the water.', 'What is it?', 'A hippo', ['A cheetah', 'A baboon'], 'Hippo: hipopótamo.', '🦛']
      ]],
      'Better or worse?': ['Comparativos irregulares.', [
        ['good', 'Comparative?', 'better', ['gooder', 'best'], 'Good → better.', '👍'],
        ['bad', 'Comparative?', 'worse', ['badder', 'worst'], 'Bad → worse.', '👎'],
        ['A cheetah is a ___ runner than a hippo. (good)', 'Choose the word.', 'better', ['best', 'more good'], 'Comparamos dos: better.', '🐆'],
        ['My drawing is ___ than yours. (bad)', 'Choose the word.', 'worse', ['worst', 'badder'], 'Comparativo de bad: worse.', '✏️'],
        ['An eagle can see ___ than a penguin. (good → well)', 'Choose the word.', 'better', ['gooder', 'more well'], 'El comparativo de well también es better.', '🦅'],
        ['Is a crocodile ___ than a frog? (dangerous)', 'Choose the words.', 'more dangerous', ['dangerouser', 'most dangerous'], 'Adjetivo largo: more dangerous.', '🐊']
      ]],
      'The best of all': ['Superlativos irregulares y regulares.', [
        ['good', 'Superlative?', 'the best', ['the goodest', 'better'], 'Good → the best.', '🏆'],
        ['bad', 'Superlative?', 'the worst', ['the baddest', 'worse'], 'Bad → the worst.', '🙈'],
        ['The cheetah is ___ runner. (good)', 'Choose the words.', 'the best', ['the better', 'best'], 'El mejor de todos: the best.', '🐆'],
        ['The hippo is one of ___ animals in Africa. (heavy)', 'Choose the words.', 'the heaviest', ['the heavyest', 'the most heavy'], 'Heavy → the heaviest.', '🦛'],
        ['That was ___ day of my holiday! (bad)', 'Choose the words.', 'the worst', ['the baddest', 'the worse'], 'Superlativo de bad: the worst.', '🌧️'],
        ['The gorilla is ___ animal in the zoo. (strong)', 'Choose the words.', 'the strongest', ['the stronger', 'the most strong'], 'Strong → the strongest.', '🦍']
      ]]
    }
  }),
  englishTopic(5, 6, 'Adventures', 'Aventuras al aire libre · going to para planes · Are you going to…?', {
    theory: [
      ['Adventure activities', 'Go kayaking, go horse riding (montar a caballo), go rock climbing (escalar), go zip-lining (tirolina), go hiking (senderismo), go snorkelling (buceo con tubo).'],
      ['Equipment', 'Helmet (casco), life jacket (chaleco salvavidas), rope (cuerda), map, compass (brújula), torch (linterna).'],
      ['going to', 'Para planes: I’m going to go kayaking. She isn’t going to climb. Are you going to take a map? What are you going to do?']
    ],
    vocabulary: [
      ['Activities', [['Kayaking', 'piragüismo', '🛶'], ['Horse riding', 'montar a caballo', '🏇'], ['Rock climbing', 'escalada', '🧗'], ['Hiking', 'senderismo', '🥾'], ['Snorkelling', 'buceo con tubo', '🤿'], ['Zip-lining', 'tirolina', '🪢']]],
      ['Equipment', [['Helmet', 'casco', '⛑️'], ['Life jacket', 'chaleco salvavidas', '🦺'], ['Compass', 'brújula', '🧭'], ['Torch', 'linterna', '🔦']]]
    ],
    grammar: [
      ['be going to', 'am/is/are + going to + verbo para hablar de planes.', 'We are going to go hiking tomorrow.'],
      ['Questions', 'Pon am/is/are delante. Con Wh-: What are you going to do?', 'Is he going to take a torch? Yes, he is.']
    ],
    games: {
      'Adventure time': ['Reconoce las actividades de aventura.', [
        ['You paddle a small boat on a river.', 'What are you going to do?', 'Go kayaking', ['Go hiking', 'Go horse riding'], 'Kayaking: piragüismo.', '🛶'],
        ['You climb up a big rock with a rope.', 'What are you going to do?', 'Go rock climbing', ['Go snorkelling', 'Go kayaking'], 'Rock climbing: escalada.', '🧗'],
        ['You swim and look at the fish with a mask and tube.', 'What are you going to do?', 'Go snorkelling', ['Go zip-lining', 'Go hiking'], 'Snorkelling: buceo con tubo.', '🤿'],
        ['You walk for hours in the mountains.', 'What are you going to do?', 'Go hiking', ['Go kayaking', 'Go snorkelling'], 'Hiking: senderismo.', '🥾'],
        ['You fly down a cable from one tree to another.', 'What are you going to do?', 'Go zip-lining', ['Go horse riding', 'Go rock climbing'], 'Zip-lining: tirolina.', '🪢'],
        ['You ride a horse in the countryside.', 'What are you going to do?', 'Go horse riding', ['Go hiking', 'Go kayaking'], 'Horse riding: montar a caballo.', '🏇']
      ]],
      'Pack your bag': ['Elige el equipo adecuado.', [
        ['You are going to go rock climbing.', 'What do you need for your head?', 'A helmet', ['A torch', 'A compass'], 'Helmet: casco.', '⛑️'],
        ['You are going to go kayaking.', 'What do you need?', 'A life jacket', ['A helmet only', 'A compass'], 'Life jacket: chaleco salvavidas.', '🦺'],
        ['It is going to be dark in the tent.', 'What do you need?', 'A torch', ['A life jacket', 'A rope'], 'Torch: linterna.', '🔦'],
        ['You don’t know where north is.', 'What do you need?', 'A compass', ['A helmet', 'A torch'], 'Compass: brújula.', '🧭'],
        ['You are going to climb a wall.', 'What do you need?', 'A rope', ['A life jacket', 'A compass'], 'Rope: cuerda.', '🪢'],
        ['You are going to go hiking in a new place.', 'What do you need?', 'A map', ['A life jacket', 'A helmet'], 'Map: mapa.', '🗺️']
      ]],
      'Going to': ['Habla de planes con going to.', [
        ['I ___ going to go kayaking.', 'Choose the word.', 'am', ['is', 'are'], 'I: am.', '🛶'],
        ['She ___ going to climb. (no)', 'Choose the word.', 'isn’t', ['aren’t', 'doesn’t'], 'She: isn’t.', '🧗'],
        ['___ you going to take a map?', 'Choose the word.', 'Are', ['Is', 'Do'], 'You: Are.', '🗺️'],
        ['Is he going to go snorkelling? (sí)', 'Choose the answer.', 'Yes, he is.', ['Yes, he does.', 'Yes, he going.'], 'Respuesta corta: is.', '🤿'],
        ['What ___ they going to do tomorrow?', 'Choose the word.', 'are', ['is', 'do'], 'They: are.', '❓'],
        ['We are going to ___ a tent.', 'Choose the word.', 'take', ['taking', 'took'], 'Tras going to, el verbo en forma base.', '⛺']
      ]]
    }
  })
]

courses[6] = [
  englishTopic(6, 1, 'World of work', 'Profesiones y cualidades · Present simple con adverbios · repaso de comparativos', {
    theory: [
      ['Jobs', 'Vet (veterinario), architect (arquitecto), journalist (periodista), mechanic (mecánico), pilot (piloto), chef (cocinero), farmer (granjero), scientist (científico).'],
      ['Qualities', 'Hard-working (trabajador), creative (creativo), patient (paciente), organised (organizado), confident (seguro de sí mismo).'],
      ['Adverbs', 'He works carefully. She speaks clearly. They usually start at eight.']
    ],
    vocabulary: [
      ['Jobs', [['Vet', 'veterinario', '🐶'], ['Architect', 'arquitecto', '📐'], ['Journalist', 'periodista', '📰'], ['Mechanic', 'mecánico', '🔧'], ['Pilot', 'piloto', '✈️'], ['Chef', 'cocinero', '👨‍🍳'], ['Farmer', 'granjero', '🚜'], ['Scientist', 'científico', '🔬']]],
      ['Qualities', [['Hard-working', 'trabajador', '💪'], ['Creative', 'creativo', '🎨'], ['Patient', 'paciente', '⏳'], ['Organised', 'organizado', '🗂️']]]
    ],
    grammar: [
      ['Present simple + time words', 'Rutinas de trabajo con every day, at weekends, usually…', 'A farmer gets up early every day.'],
      ['Adverbs of manner', 'Adjetivo + -ly describe cómo se hace algo.', 'A pilot flies carefully. / She speaks clearly.']
    ],
    games: {
      'Who works here?': ['Adivina la profesión.', [
        ['She looks after sick animals.', 'What is her job?', 'Vet', ['Chef', 'Pilot'], 'Vet: veterinaria.', '🐶'],
        ['He designs houses and buildings.', 'What is his job?', 'Architect', ['Mechanic', 'Farmer'], 'Architect: arquitecto.', '📐'],
        ['She writes news for a newspaper.', 'What is her job?', 'Journalist', ['Scientist', 'Vet'], 'Journalist: periodista.', '📰'],
        ['He repairs cars.', 'What is his job?', 'Mechanic', ['Architect', 'Chef'], 'Mechanic: mecánico.', '🔧'],
        ['She flies planes.', 'What is her job?', 'Pilot', ['Journalist', 'Farmer'], 'Pilot: piloto.', '✈️'],
        ['He cooks in a restaurant.', 'What is his job?', 'Chef', ['Vet', 'Scientist'], 'Chef: cocinero.', '👨‍🍳']
      ]],
      'Good at work': ['Elige la cualidad que necesita cada trabajo.', [
        ['A teacher waits calmly when students don’t understand.', 'What quality is it?', 'Patient', ['Creative', 'Confident'], 'Patient: paciente.', '⏳'],
        ['An artist has lots of new ideas.', 'What quality is it?', 'Creative', ['Organised', 'Patient'], 'Creative: creativo.', '🎨'],
        ['A farmer works from morning to night.', 'What quality is it?', 'Hard-working', ['Shy', 'Creative'], 'Hard-working: trabajador.', '💪'],
        ['A secretary keeps everything in order.', 'What quality is it?', 'Organised', ['Funny', 'Patient'], 'Organised: organizado.', '🗂️'],
        ['A singer isn’t nervous on stage.', 'What quality is it?', 'Confident', ['Shy', 'Organised'], 'Confident: seguro de sí mismo.', '🎤'],
        ['careful → ___', 'Choose the adverb.', 'carefully', ['carefuly', 'carefull'], 'Careful + ly: carefully.', '🔧']
      ]],
      'A day at work': ['Presente simple y adverbios.', [
        ['A pilot ___ all over the world.', 'Choose the word.', 'flies', ['fly', 'flys'], 'Fly con she/he: flies.', '✈️'],
        ['The vet usually ___ at nine o’clock.', 'Choose the word.', 'starts', ['start', 'starting'], 'He/she: starts.', '🐶'],
        ['Scientists ___ in laboratories.', 'Choose the word.', 'work', ['works', 'working'], 'They: work.', '🔬'],
        ['The chef cuts the vegetables ___ .', 'Choose the word.', 'quickly', ['quick', 'quicker'], 'Cómo lo hace: quickly.', '👨‍🍳'],
        ['A mechanic ___ work in an office. (no)', 'Choose the word.', 'doesn’t', ['don’t', 'isn’t'], 'He: doesn’t.', '🔧'],
        ['An architect’s job is ___ than mine. (interesting)', 'Choose the words.', 'more interesting', ['interestinger', 'most interesting'], 'Repaso de comparativos: more interesting.', '📐']
      ]]
    }
  }),
  englishTopic(6, 2, 'Our lives', 'Acontecimientos de la vida · Past simple regular e irregular · Did…?', {
    theory: [
      ['Life events', 'Be born (nacer), start school, learn to ride a bike, move house (mudarse), win a prize, travel abroad (viajar al extranjero), lose a tooth.'],
      ['Regular past', 'Verbo + -ed: start → started, move → moved, travel → travelled, learn → learned/learnt.'],
      ['Irregular past', 'be → was/were, win → won, lose → lost, begin → began, go → went.']
    ],
    vocabulary: [
      ['Life events', [['Be born', 'nacer', '👶'], ['Start school', 'empezar el colegio', '🏫'], ['Move house', 'mudarse', '🏠'], ['Win a prize', 'ganar un premio', '🏆'], ['Travel abroad', 'viajar al extranjero', '✈️'], ['Lose a tooth', 'perder un diente', '🦷']]]
    ],
    grammar: [
      ['Regular -ed', 'La mayoría de verbos añaden -ed en pasado.', 'We moved house in 2020.'],
      ['Irregular + Did…?', 'Algunos verbos cambian. En preguntas: Did + verbo base.', 'I won a prize. / Did you win a prize? Yes, I did.']
    ],
    games: {
      'Life stories': ['Reconoce cada acontecimiento.', [
        ['The day you came into the world.', 'What happened?', 'I was born.', ['I moved house.', 'I started school.'], 'Be born: nacer.', '👶'],
        ['Your family went to live in a new home.', 'What happened?', 'We moved house.', ['We travelled abroad.', 'We won a prize.'], 'Move house: mudarse.', '🏠'],
        ['You went to another country on holiday.', 'What did you do?', 'I travelled abroad.', ['I lost a tooth.', 'I was born.'], 'Travel abroad.', '✈️'],
        ['You were the best in a competition.', 'What happened?', 'I won a prize.', ['I moved house.', 'I started school.'], 'Win a prize: ganar un premio.', '🏆'],
        ['Your first day in a classroom.', 'What happened?', 'I started school.', ['I lost a tooth.', 'I won a prize.'], 'Start school.', '🏫'],
        ['A small tooth fell out of your mouth.', 'What happened?', 'I lost a tooth.', ['I was born.', 'I travelled abroad.'], 'Lose a tooth: perder un diente.', '🦷']
      ]],
      'Past forms': ['Elige la forma correcta del pasado.', [
        ['move', 'Past simple?', 'moved', ['moveed', 'moving'], 'Move + d: moved.', '🏠'],
        ['travel', 'Past simple?', 'travelled', ['travelt', 'travels'], 'En inglés británico se dobla la l: travelled.', '✈️'],
        ['win', 'Past simple?', 'won', ['winned', 'wan'], 'Win → won.', '🏆'],
        ['lose', 'Past simple?', 'lost', ['losed', 'loose'], 'Lose → lost.', '🦷'],
        ['begin', 'Past simple?', 'began', ['begined', 'begun'], 'Begin → began.', '▶️'],
        ['start', 'Past simple?', 'started', ['startd', 'start'], 'Start + ed: started.', '🏫']
      ]],
      'Did it happen?': ['Preguntas y respuestas en pasado.', [
        ['___ you travel abroad last year?', 'Choose the word.', 'Did', ['Do', 'Were'], 'Pregunta en pasado: Did.', '✈️'],
        ['Did she win the race? (no)', 'Choose the answer.', 'No, she didn’t.', ['No, she wasn’t.', 'No, she don’t.'], 'Respuesta corta: didn’t.', '🏃'],
        ['When ___ you born?', 'Choose the word.', 'were', ['did', 'was'], 'Born usa be: When were you born?', '👶'],
        ['I ___ born in Cartagena.', 'Choose the word.', 'was', ['were', 'did'], 'I was born: nací.', '📍'],
        ['Did they move house? (sí)', 'Choose the answer.', 'Yes, they did.', ['Yes, they moved.', 'Yes, they were.'], 'Respuesta corta: did.', '🏠'],
        ['He didn’t ___ a tooth.', 'Choose the word.', 'lose', ['lost', 'losed'], 'Tras didn’t, verbo base.', '🦷']
      ]]
    }
  }),
  englishTopic(6, 3, 'In the city', 'Lugares de la ciudad y transporte · Past simple de be y preguntas · How often…?', {
    theory: [
      ['City places', 'Museum, stadium, train station, airport, shopping centre, cathedral, harbour (puerto), town hall (ayuntamiento).'],
      ['Transport', 'By bus, by train, by tram, by underground (metro), by taxi, on foot (a pie), by bike.'],
      ['Past questions', 'Where were you yesterday? I was at the museum. How did you get there? We went by train.']
    ],
    vocabulary: [
      ['City', [['Museum', 'museo', '🏛️'], ['Stadium', 'estadio', '🏟️'], ['Train station', 'estación de tren', '🚉'], ['Airport', 'aeropuerto', '🛫'], ['Harbour', 'puerto', '⚓'], ['Town hall', 'ayuntamiento', '🏢']]],
      ['Transport', [['Bus', 'autobús', '🚌'], ['Tram', 'tranvía', '🚋'], ['Underground', 'metro', '🚇'], ['On foot', 'a pie', '🚶']]]
    ],
    grammar: [
      ['was / were', 'Pasado de be para decir dónde estabas.', 'Where were you on Saturday? I was at the stadium.'],
      ['How did you…?', 'Preguntas en pasado con did; respuesta con by o on foot.', 'How did you get there? By tram. / On foot.']
    ],
    games: {
      'City guide': ['Reconoce los lugares de la ciudad.', [
        ['Old objects and paintings are on display here.', 'Where are you?', 'At the museum', ['At the airport', 'At the stadium'], 'Museum: museo.', '🏛️'],
        ['You watch a football match here.', 'Where are you?', 'At the stadium', ['At the harbour', 'At the town hall'], 'Stadium: estadio.', '🏟️'],
        ['Planes take off and land here.', 'Where are you?', 'At the airport', ['At the train station', 'At the museum'], 'Airport: aeropuerto.', '🛫'],
        ['Boats and ships stop here. Cartagena has a big one!', 'Where are you?', 'At the harbour', ['At the stadium', 'At the airport'], 'Harbour: puerto.', '⚓'],
        ['The mayor works here.', 'Where are you?', 'At the town hall', ['At the museum', 'At the harbour'], 'Town hall: ayuntamiento.', '🏢'],
        ['You catch a train here.', 'Where are you?', 'At the train station', ['At the airport', 'At the town hall'], 'Train station.', '🚉']
      ]],
      'Getting around': ['Elige el medio de transporte.', [
        ['It travels under the ground in big cities.', 'What is it?', 'The underground', ['The tram', 'The taxi'], 'Underground: metro.', '🚇'],
        ['You walk.', 'How do you go?', 'On foot', ['By foot', 'In foot'], 'Se dice on foot.', '🚶'],
        ['It runs on rails in the street.', 'What is it?', 'A tram', ['A bus', 'A plane'], 'Tram: tranvía.', '🚋'],
        ['I go to school ___ bus.', 'Choose the word.', 'by', ['on', 'in'], 'Medio de transporte: by bus.', '🚌'],
        ['A yellow car that you pay to drive you.', 'What is it?', 'A taxi', ['A tram', 'An underground'], 'Taxi.', '🚕'],
        ['How often do you take the train?', 'Choose the answer.', 'I sometimes take it.', ['I take sometimes it.', 'Sometimes I takes it.'], 'Adverbio de frecuencia antes del verbo.', '🚉']
      ]],
      'Where were you?': ['Past simple de be y preguntas.', [
        ['Where ___ you yesterday?', 'Choose the word.', 'were', ['was', 'did'], 'You: were.', '❓'],
        ['I ___ at the museum.', 'Choose the word.', 'was', ['were', 'did'], 'I: was.', '🏛️'],
        ['___ she at the airport?', 'Choose the word.', 'Was', ['Were', 'Did'], 'She: Was.', '🛫'],
        ['Were they at the stadium? (no)', 'Choose the answer.', 'No, they weren’t.', ['No, they wasn’t.', 'No, they didn’t.'], 'They: weren’t.', '🏟️'],
        ['How ___ you get to the harbour?', 'Choose the word.', 'did', ['were', 'do'], 'Pregunta con verbo get en pasado: did.', '⚓'],
        ['We ___ there by tram.', 'Choose the word.', 'went', ['go', 'were'], 'Pasado de go: went.', '🚋']
      ]]
    }
  }),
  englishTopic(6, 4, 'Our environment', 'Medio ambiente y residuos · should / shouldn’t · have to / don’t have to', {
    theory: [
      ['Environment', 'Recycle (reciclar), reuse (reutilizar), reduce (reducir), litter (basura en el suelo), plastic, glass (vidrio), paper, rubbish bin (papelera).'],
      ['should / shouldn’t', 'Para dar consejos: You should recycle paper. You shouldn’t drop litter.'],
      ['have to / don’t have to', 'Obligación: We have to separate the rubbish. No es necesario: You don’t have to buy a new bag.']
    ],
    vocabulary: [
      ['Environment', [['Recycle', 'reciclar', '♻️'], ['Reuse', 'reutilizar', '🔁'], ['Reduce', 'reducir', '⬇️'], ['Litter', 'basura en el suelo', '🗑️'], ['Plastic', 'plástico', '🧴'], ['Glass', 'vidrio', '🍾'], ['Paper', 'papel', '📄'], ['Energy', 'energía', '⚡']]]
    ],
    grammar: [
      ['should / shouldn’t', 'Should + verbo base para aconsejar.', 'You should turn off the lights.'],
      ['have to / has to', 'Para obligaciones. Con he/she: has to. Sin obligación: don’t/doesn’t have to.', 'She has to recycle. / We don’t have to drive.']
    ],
    games: {
      'Green words': ['Reconoce el vocabulario del medio ambiente.', [
        ['You use something again instead of throwing it away.', 'What do you do?', 'Reuse', ['Reduce', 'Litter'], 'Reuse: reutilizar.', '🔁'],
        ['Paper and rubbish that people drop in the street.', 'What is it?', 'Litter', ['Energy', 'Glass'], 'Litter: basura tirada.', '🗑️'],
        ['Bottles for juice are often made of this. It can break.', 'What is it?', 'Glass', ['Plastic', 'Paper'], 'Glass: vidrio.', '🍾'],
        ['You put old things in special bins to make new things.', 'What do you do?', 'Recycle', ['Reduce', 'Reuse'], 'Recycle: reciclar.', '♻️'],
        ['You use less of something.', 'What do you do?', 'Reduce', ['Recycle', 'Reuse'], 'Reduce: reducir.', '⬇️'],
        ['Lights and computers need it to work.', 'What is it?', 'Energy', ['Litter', 'Glass'], 'Energy: energía.', '⚡']
      ]],
      'Should we?': ['Da consejos con should y shouldn’t.', [
        ['You leave the classroom.', 'What should you do?', 'You should turn off the lights.', ['You shouldn’t turn off the lights.', 'You should leave the lights on.'], 'Ahorrar energía.', '💡'],
        ['You have an empty plastic bottle.', 'What should you do?', 'You should recycle it.', ['You should drop it.', 'You shouldn’t recycle it.'], 'Al contenedor amarillo.', '🧴'],
        ['You see litter on the beach.', 'What should you do?', 'You should pick it up.', ['You shouldn’t pick it up.', 'You should leave it.'], 'Cuidar la playa.', '🏖️'],
        ['You are brushing your teeth.', 'What shouldn’t you do?', 'You shouldn’t leave the tap on.', ['You should leave the tap on.', 'You shouldn’t brush them.'], 'Ahorrar agua.', '🚰'],
        ['He ___ walk to school. It’s close. (consejo)', 'Choose the word.', 'should', ['shoulds', 'should to'], 'Should no cambia y va sin to.', '🚶'],
        ['We ___ waste paper.', 'Choose the word.', 'shouldn’t', ['don’t should', 'not should'], 'Negativa: shouldn’t.', '📄']
      ]],
      'Rules for the planet': ['Practica have to y don’t have to.', [
        ['In our school we ___ separate the rubbish. (es obligatorio)', 'Choose the words.', 'have to', ['has to', 'don’t have to'], 'We: have to.', '♻️'],
        ['She ___ take the glass to the green bin.', 'Choose the words.', 'has to', ['have to', 'haves to'], 'She: has to.', '🍾'],
        ['You ___ buy a new bag. Reuse this one! (no es necesario)', 'Choose the words.', 'don’t have to', ['doesn’t have to', 'haven’t to'], 'No es necesario: don’t have to.', '🛍️'],
        ['He ___ go by car. He can cycle. (no es necesario)', 'Choose the words.', 'doesn’t have to', ['don’t have to', 'hasn’t to'], 'He: doesn’t have to.', '🚲'],
        ['___ we have to recycle batteries?', 'Choose the word.', 'Do', ['Does', 'Have'], 'Preguntas con have to: Do we have to…?', '🔋'],
        ['“You don’t have to” means…', 'Choose the meaning.', 'No es necesario', ['Está prohibido', 'Es obligatorio'], 'Don’t have to: no hace falta, pero puedes.', '🤔']
      ]]
    }
  }),
  englishTopic(6, 5, 'Film', 'Géneros de cine · Comparativos y superlativos · repaso del pasado', {
    theory: [
      ['Film genres', 'Comedy (comedia), action film, science fiction (ciencia ficción), horror film (de miedo), cartoon (dibujos animados), musical, adventure film, documentary (documental).'],
      ['Film words', 'Actor, actress, director, screen (pantalla), ticket (entrada), popcorn (palomitas), special effects (efectos especiales).'],
      ['Comparing films', 'The comedy was funnier than the musical. It was the most exciting film of the year.']
    ],
    vocabulary: [
      ['Genres', [['Comedy', 'comedia', '😂'], ['Action film', 'película de acción', '💥'], ['Science fiction', 'ciencia ficción', '🚀'], ['Horror film', 'película de miedo', '👻'], ['Cartoon', 'dibujos animados', '🐭'], ['Documentary', 'documental', '🎥']]],
      ['Cinema', [['Actor', 'actor', '🎭'], ['Director', 'director', '🎬'], ['Ticket', 'entrada', '🎟️'], ['Popcorn', 'palomitas', '🍿']]]
    ],
    grammar: [
      ['Comparatives', 'Corto: -er than. Largo: more … than.', 'This film is longer than that one. / It’s more exciting than the book.'],
      ['Superlatives', 'Corto: the -est. Largo: the most…', 'It’s the funniest comedy. / It’s the most famous director.']
    ],
    games: {
      'At the cinema': ['Reconoce géneros y palabras del cine.', [
        ['There are spaceships, robots and aliens.', 'What genre is it?', 'Science fiction', ['Comedy', 'Documentary'], 'Science fiction: ciencia ficción.', '🚀'],
        ['It makes you laugh a lot.', 'What genre is it?', 'Comedy', ['Horror film', 'Action film'], 'Comedy: comedia.', '😂'],
        ['It shows real animals and real facts.', 'What genre is it?', 'Documentary', ['Cartoon', 'Musical'], 'Documentary: documental.', '🎥'],
        ['There are ghosts and it is scary.', 'What genre is it?', 'Horror film', ['Cartoon', 'Comedy'], 'Horror film: de miedo.', '👻'],
        ['The person who tells the actors what to do.', 'Who is it?', 'The director', ['The actor', 'The ticket'], 'Director: director.', '🎬'],
        ['You eat it while you watch a film.', 'What is it?', 'Popcorn', ['A ticket', 'A screen'], 'Popcorn: palomitas.', '🍿']
      ]],
      'Film review': ['Compara películas con comparativos.', [
        ['The comedy was ___ than the musical. (funny)', 'Choose the word.', 'funnier', ['funnyer', 'more funny'], 'Funny → funnier.', '😂'],
        ['The action film was ___ than the cartoon. (exciting)', 'Choose the words.', 'more exciting', ['excitinger', 'most exciting'], 'Largo: more exciting.', '💥'],
        ['This film is ___ than that one. (long)', 'Choose the word.', 'longer', ['longest', 'more long'], 'Long → longer.', '⏱️'],
        ['The book was ___ than the film. (good)', 'Choose the word.', 'better', ['gooder', 'best'], 'Good → better.', '📖'],
        ['The horror film was ___ than the documentary. (scary)', 'Choose the word.', 'scarier', ['scaryer', 'more scary'], 'Scary → scarier.', '👻'],
        ['Tickets are ___ on Wednesdays. (cheap)', 'Choose the word.', 'cheaper', ['cheapest', 'more cheap'], 'Cheap → cheaper.', '🎟️']
      ]],
      'The best film ever': ['Superlativos y repaso del pasado.', [
        ['It was ___ film of the year. (good)', 'Choose the words.', 'the best', ['the better', 'the goodest'], 'Good → the best.', '🏆'],
        ['She is ___ actress in the world. (famous)', 'Choose the words.', 'the most famous', ['the famousest', 'the more famous'], 'Largo: the most famous.', '🌟'],
        ['That was ___ cartoon I know. (funny)', 'Choose the words.', 'the funniest', ['the funnyest', 'the most funny'], 'Funny → the funniest.', '🐭'],
        ['___ you see the new film last weekend?', 'Choose the word.', 'Did', ['Do', 'Were'], 'Pasado: Did.', '🎬'],
        ['We ___ popcorn at the cinema.', 'Choose the word.', 'ate', ['eat', 'eated'], 'Eat → ate.', '🍿'],
        ['The special effects ___ amazing!', 'Choose the word.', 'were', ['was', 'did'], 'Plural en pasado: were.', '✨']
      ]]
    }
  }),
  englishTopic(6, 6, 'Technology', 'Dispositivos y acciones online · will / won’t para ofrecer, prometer y decidir · repaso del present continuous', {
    theory: [
      ['Devices', 'Laptop (portátil), tablet, smartphone, keyboard (teclado), mouse (ratón), printer (impresora), screen, charger (cargador).'],
      ['Online actions', 'Download (descargar), upload (subir), click, log in (iniciar sesión), send a message, search the internet, save a file.'],
      ['will / won’t', 'Ofrecer: I’ll help you. Prometer: I won’t share your password. Decidir al momento: I’ll print it now.']
    ],
    vocabulary: [
      ['Devices', [['Laptop', 'portátil', '💻'], ['Tablet', 'tableta', '📱'], ['Keyboard', 'teclado', '⌨️'], ['Mouse', 'ratón', '🖱️'], ['Printer', 'impresora', '🖨️'], ['Charger', 'cargador', '🔌']]],
      ['Online', [['Download', 'descargar', '⬇️'], ['Upload', 'subir', '⬆️'], ['Log in', 'iniciar sesión', '🔑'], ['Save', 'guardar', '💾']]]
    ],
    grammar: [
      ['will / ’ll', 'Para ofrecer ayuda, prometer o decidir en el momento.', 'I’ll carry the laptop for you. / I’ll call you tonight.'],
      ['won’t / Will you…?', 'Negativa: won’t. Pregunta: Will you…? Yes, I will.', 'I won’t tell anyone. / Will you help me? Yes, I will.']
    ],
    games: {
      'Tech words': ['Reconoce los dispositivos.', [
        ['You type letters and numbers with it.', 'What is it?', 'A keyboard', ['A mouse', 'A charger'], 'Keyboard: teclado.', '⌨️'],
        ['It puts your work on paper.', 'What is it?', 'A printer', ['A tablet', 'A keyboard'], 'Printer: impresora.', '🖨️'],
        ['Your phone has no battery. You need this.', 'What is it?', 'A charger', ['A mouse', 'A printer'], 'Charger: cargador.', '🔌'],
        ['You move it and click to choose things on the screen.', 'What is it?', 'A mouse', ['A keyboard', 'A tablet'], 'Mouse: ratón.', '🖱️'],
        ['A computer you can carry in a bag.', 'What is it?', 'A laptop', ['A printer', 'A charger'], 'Laptop: portátil.', '💻'],
        ['You put a photo from your tablet on the class blog.', 'What do you do?', 'Upload it', ['Download it', 'Print it'], 'Upload: subir a internet.', '⬆️']
      ]],
      'Online safely': ['Elige la acción online correcta.', [
        ['You get a file from the internet to your computer.', 'What do you do?', 'Download', ['Upload', 'Log in'], 'Download: descargar.', '⬇️'],
        ['You type your username and password.', 'What do you do?', 'Log in', ['Save', 'Print'], 'Log in: iniciar sesión.', '🔑'],
        ['You don’t want to lose your work.', 'What should you do?', 'Save the file', ['Delete the file', 'Close it'], 'Save: guardar.', '💾'],
        ['A stranger asks for your password.', 'What should you do?', 'Don’t share it.', ['Send it.', 'Post it online.'], 'Nunca compartas tu contraseña.', '🔒'],
        ['You look for information about volcanoes.', 'What do you do?', 'Search the internet', ['Upload a photo', 'Charge the phone'], 'Search: buscar.', '🔎'],
        ['You write to your friend on the tablet.', 'What do you do?', 'Send a message', ['Download a game', 'Print a photo'], 'Send a message: enviar un mensaje.', '✉️']
      ]],
      'I’ll help you!': ['Ofrece, promete y decide con will.', [
        ['“This laptop is heavy!” — “I ___ carry it.”', 'Choose the word.', '’ll', ['am', 'do'], 'Ofrecer ayuda: I’ll.', '💻'],
        ['“I promise I ___ share your password.”', 'Choose the word.', 'won’t', ['don’t', 'willn’t'], 'Prometer en negativa: won’t.', '🔒'],
        ['“The printer is free. I ___ print my project now.”', 'Choose the word.', '’ll', ['’m', 'do'], 'Decisión al momento: I’ll.', '🖨️'],
        ['___ you help me with the tablet?', 'Choose the word.', 'Will', ['Do', 'Are'], 'Pedir ayuda: Will you…?', '📱'],
        ['Will you call me later? (sí)', 'Choose the answer.', 'Yes, I will.', ['Yes, I do.', 'Yes, I’ll.'], 'Respuesta corta: Yes, I will.', '📞'],
        ['Look! She ___ a video now.', 'Choose the words.', 'is uploading', ['will upload', 'uploads'], 'Repaso: ahora mismo, present continuous.', '⬆️']
      ]]
    }
  })
]
