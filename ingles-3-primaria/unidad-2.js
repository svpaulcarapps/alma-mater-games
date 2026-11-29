// Unidad 2 · Bedroom (3.º de Primaria)
// Formato de cada pregunta: [texto, pregunta, opciones (la correcta va primero), explicación]
const englishUnit2 = {
  title: '2. Bedroom',
  description: 'Muebles y objetos · This is / These are con my y our · Is there…? · in, on, under, next to, between.',
  theory: [
    ['Muebles y objetos', 'bed (cama), wardrobe (armario), desk (escritorio), chair (silla), lamp (lámpara), clock (reloj), rug (alfombra), pillow (almohada), poster (póster), bookcase (estantería), window (ventana), teddy bear (osito de peluche).'],
    ['This is / These are', 'This is my bed (Esta es mi cama). These are our posters (Estos son nuestros pósters).'],
    ['my y our', 'my significa mi o mis (de yo). our significa nuestro, nuestra, nuestros o nuestras (de nosotros).'],
    ['Is there…? / There is', 'Is there a lamp? Yes, there is (sí, hay). / No, there isn’t (no, no hay).'],
    ['Preposiciones', 'in (dentro de), on (encima de), under (debajo de), next to (al lado de), between (entre dos cosas).']
  ],
  activities: {
    'Teoría': [],
    'Word Hangman': [],
    'Alphabet Tiles': [],
    'Reconoce el objeto': [
      ['You sleep on it at night.', 'What is it?', ['a bed', 'a desk', 'a bookcase'], 'Es una cama (bed).'],
      ['You keep your clothes inside it.', 'What is it?', ['a wardrobe', 'a lamp', 'a rug'], 'Es un armario (wardrobe).'],
      ['You write and study at it.', 'What is it?', ['a desk', 'a chair', 'a clock'], 'Es un escritorio (desk).'],
      ['It gives you light when you read.', 'What is it?', ['a lamp', 'a pillow', 'a poster'], 'Es una lámpara (lamp).'],
      ['It shows the time on the wall.', 'What is it?', ['a clock', 'a window', 'a teddy bear'], 'Es un reloj (clock).'],
      ['You put your books on it.', 'What is it?', ['a bookcase', 'a rug', 'a pillow'], 'Es una estantería (bookcase).'],
      ['It is soft and you rest your head on it.', 'What is it?', ['a pillow', 'a chair', 'a window'], 'Es una almohada (pillow).'],
      ['It is soft and it is your favourite toy bear.', 'What is it?', ['a teddy bear', 'a rug', 'a desk'], 'Es un osito de peluche (teddy bear).']
    ],
    'Esto es o estos son': [
      ['Point to one lamp.', 'Complete: ___ is my lamp.', ['This', 'These', 'Is'], 'Con un solo objeto se usa This is (Esto es).'],
      ['Point to two posters.', 'Complete: ___ are our posters.', ['These', 'This', 'Are'], 'Con varios objetos se usa These are (Estos son).'],
      ['Look at the window in the room.', 'Complete: ___ is our window.', ['This', 'These', 'Are'], 'Con un solo objeto se usa This is. Our significa nuestro.'],
      ['Look at the teddy bears on the bed.', 'Complete: ___ are my teddy bears.', ['These', 'This', 'Is'], 'Con varios objetos se usa These are. My significa mi o mis.'],
      ['We share the room. Which word goes with bedroom?', 'Complete: This is ___ bedroom. We share it.', ['our', 'my', 'these'], 'Cuando hablas de un espacio compartido con otras personas usas our (nuestro).'],
      ['It belongs only to you.', 'Complete: This is ___ desk.', ['my', 'our', 'these'], 'Cuando el objeto es tuyo solo, usas my (mi).'],
      ['Two chairs are next to the desk.', 'Complete: ___ are our chairs.', ['These', 'This', 'Is'], 'Con varios objetos se usa These are (Estos son).'],
      ['Look at the clock on the wall.', 'Complete: ___ is my clock.', ['This', 'These', 'Are'], 'Con un solo objeto se usa This is (Esto es).']
    ],
    'Hay o no hay': [
      ['There is a rug on the floor.', 'Is there a rug?', ['Yes, there is.', 'No, there isn’t.', 'Yes, there are.'], 'Con un objeto se responde Yes, there is (sí, hay).'],
      ['There isn’t a clock on the wall.', 'Is there a clock on the wall?', ['No, there isn’t.', 'Yes, there is.', 'No, there aren’t.'], 'La respuesta negativa es No, there isn’t (no, no hay).'],
      ['There is a desk in the room.', 'Is there a desk in the room?', ['Yes, there is.', 'No, there isn’t.', 'Yes, there are.'], 'Con un objeto en singular se usa there is.'],
      ['There is no bookcase in the room.', 'Is there a bookcase?', ['No, there isn’t.', 'Yes, there is.', 'No, it isn’t.'], 'Cuando no hay nada, la respuesta es No, there isn’t.'],
      ['Look: a lamp, a bed and a window.', 'Is there a lamp?', ['Yes, there is.', 'No, there isn’t.', 'Yes, it is.'], 'Hay una lámpara, así que Yes, there is.'],
      ['There is a teddy bear on the bed.', 'Is there a teddy bear on the bed?', ['Yes, there is.', 'No, there isn’t.', 'Yes, it is.'], 'Para preguntar por la existencia usas Is there…? y responde con there.'],
      ['There isn’t a wardrobe here.', 'Is there a wardrobe here?', ['No, there isn’t.', 'Yes, there is.', 'No, it isn’t.'], 'No hay armario, así que No, there isn’t.'],
      ['There is a pillow on the chair.', 'Is there a pillow on the chair?', ['Yes, there is.', 'No, there isn’t.', 'Yes, there are.'], 'Hay una almohada en la silla: Yes, there is.']
    ],
    'Dónde está': [
      ['The teddy bear is inside the wardrobe.', 'Where is the teddy bear?', ['in the wardrobe', 'on the wardrobe', 'under the wardrobe'], 'Inside significa dentro, así que se usa in (en / dentro de).'],
      ['The cat sleeps under the bed.', 'Where is the cat?', ['under the bed', 'on the bed', 'next to the bed'], 'Under significa debajo de.'],
      ['The book is on the desk.', 'Where is the book?', ['on the desk', 'under the desk', 'between the chairs'], 'On significa encima de.'],
      ['The lamp is next to the bed.', 'Where is the lamp?', ['next to the bed', 'in the bed', 'under the bed'], 'Next to significa al lado de.'],
      ['The pillow is between the chairs.', 'Where is the pillow?', ['between the chairs', 'under the chairs', 'on the chairs'], 'Between significa entre dos cosas.'],
      ['The poster is on the wall.', 'Where is the poster?', ['on the wall', 'under the wall', 'in the wall'], 'El póster está encima de la pared, así que on the wall.'],
      ['The rug is under the desk.', 'Where is the rug?', ['under the desk', 'on the desk', 'next to the wardrobe'], 'La alfombra está debajo del escritorio: under the desk.'],
      ['The window is next to the bookcase.', 'Where is the window?', ['next to the bookcase', 'between the bookcase', 'under the bookcase'], 'Next to indica que está al lado de la estantería.']
    ]
  }
};
