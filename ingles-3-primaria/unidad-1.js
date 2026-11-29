// Unidad 1 · Animals (3.º de Primaria)
// Formato de cada pregunta: [texto, pregunta, opciones (la correcta va primero), explicación]
const englishUnit1 = {
  title: '1. Animals',
  description: 'Vocabulario de animales y adjetivos · it is / they are · preguntas breves con Is it…? y Are they…?',
  theory: [
    ['Animales', 'parrot (loro), snake (serpiente), fish (pez), rabbit (conejo), dog (perro), cat (gato), turtle (tortuga), elephant (elefante), horse (caballo), bird (pájaro).'],
    ['It is / It isn’t', 'Se usa con un solo animal. It is a snake (Es una serpiente). It isn’t a fish (No es un pez).'],
    ['They are / They aren’t', 'Se usa con varios animales. They are parrots (Son loros). They aren’t horses (No son caballos).'],
    ['Adjetivos', 'big (grande), small (pequeño), fast (rápido), slow (lento), friendly (amigable), lazy (perezoso), noisy (ruidoso), colourful (colorido), scary (aterrador), funny (divertido).'],
    ['Preguntas breves', 'Is it a dog? Yes, it is. / No, it isn’t. Are they birds? Yes, they are. / No, they aren’t.']
  ],
  activities: {
    'Teoría': [],
    'Word Hangman': [],
    'Alphabet Tiles': [],
    'Identifica el animal': [
      ['It has feathers. It can fly and it can repeat words.', 'What is it?', ['a parrot', 'a fish', 'a horse'], 'Es un loro (parrot). Los loros tienen plumas y repiten palabras.'],
      ['It has no legs. It moves on the ground and it can hiss.', 'What is it?', ['a snake', 'a rabbit', 'a monkey'], 'Es una serpiente (snake). No tiene patas.'],
      ['It lives in water. It has fins and it swims.', 'What is it?', ['a fish', 'a bird', 'a cat'], 'Es un pez (fish). Vive en el agua.'],
      ['It has long ears and it likes carrots.', 'What is it?', ['a rabbit', 'a turtle', 'a dog'], 'Es un conejo (rabbit). Tiene las orejas largas.'],
      ['It is very big and grey. It has a long trunk.', 'What is it?', ['an elephant', 'a horse', 'a snake'], 'Es un elefante (elephant). Su trompa es muy larga.'],
      ['It has a shell on its back and it moves very slowly.', 'What is it?', ['a turtle', 'a snake', 'a fish'], 'Es una tortuga (turtle). Su caparazón la protege.'],
      ['It says “woof” and it is a friend of people.', 'What is it?', ['a dog', 'a cat', 'a lion'], 'Es un perro (dog). El perro dice “woof” (guau).'],
      ['It says “meow” and it likes to sleep all day.', 'What is it?', ['a cat', 'a dog', 'a horse'], 'Es un gato (cat). El gato dice “meow” (miau).']
    ],
    'Describe el animal': [
      ['The elephant is very ___. It has a very big body.', 'Choose the right adjective.', ['big', 'small', 'fast'], 'Big significa grande. El elefante es grande.'],
      ['The parrot is very ___. Its feathers are red, blue and green.', 'Choose the right adjective.', ['colourful', 'scary', 'lazy'], 'Colourful significa colorido.'],
      ['The snake is very ___. People are scared of it.', 'Choose the right adjective.', ['scary', 'friendly', 'funny'], 'Scary significa aterrador.'],
      ['The dog is very ___. It plays with the children.', 'Choose the right adjective.', ['friendly', 'noisy', 'slow'], 'Friendly significa amigable.'],
      ['The turtle is very ___. It walks very slowly.', 'Choose the right adjective.', ['slow', 'fast', 'noisy'], 'Slow significa lento.'],
      ['The horse is very ___. It runs very fast.', 'Choose the right adjective.', ['fast', 'lazy', 'small'], 'Fast significa rápido.'],
      ['The cat is very ___. It sleeps all day.', 'Choose the right adjective.', ['lazy', 'fast', 'noisy'], 'Lazy significa perezoso.'],
      ['The monkey is very ___. It climbs trees and it makes us laugh.', 'Choose the right adjective.', ['funny', 'scary', 'slow'], 'Funny significa divertido.']
    ],
    'Singular o plural': [
      ['There is one parrot in the tree.', 'Which sentence is correct?', ['It is a parrot.', 'They are a parrot.', 'It are a parrot.'], 'Con un solo animal se usa it is (es). Parrot está en singular.'],
      ['There are three parrots in the tree.', 'Which sentence is correct?', ['They are parrots.', 'It is parrots.', 'They is parrots.'], 'Con varios animales se usa they are (son). Parrots está en plural.'],
      ['There is one snake in the grass.', 'Which sentence is correct?', ['It isn’t a fish. It is a snake.', 'They aren’t a fish. They are a snake.', 'It aren’t a fish.'], 'Con un solo animal se usa it isn’t (no es) e it is (es).'],
      ['There are two fish in the pond.', 'Which sentence is correct?', ['They are fish.', 'It is fish.', 'They is fish.'], 'Fish no cambia en plural: they are fish (son peces).'],
      ['There are four dogs in the park.', 'Which sentence is correct?', ['They aren’t cats. They are dogs.', 'It isn’t cats. It is dogs.', 'They is dogs.'], 'Con varios animales se usa they aren’t (no son) y they are (son).'],
      ['There is one turtle by the lake.', 'Which sentence is correct?', ['It is a turtle.', 'They are a turtle.', 'It are a turtle.'], 'Un solo animal: it is (es).'],
      ['There are two elephants near the river.', 'Which sentence is correct?', ['They aren’t small. They are big.', 'It isn’t small. It is big.', 'They isn’t small.'], 'Con varios animales: they aren’t (no son) y they are (son).'],
      ['There are two monkeys in the tree.', 'Which sentence is correct?', ['They are monkeys.', 'It is monkeys.', 'They is monkeys.'], 'Con dos animales se usa they are (son monos).']
    ],
    'Preguntas breves': [
      ['Look at the animal. It is a horse. Is it a horse?', 'Choose the short answer.', ['Yes, it is.', 'No, it isn’t.', 'Yes, they are.'], 'Con un animal se responde con it: Yes, it is (sí, lo es).'],
      ['The animal is a dog. Is it a cat?', 'Choose the short answer.', ['No, it isn’t.', 'Yes, it is.', 'No, they aren’t.'], 'Is it…? se responde con it: No, it isn’t (no lo es).'],
      ['There are three snakes. Are they snakes?', 'Choose the short answer.', ['Yes, they are.', 'No, it isn’t.', 'Yes, it is.'], 'Are they…? se responde con they: Yes, they are (sí lo son).'],
      ['There is one bird. Are they birds?', 'Choose the short answer.', ['No, it isn’t. It is a bird.', 'Yes, they are.', 'No, they aren’t.'], 'Con un solo animal la pregunta correcta es Is it a bird? (¿Es un pájaro?).'],
      ['Look at the rabbits. Are they rabbits?', 'Choose the short answer.', ['Yes, they are.', 'Yes, it is.', 'No, it isn’t.'], 'Con varios animales se responde con they: Yes, they are.'],
      ['There is one fish in the water. Is it a fish?', 'Choose the short answer.', ['Yes, it is.', 'No, they aren’t.', 'Yes, they are.'], 'Con un solo animal se responde con it: Yes, it is.'],
      ['There are two cats in the garden. Are they cats?', 'Choose the short answer.', ['Yes, they are.', 'No, it isn’t.', 'Yes, it is.'], 'Con dos animales se responde con they: Yes, they are.'],
      ['A horse is in the field. Is it a dog?', 'Choose the short answer.', ['No, it isn’t.', 'Yes, it is.', 'No, they aren’t.'], 'Con un solo animal se responde con it: No, it isn’t (no lo es).']
    ]
  }
};
