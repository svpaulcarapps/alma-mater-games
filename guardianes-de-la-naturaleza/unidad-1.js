const lifePractice = rows => rows.map(([prompt, answer, distractors, explanation]) =>
  [prompt, '', [answer, ...distractors], explanation])

const lifeGames = {
  '¿Está vivo?': ['seres-vivos', 4, 'Distingue los seres vivos de los elementos inertes.', null, 6],
  'Las funciones vitales': ['funciones-vitales', 7, 'Identifica nutrición, relación y reproducción en pequeñas escenas.', null, 6],
  'Células y reinos': ['celulas-y-reinos', 6, 'Clasifica los seres vivos y distingue cuántas células tienen.', null, 6],
  'Explora los ecosistemas': ['ecosistemas', 8, 'Descubre cómo se relacionan los seres vivos con el entorno.', null, 6]
}

const firstNatureUnit = {
  title: '1. Se hace camino al mirar',
  description: 'Explora los seres vivos, sus funciones y los ecosistemas que los rodean.',
  theory: [
    ['Seres vivos y elementos inertes', 'Los seres vivos realizan las funciones vitales. El agua, la luz, el aire y las rocas son elementos inertes del entorno.'],
    ['Las tres funciones vitales', 'Con la nutrición consiguen materia y energía, con la relación perciben cambios y responden, y con la reproducción pueden originar nuevos seres vivos.'],
    ['Una célula o muchas', 'Los seres unicelulares tienen una sola célula. Los pluricelulares están formados por muchas células.'],
    ['Los reinos del libro', 'El libro usa un esquema de cinco reinos: animales, plantas, hongos, protoctistas y moneras. En este esquema se incluyen las bacterias en moneras y muchas algas en protoctistas.'],
    ['El ecosistema', 'Incluye los seres vivos, el medio físico y las relaciones entre ellos. Los bosques son ecosistemas terrestres y los arrecifes son acuáticos.']
  ],
  activities: {
    'Teoría': [],
    '¿Está vivo?': lifePractice([
      ['En el huerto hay una tomatera, una piedra y una regadera. ¿Cuál es un ser vivo?', 'La tomatera', ['La piedra','La regadera'], 'La tomatera es una planta y realiza las funciones vitales.'],
      ['¿Cuál de estos elementos es inerte?', 'El agua de un charco', ['El pato','El junco'], 'El agua es un componente del medio. El pato y el junco son seres vivos.'],
      ['Una planta trepadora pasa la mañana quieta. ¿Está viva?', 'Sí, es una planta que realiza las funciones vitales', ['No, porque no camina','Solo si alguien la mueve'], 'Desplazarse no es necesario para ser un ser vivo.'],
      ['¿Qué dos ejemplos corresponden a seres vivos?', 'Una encina y un gorrión', ['Una roca y un gorrión','Una encina y el aire'], 'La encina es una planta y el gorrión es un animal.'],
      ['En una charca hay barro, agua y renacuajos. ¿Qué seres están creciendo?', 'Los renacuajos', ['El barro','El agua'], 'Los renacuajos se desarrollan hasta convertirse en adultos.'],
      ['Verdadero o falso. La luz del Sol es un ser vivo.', 'Falso', ['Verdadero'], 'La luz es un componente inerte, aunque muchas plantas la necesitan.'],
      ['Las setas crecen tras varios días de lluvia. ¿Forman parte de un ser vivo?', 'Sí, forman parte de un hongo', ['No, porque no tienen patas','No, son rocas blandas'], 'Una seta es una estructura que producen algunos hongos.'],
      ['Un carrito rueda cuesta abajo sin que nadie lo empuje. ¿Por qué sigue siendo inerte?', 'Porque el movimiento no es una función vital por sí solo', ['Porque solo se mueve de día','Porque tiene ruedas pequeñas'], 'Hay objetos que se mueven y seres vivos que no se desplazan.']
    ]),
    'Las funciones vitales': lifePractice([
      ['Un conejo come hierba al atardecer. ¿Qué función vital está realizando?', 'Nutrición', ['Relación','Reproducción'], 'Al comer, el conejo obtiene materia y energía.'],
      ['Un caracol se esconde cuando algo roza sus antenas. ¿Qué función realiza al responder al contacto?', 'Relación', ['Nutrición','Reproducción'], 'Percibe un cambio en el entorno y responde.'],
      ['Una mariposa adulta deposita huevos en una hoja. ¿Con qué función se relaciona?', 'Reproducción', ['Relación','Nutrición'], 'De los huevos podrán salir nuevos individuos.'],
      ['En primavera, una planta fabrica su alimento con ayuda de la luz. ¿Qué función cumple?', 'Nutrición', ['Reproducción','Relación'], 'Fabricar alimento forma parte de la nutrición de las plantas.'],
      ['Una planta se inclina hacia la ventana al crecer. ¿Qué función muestra al responder a la luz?', 'Relación', ['Nutrición','Reproducción'], 'Responder a la luz es una forma de relación.'],
      ['Una bacteria se divide y forma dos células que viven por separado. ¿Qué función realiza?', 'Reproducción', ['Relación','Nutrición'], 'La división puede dar lugar a dos nuevos individuos.'],
      ['Un lagarto nota que se acerca un gato y se esconde. ¿Qué ha ocurrido?', 'Percibió un cambio y respondió', ['Formó un nuevo individuo','Fabricó alimento con luz'], 'Percibir y responder forma parte de la función de relación.'],
      ['Un topillo primero come semillas y luego huye al oír un ruido. ¿Qué funciones hizo en ese orden?', 'Nutrición y relación', ['Relación y reproducción','Reproducción y nutrición'], 'Comer aporta nutrientes y huir ante un ruido es una respuesta.']
    ]),
    'Células y reinos': lifePractice([
      ['Observas un ser vivo formado por una sola célula. ¿Cómo se llama?', 'Unicelular', ['Pluricelular','Inerte'], 'Uni- significa uno. Un ser unicelular tiene una célula.'],
      ['Una margarita está formada por muchas células. ¿Cómo se clasifica?', 'Pluricelular', ['Unicelular','Inerte'], 'Pluri- indica muchas.'],
      ['¿En qué reino de los cinco del libro se agrupan las bacterias?', 'Moneras', ['Hongos','Animales'], 'En el esquema del libro, las bacterias se incluyen en moneras.'],
      ['Una levadura hace crecer la masa del pan. ¿A qué reino pertenece?', 'Hongos', ['Plantas','Moneras'], 'La levadura es un hongo unicelular.'],
      ['¿En qué reino del libro se agrupa un paramecio, que vive en el agua y tiene una sola célula?', 'Protoctistas', ['Plantas','Animales'], 'En el esquema de cinco reinos, el paramecio es un protoctista.'],
      ['Una tomatera fabrica su propio alimento con la luz. ¿A qué reino pertenece?', 'Plantas', ['Animales','Hongos'], 'La tomatera es una planta.'],
      ['Un pulpo se alimenta de otros seres vivos. ¿A qué reino pertenece?', 'Animales', ['Protoctistas','Hongos'], 'El pulpo es un animal marino.'],
      ['Compara una levadura con una seta. ¿Qué tienen en común?', 'Ambas pertenecen al reino de los hongos', ['Ambas son plantas','Ambas son bacterias'], 'Las levaduras y los hongos que producen setas pertenecen al mismo reino.']
    ]),
    'Explora los ecosistemas': lifePractice([
      ['Un arrecife de coral está bajo el mar. ¿Qué tipo de ecosistema es?', 'Acuático', ['Terrestre','Solo aéreo'], 'El medio principal de un arrecife es el agua.'],
      ['Una pradera está cubierta de hierba y tiene mariposas. ¿Qué tipo de ecosistema es?', 'Terrestre', ['Acuático','Marino'], 'El medio principal de la pradera es terrestre.'],
      ['¿Qué conjunto describe un ecosistema completo?', 'Los seres vivos, el medio físico y sus relaciones', ['Solo los animales de un lugar','Solo el agua y las rocas'], 'Un ecosistema incluye el medio físico, los seres vivos y cómo se relacionan.'],
      ['En un bosque hay agua, suelo, ardillas y robles. ¿Qué pareja pertenece al medio físico?', 'Agua y suelo', ['Ardillas y robles','Suelo y ardillas'], 'El agua y el suelo son elementos del medio físico.'],
      ['Un petirrojo come una lombriz en el jardín. ¿Qué estás observando?', 'Una relación entre dos seres vivos', ['Dos elementos inertes','Una relación entre dos rocas'], 'Alimentarse de otro ser vivo es una relación dentro del ecosistema.'],
      ['Una charca se seca tras muchas semanas sin llover. ¿Qué afecta directamente a los renacuajos?', 'La disminución del agua', ['El cambio de nombre de la charca','El tamaño de las nubes dibujadas'], 'Cuando cambia el medio, cambian las condiciones para los seres vivos.'],
      ['Los juncos de una laguna necesitan luz para crecer. ¿Qué papel desempeña la luz?', 'Es un elemento inerte del medio', ['Es un animal del ecosistema','Es una planta pequeña'], 'Aunque no está viva, la luz influye en los seres vivos.'],
      ['¿Qué característica comparten un bosque y una charca?', 'En ambos interactúan seres vivos y elementos del medio', ['Los dos son acuáticos','En ninguno viven plantas'], 'En todos los ecosistemas hay relaciones entre seres vivos y su medio.']
    ])
  }
}
