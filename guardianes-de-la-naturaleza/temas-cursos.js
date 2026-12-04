// Temas de Ciencias de la Naturaleza: 3.º (unidades 3-6), 4.º, 5.º y 6.º de Primaria.
// Siguen las unidades y los objetivos de Edelvives Digital Plus (FanFest, Murcia). Cada tema es una sección.
// Formato de cada reto: [texto, pregunta, respuesta correcta, [distractores], explicación]
gameCatalog['Teoría'][2] = 'Repasa las ideas principales del tema.'
const natureTopic = (course, number, title, description, theory, games) => {
  const activities = {'Teoría': []}
  let index = 0
  for (const [name, [summary, rows]] of Object.entries(games)) {
    gameCatalog[name] ??= ['naturales-' + course + '-' + number + '-' + (index + 1), [3, 4, 6, 7, 8][(number + index) % 5], summary, (number + index) % 6, 6]
    activities[name] = rows.map(([text, question, answer, wrong, explanation]) => [text, question, [answer, ...wrong], explanation])
    index++
  }
  return {title: number + '. ' + title, description, theory, activities}
}

courses[3].push(
  natureTopic(3, 3, 'Pelo, pico, pata', 'Los animales vertebrados · Grupos, alimentación y reproducción.', [
    ['Los vertebrados', 'Tienen esqueleto interno con columna vertebral. Son cinco grupos: peces, anfibios, reptiles, aves y mamíferos.'],
    ['Cómo se alimentan', 'Los herbívoros comen plantas, los carnívoros comen otros animales y los omnívoros comen de todo.'],
    ['Cómo se reproducen', 'Los ovíparos nacen de huevos que se desarrollan fuera de la madre. Los vivíparos se desarrollan dentro de la madre. Casi todos los mamíferos son vivíparos.']
  ], {
    '¿Qué vertebrado es?': ['Clasifica cada animal en su grupo.', [
      ['Tiene plumas, pico y pone huevos.', '¿A qué grupo pertenece?', 'Aves', ['Reptiles', 'Mamíferos'], 'Las plumas y el pico son propios de las aves.'],
      ['Respira por branquias, tiene aletas y escamas.', '¿A qué grupo pertenece?', 'Peces', ['Anfibios', 'Reptiles'], 'Los peces viven en el agua y respiran por branquias.'],
      ['De pequeña vive en el agua y de adulta en tierra. Su piel es fina y húmeda.', '¿A qué grupo pertenece?', 'Anfibios', ['Peces', 'Reptiles'], 'La rana es un anfibio: cambia al crecer (metamorfosis).'],
      ['Tiene la piel cubierta de escamas duras y se arrastra.', '¿A qué grupo pertenece?', 'Reptiles', ['Anfibios', 'Aves'], 'Serpientes, lagartos y tortugas son reptiles.'],
      ['Tiene pelo y las crías se alimentan de leche.', '¿A qué grupo pertenece?', 'Mamíferos', ['Aves', 'Peces'], 'La leche materna es exclusiva de los mamíferos.'],
      ['El delfín vive en el mar, tiene pulmones y amamanta a sus crías.', '¿A qué grupo pertenece?', 'Mamíferos', ['Peces', 'Reptiles'], 'Aunque viva en el agua, el delfín es un mamífero.']
    ]],
    'Herbívoro, carnívoro u omnívoro': ['Descubre qué come cada animal.', [
      ['La vaca solo come hierba.', '¿Cómo se alimenta?', 'Herbívoro', ['Carnívoro', 'Omnívoro'], 'Los herbívoros se alimentan de plantas.'],
      ['El león caza cebras y antílopes.', '¿Cómo se alimenta?', 'Carnívoro', ['Herbívoro', 'Omnívoro'], 'Los carnívoros comen otros animales.'],
      ['El oso come peces, miel y frutos.', '¿Cómo se alimenta?', 'Omnívoro', ['Herbívoro', 'Carnívoro'], 'Los omnívoros comen animales y plantas.'],
      ['El conejo come zanahorias y hojas.', '¿Cómo se alimenta?', 'Herbívoro', ['Omnívoro', 'Carnívoro'], 'El conejo es herbívoro.'],
      ['El águila caza ratones y serpientes.', '¿Cómo se alimenta?', 'Carnívoro', ['Herbívoro', 'Omnívoro'], 'Las aves rapaces son carnívoras.'],
      ['Las personas comemos verduras, fruta, carne y pescado.', '¿Cómo nos alimentamos?', 'Omnívoros', ['Herbívoros', 'Carnívoros'], 'Los seres humanos somos omnívoros.']
    ]],
    'Ovíparo o vivíparo': ['Clasifica según cómo nacen.', [
      ['La gallina pone huevos y los incuba.', '¿Cómo se reproduce?', 'Ovípara', ['Vivípara', 'Por esporas'], 'Ovíparos: las crías nacen de huevos.'],
      ['La cría del perro se desarrolla dentro de su madre.', '¿Cómo se reproduce?', 'Vivíparo', ['Ovíparo', 'Por esporas'], 'Vivíparos: se desarrollan dentro de la madre.'],
      ['La tortuga entierra sus huevos en la arena.', '¿Cómo se reproduce?', 'Ovípara', ['Vivípara', 'Por esquejes'], 'Los reptiles suelen ser ovíparos.'],
      ['El ornitorrinco es un mamífero que pone huevos.', '¿Qué tiene de especial?', 'Es un mamífero ovíparo', ['Es un ave', 'Es un pez'], 'Es una excepción: mamífero que pone huevos.'],
      ['La rana pone muchos huevos en el agua.', '¿Cómo se reproduce?', 'Ovípara', ['Vivípara', 'Por esporas'], 'Los anfibios son ovíparos.'],
      ['¿Qué tienen en común todos los vertebrados?', 'Elige la respuesta.', 'Columna vertebral', ['Plumas', 'Pelo'], 'La columna vertebral forma parte de su esqueleto interno.']
    ]]
  }),
  natureTopic(3, 4, 'Por tierra, mar y aire', 'Los ecosistemas terrestres y acuáticos · Sus componentes y funciones.', [
    ['El ecosistema', 'Un ecosistema está formado por los seres vivos, el medio en el que viven (agua, suelo, aire, luz) y las relaciones entre ellos.'],
    ['Ecosistemas terrestres', 'El bosque, la pradera, el desierto y la montaña son ecosistemas terrestres.'],
    ['Ecosistemas acuáticos', 'Pueden ser de agua salada, como el mar, o de agua dulce, como ríos, lagos y lagunas.']
  ], {
    '¿Qué ecosistema es?': ['Reconoce cada ecosistema.', [
      ['Hay muchos árboles, sombra y suelo húmedo.', '¿Qué ecosistema es?', 'Un bosque', ['Un desierto', 'Un mar'], 'El bosque es un ecosistema terrestre con muchos árboles.'],
      ['Llueve muy poco y hay cactus y arena.', '¿Qué ecosistema es?', 'Un desierto', ['Una pradera', 'Un río'], 'En el desierto el agua escasea.'],
      ['El agua es salada y viven peces, algas y delfines.', '¿Qué ecosistema es?', 'El mar', ['Un lago', 'Un bosque'], 'El mar es un ecosistema acuático de agua salada.'],
      ['El agua dulce corre desde la montaña.', '¿Qué ecosistema es?', 'Un río', ['El mar', 'Un desierto'], 'Los ríos son ecosistemas de agua dulce.'],
      ['Grandes extensiones de hierba con pocos árboles.', '¿Qué ecosistema es?', 'Una pradera', ['Un bosque', 'Una laguna'], 'En la pradera predominan las hierbas.'],
      ['El Mar Menor es una laguna de agua salada en la Región de Murcia.', '¿Qué tipo de ecosistema es?', 'Acuático', ['Terrestre', 'Humanizado sin agua'], 'Es un ecosistema acuático muy valioso.']
    ]],
    'Componentes del ecosistema': ['Distingue seres vivos y medio físico.', [
      ['La luz del sol', '¿Qué componente es?', 'Medio físico', ['Ser vivo', 'Ninguno'], 'La luz es un elemento inerte del medio.'],
      ['Un pino', '¿Qué componente es?', 'Ser vivo', ['Medio físico', 'Roca'], 'Las plantas son seres vivos.'],
      ['El agua del río', '¿Qué componente es?', 'Medio físico', ['Ser vivo', 'Animal'], 'El agua forma parte del medio físico.'],
      ['Una seta', '¿Qué componente es?', 'Ser vivo', ['Medio físico', 'Mineral'], 'Los hongos son seres vivos.'],
      ['El suelo y las rocas', '¿Qué componente es?', 'Medio físico', ['Ser vivo', 'Planta'], 'Suelo y rocas son inertes.'],
      ['El conejo se come la hierba y el zorro se come al conejo.', '¿Qué describe?', 'Las relaciones entre seres vivos', ['El medio físico', 'Un ecosistema sin vida'], 'Es una cadena alimentaria.']
    ]],
    'Cuidamos los ecosistemas': ['Elige cómo proteger el entorno.', [
      ['Vas de excursión al monte.', '¿Qué debes hacer con la basura?', 'Llevarla contigo hasta una papelera', ['Dejarla bajo una piedra', 'Enterrarla'], 'Debemos dejar el entorno limpio.'],
      ['Un río recibe aguas sucias de una fábrica.', '¿Qué ocurre?', 'Se contamina y mueren seres vivos', ['El río crece más', 'No pasa nada'], 'La contaminación daña los ecosistemas.'],
      ['Una ciudad, con calles, edificios y parques.', '¿Qué tipo de ecosistema es?', 'Humanizado', ['Natural', 'Acuático'], 'Los ecosistemas humanizados están transformados por las personas.'],
      ['Un bosque sin carreteras ni casas.', '¿Qué tipo de ecosistema es?', 'Natural', ['Humanizado', 'Artificial'], 'No ha sido transformado por las personas.'],
      ['¿Qué daña más un bosque?', 'Elige la respuesta.', 'Un incendio', ['La lluvia', 'Los pájaros'], 'Los incendios destruyen el hábitat de muchos seres vivos.'],
      ['¿Qué ayuda al mar?', 'Elige la respuesta.', 'Usar menos plásticos', ['Tirar bolsas a la playa', 'Pescar crías'], 'Los plásticos acaban en el mar y dañan a los animales.']
    ]]
  }),
  natureTopic(3, 5, 'Historias de las cosas cotidianas', 'La materia: estados, propiedades, mezclas, cambios y materiales.', [
    ['La materia', 'Todo lo que tiene masa y ocupa un lugar es materia. Puede estar en estado sólido, líquido o gaseoso.'],
    ['Propiedades', 'Generales: masa y volumen. Específicas: color, dureza, flexibilidad, transparencia…'],
    ['Mezclas y cambios', 'Las mezclas se separan con filtración, tamizado, imantación o evaporación. Los cambios físicos no cambian la sustancia; los químicos, sí (por ejemplo, quemar papel).'],
    ['Materiales', 'Naturales (madera, lana, piedra) o artificiales, fabricados por las personas (plástico, vidrio).']
  ], {
    'Sólido, líquido o gas': ['Identifica el estado de la materia.', [
      ['Un cubito de hielo', '¿En qué estado está?', 'Sólido', ['Líquido', 'Gaseoso'], 'El hielo es agua en estado sólido.'],
      ['El zumo en un vaso', '¿En qué estado está?', 'Líquido', ['Sólido', 'Gaseoso'], 'Los líquidos toman la forma del recipiente.'],
      ['El vapor que sale de la olla', '¿En qué estado está?', 'Gaseoso', ['Sólido', 'Líquido'], 'El vapor es agua en estado gaseoso.'],
      ['El aire de un globo', '¿En qué estado está?', 'Gaseoso', ['Líquido', 'Sólido'], 'El aire es un gas.'],
      ['Una piedra', '¿En qué estado está?', 'Sólido', ['Gaseoso', 'Líquido'], 'Los sólidos tienen forma propia.'],
      ['¿Qué estado no tiene forma ni volumen fijos?', 'Elige la respuesta.', 'Gaseoso', ['Sólido', 'Líquido'], 'Los gases ocupan todo el espacio disponible.']
    ]],
    'Separa la mezcla': ['Elige el método de separación.', [
      ['Arena mezclada con piedras', '¿Cómo las separas?', 'Con un tamiz', ['Con un imán', 'Evaporando'], 'El tamiz deja pasar lo pequeño.'],
      ['Clavos de hierro mezclados con serrín', '¿Cómo los separas?', 'Con un imán', ['Con un tamiz', 'Con un filtro'], 'El imán atrae el hierro.'],
      ['Agua con sal disuelta', '¿Cómo recuperas la sal?', 'Evaporando el agua', ['Con un imán', 'Con un tamiz'], 'Al evaporarse el agua, la sal queda en el fondo.'],
      ['Agua con tierra', '¿Cómo la separas?', 'Filtrando', ['Con un imán', 'Congelando'], 'El filtro retiene la tierra.'],
      ['Quemar un papel', '¿Qué tipo de cambio es?', 'Químico', ['Físico', 'Ninguno'], 'Se forma una sustancia nueva: ceniza.'],
      ['Romper una hoja en trozos', '¿Qué tipo de cambio es?', 'Físico', ['Químico', 'Ninguno'], 'Sigue siendo papel.']
    ]],
    'Natural o artificial': ['Clasifica los materiales.', [
      ['La madera de una mesa', '¿Qué tipo de material es?', 'Natural', ['Artificial', 'Gaseoso'], 'La madera procede de los árboles.'],
      ['El plástico de una botella', '¿Qué tipo de material es?', 'Artificial', ['Natural', 'Líquido'], 'El plástico se fabrica a partir del petróleo.'],
      ['La lana de un jersey', '¿Qué tipo de material es?', 'Natural', ['Artificial', 'Metálico'], 'La lana procede de las ovejas.'],
      ['El vidrio de una ventana', '¿Qué tipo de material es?', 'Artificial', ['Natural', 'Gaseoso'], 'El vidrio se fabrica con arena fundida.'],
      ['¿Qué propiedad tiene el cristal de una ventana?', 'Elige la respuesta.', 'Es transparente', ['Es flexible', 'Es opaco'], 'Deja pasar la luz.'],
      ['¿Qué propiedad tiene una goma elástica?', 'Elige la respuesta.', 'Es elástica', ['Es frágil', 'Es transparente'], 'Recupera su forma al estirarla.']
    ]]
  }),
  natureTopic(3, 6, '¡A toda máquina!', 'Las máquinas: simples y compuestas, sus usos y su futuro.', [
    ['Las máquinas', 'Son objetos que nos ayudan a hacer trabajos con menos esfuerzo.'],
    ['Simples y compuestas', 'Las máquinas simples tienen pocas piezas: palanca, rueda, polea, plano inclinado. Las compuestas están formadas por varias máquinas simples: bicicleta, grúa.'],
    ['Uso responsable', 'Debemos usar las máquinas con seguridad y ahorrar energía apagándolas cuando no las usamos.']
  ], {
    'Simple o compuesta': ['Clasifica las máquinas.', [
      ['Unas tijeras', '¿Qué tipo de máquina es?', 'Simple', ['Compuesta', 'No es una máquina'], 'Las tijeras son dos palancas.'],
      ['Una bicicleta', '¿Qué tipo de máquina es?', 'Compuesta', ['Simple', 'No es una máquina'], 'Tiene ruedas, palancas y engranajes.'],
      ['Una rampa para subir una carretilla', '¿Qué máquina simple es?', 'Plano inclinado', ['Polea', 'Palanca'], 'La rampa es un plano inclinado.'],
      ['Una grúa de obra', '¿Qué tipo de máquina es?', 'Compuesta', ['Simple', 'No es una máquina'], 'Combina poleas, palancas y motor.'],
      ['Un balancín del parque', '¿Qué máquina simple es?', 'Palanca', ['Rueda', 'Plano inclinado'], 'El balancín es una palanca.'],
      ['La cuerda que sube un cubo del pozo', '¿Qué máquina simple es?', 'Polea', ['Palanca', 'Rampa'], 'La polea cambia la dirección de la fuerza.']
    ]],
    '¿Para qué sirve?': ['Relaciona cada máquina con su uso.', [
      ['Lava la ropa', '¿Qué máquina es?', 'Una lavadora', ['Una batidora', 'Una grúa'], 'Electrodoméstico de casa.'],
      ['Mueve personas de un piso a otro', '¿Qué máquina es?', 'Un ascensor', ['Una bicicleta', 'Una tijera'], 'Funciona con poleas y un motor.'],
      ['Corta papel', '¿Qué máquina es?', 'Unas tijeras', ['Un ascensor', 'Una rampa'], 'Máquina simple de dos palancas.'],
      ['Ara la tierra del campo', '¿Qué máquina es?', 'Un tractor', ['Un horno', 'Un balancín'], 'Máquina compuesta agrícola.'],
      ['¿Qué necesita una máquina eléctrica para funcionar?', 'Elige la respuesta.', 'Energía eléctrica', ['Agua', 'Luz de la luna'], 'Se conecta a la red o usa pilas.'],
      ['Al salir de clase…', '¿Qué hacemos con el ordenador?', 'Apagarlo para ahorrar energía', ['Dejarlo encendido', 'Desenchufarlo tirando del cable'], 'Uso responsable de las máquinas.']
    ]],
    'Máquinas del futuro': ['Piensa en los avances tecnológicos.', [
      ['Un aspirador que limpia solo la casa', '¿Qué es?', 'Un robot', ['Una palanca', 'Un plano inclinado'], 'Los robots hacen tareas de forma automática.'],
      ['Un coche que funciona con baterías', '¿Qué energía usa?', 'Eléctrica', ['Gasolina', 'Leña'], 'Los coches eléctricos contaminan menos al circular.'],
      ['Un dron', '¿Qué puede hacer?', 'Volar sin piloto a bordo', ['Navegar bajo el mar', 'Cavar túneles'], 'Se controla a distancia.'],
      ['¿Qué deben cumplir las máquinas del futuro?', 'Elige la mejor respuesta.', 'Ser útiles y respetar el medio ambiente', ['Hacer mucho ruido', 'Gastar mucha energía'], 'La tecnología debe ser sostenible.'],
      ['Un brazo robótico en una fábrica', '¿Qué tipo de máquina es?', 'Compuesta', ['Simple', 'No es una máquina'], 'Tiene muchas piezas y motores.'],
      ['¿Quién diseña e inventa las máquinas?', 'Elige la respuesta.', 'Ingenieras e ingenieros', ['Los animales', 'Las plantas'], 'La ingeniería aplica la ciencia para crear máquinas.']
    ]]
  })
)

courses[4] = [
  natureTopic(4, 1, '¡Menuda planta!', 'Clasificación de las plantas · Con flores (angiospermas y gimnospermas) y sin flores (musgos y helechos).', [
    ['Plantas con flores', 'Angiospermas: sus semillas están dentro de un fruto (naranjo, rosal). Gimnospermas: sus semillas no tienen fruto y suelen estar en piñas (pino, abeto).'],
    ['Plantas sin flores', 'Los musgos y los helechos no tienen flores ni semillas. Se reproducen por esporas y viven en lugares húmedos.'],
    ['Partes de la planta', 'Raíz (sujeta y absorbe agua), tallo (sostiene y transporta la savia) y hojas (fabrican el alimento).']
  ], {
    '¿Con flores o sin flores?': ['Clasifica cada planta.', [
      ['El musgo que crece en una piedra húmeda', '¿Qué tipo de planta es?', 'Sin flores', ['Angiosperma', 'Gimnosperma'], 'Los musgos no tienen flores.'],
      ['Un helecho del bosque', '¿Cómo se reproduce?', 'Por esporas', ['Por semillas con fruto', 'Por piñas'], 'Los helechos tienen esporas bajo sus hojas.'],
      ['Un naranjo', '¿Qué tipo de planta es?', 'Angiosperma', ['Gimnosperma', 'Sin flores'], 'Sus semillas están dentro del fruto: la naranja.'],
      ['Un pino', '¿Qué tipo de planta es?', 'Gimnosperma', ['Angiosperma', 'Sin flores'], 'Sus semillas (piñones) están en la piña, sin fruto.'],
      ['Un rosal', '¿Qué tipo de planta es?', 'Angiosperma', ['Gimnosperma', 'Musgo'], 'Tiene flores vistosas y frutos.'],
      ['¿Dónde viven los musgos?', 'Elige la respuesta.', 'En lugares húmedos y sombríos', ['En desiertos secos', 'Dentro del mar'], 'Necesitan humedad para vivir.']
    ]],
    'Partes de la planta': ['Relaciona cada parte con su función.', [
      ['Sujeta la planta al suelo y absorbe agua.', '¿Qué parte es?', 'La raíz', ['El tallo', 'La hoja'], 'La raíz absorbe agua y sales minerales.'],
      ['Sostiene la planta y transporta la savia.', '¿Qué parte es?', 'El tallo', ['La raíz', 'La flor'], 'Por el tallo circula la savia.'],
      ['Fabrica el alimento con la luz del sol.', '¿Qué parte es?', 'La hoja', ['La raíz', 'El tallo'], 'En las hojas se realiza la fotosíntesis.'],
      ['El tronco de un árbol', '¿Qué parte es?', 'Un tallo leñoso', ['Una raíz', 'Una hoja'], 'Los árboles tienen tallos duros: leñosos.'],
      ['Una planta con tallo blando y verde', '¿Qué es?', 'Una hierba', ['Un árbol', 'Un arbusto'], 'Las hierbas tienen tallo herbáceo.'],
      ['Una planta de tallo leñoso con ramas desde el suelo', '¿Qué es?', 'Un arbusto', ['Un árbol', 'Una hierba'], 'Los arbustos se ramifican desde abajo.']
    ]],
    'Detective botánico': ['Observa las plantas del entorno.', [
      ['La palmera datilera', '¿Qué tipo de planta es?', 'Angiosperma', ['Gimnosperma', 'Sin flores'], 'Sus frutos son los dátiles.'],
      ['El ciprés', '¿Qué tipo de planta es?', 'Gimnosperma', ['Angiosperma', 'Musgo'], 'Es una conífera sin frutos verdaderos.'],
      ['El limonero de la huerta murciana', '¿Dónde están sus semillas?', 'Dentro del limón', ['En una piña', 'En esporas'], 'El limonero es angiosperma.'],
      ['¿Qué tienen las gimnospermas que no tienen los musgos?', 'Elige la respuesta.', 'Semillas', ['Hojas verdes', 'Necesidad de agua'], 'Las gimnospermas tienen semillas; los musgos, esporas.'],
      ['¿Qué tienen las angiospermas que no tienen las gimnospermas?', 'Elige la respuesta.', 'Frutos que protegen la semilla', ['Raíces', 'Hojas'], 'Angiosperma significa «semilla en un recipiente».'],
      ['La margarita', '¿Qué tipo de planta es?', 'Angiosperma', ['Gimnosperma', 'Helecho'], 'Tiene flores.']
    ]]
  }),
  natureTopic(4, 2, 'Verde por todas partes', 'Funciones vitales de las plantas · Nutrición, fotosíntesis, relación y reproducción.', [
    ['Nutrición y fotosíntesis', 'La planta toma agua y sales por la raíz (savia bruta). En las hojas, con la luz del sol y el dióxido de carbono, fabrica su alimento (savia elaborada) y expulsa oxígeno.'],
    ['Relación', 'Las plantas responden a estímulos: crecen hacia la luz, sus raíces buscan el agua y algunas cierran sus hojas al tocarlas.'],
    ['Reproducción', 'Sexual: con flores. El polen llega al pistilo (polinización), se forma la semilla y el fruto. Asexual: sin flores, por esquejes, bulbos o tubérculos.'],
    ['La flor', 'Partes: pétalos, sépalos, estambres (producen el polen) y pistilo (contiene los óvulos).']
  ], {
    'La fotosíntesis': ['Comprende cómo se alimentan las plantas.', [
      ['¿Qué necesitan las plantas para hacer la fotosíntesis?', 'Elige la respuesta.', 'Luz, agua y dióxido de carbono', ['Solo tierra', 'Oscuridad y sal'], 'Con ellos fabrican su alimento.'],
      ['¿Qué gas expulsan las plantas al hacer la fotosíntesis?', 'Elige la respuesta.', 'Oxígeno', ['Dióxido de carbono', 'Humo'], 'Gracias a ellas respiramos oxígeno.'],
      ['¿Dónde se hace la fotosíntesis?', 'Elige la respuesta.', 'En las hojas', ['En las raíces', 'En las flores'], 'Las hojas contienen clorofila.'],
      ['Agua y sales minerales que suben por el tallo', '¿Cómo se llama?', 'Savia bruta', ['Savia elaborada', 'Polen'], 'Va de la raíz a las hojas.'],
      ['El alimento fabricado que se reparte por la planta', '¿Cómo se llama?', 'Savia elaborada', ['Savia bruta', 'Néctar'], 'Sale de las hojas hacia toda la planta.'],
      ['¿Qué sustancia da el color verde a las hojas?', 'Elige la respuesta.', 'La clorofila', ['El polen', 'La savia'], 'La clorofila capta la luz.']
    ]],
    'Partes de la flor': ['Reconoce las partes de la flor.', [
      ['Hojas de colores que atraen a los insectos', '¿Qué son?', 'Los pétalos', ['Los sépalos', 'Los estambres'], 'Los pétalos forman la corola.'],
      ['Producen el polen', '¿Qué son?', 'Los estambres', ['El pistilo', 'Los sépalos'], 'Son la parte masculina de la flor.'],
      ['Contiene los óvulos', '¿Qué es?', 'El pistilo', ['El pétalo', 'El estambre'], 'Es la parte femenina de la flor.'],
      ['Hojitas verdes que protegen la flor por debajo', '¿Qué son?', 'Los sépalos', ['Los pétalos', 'Las raíces'], 'Forman el cáliz.'],
      ['Una abeja lleva polen de una flor a otra.', '¿Cómo se llama?', 'Polinización', ['Fotosíntesis', 'Germinación'], 'Los insectos y el viento ayudan a polinizar.'],
      ['Después de la fecundación, el pistilo se convierte en…', 'Elige la respuesta.', 'El fruto', ['La raíz', 'El tallo'], 'Y los óvulos, en semillas.']
    ]],
    'Las plantas se reproducen': ['Sexual, asexual y relación.', [
      ['Plantamos un trozo de tallo de geranio y crece una planta nueva.', '¿Qué reproducción es?', 'Asexual', ['Sexual', 'Por polinización'], 'Es un esqueje: reproducción asexual.'],
      ['Sembramos una semilla de girasol.', '¿Qué reproducción es?', 'Sexual', ['Asexual', 'Por esqueje'], 'La semilla viene de una flor.'],
      ['La patata es un tallo subterráneo que da nuevas plantas.', '¿Cómo se llama?', 'Tubérculo', ['Bulbo', 'Esqueje'], 'Reproducción asexual por tubérculo.'],
      ['La cebolla y el tulipán', '¿Qué tienen?', 'Bulbos', ['Esporas', 'Piñas'], 'Los bulbos almacenan alimento.'],
      ['Una planta en la ventana se inclina hacia la luz.', '¿Qué función vital realiza?', 'Relación', ['Nutrición', 'Reproducción'], 'Responde a un estímulo: la luz.'],
      ['Cuando la semilla empieza a crecer y sale la raíz…', '¿Cómo se llama?', 'Germinación', ['Polinización', 'Fotosíntesis'], 'La semilla germina con agua y calor.']
    ]]
  }),
  natureTopic(4, 3, 'Un hogar natural', 'Ecosistemas y biodiversidad · Amenazas y cómo protegerlos.', [
    ['Biodiversidad', 'Es la variedad de seres vivos de un lugar. Cuanta más biodiversidad, más sano está el ecosistema.'],
    ['Cadenas alimentarias', 'Productores (plantas) → consumidores (herbívoros, carnívoros) → descomponedores (hongos y bacterias), que devuelven la materia al suelo.'],
    ['Amenazas', 'Deforestación, incendios, contaminación, especies invasoras y mal uso de los recursos.'],
    ['Protegerla', 'Espacios naturales protegidos, reciclar, ahorrar agua y energía y usar energías renovables.']
  ], {
    'Cadena alimentaria': ['Productores, consumidores y descomponedores.', [
      ['Una encina', '¿Qué papel tiene?', 'Productor', ['Consumidor', 'Descomponedor'], 'Las plantas fabrican su alimento.'],
      ['Un conejo que come hierba', '¿Qué papel tiene?', 'Consumidor herbívoro', ['Productor', 'Descomponedor'], 'Se alimenta de productores.'],
      ['Un zorro que caza conejos', '¿Qué papel tiene?', 'Consumidor carnívoro', ['Productor', 'Descomponedor'], 'Se alimenta de otros animales.'],
      ['Hongos que deshacen las hojas caídas', '¿Qué papel tienen?', 'Descomponedores', ['Productores', 'Carnívoros'], 'Devuelven nutrientes al suelo.'],
      ['Hierba → saltamontes → lagartija → águila', '¿Quién es el productor?', 'La hierba', ['El águila', 'La lagartija'], 'La cadena siempre empieza por un productor.'],
      ['Si desaparecen los conejos…', '¿Qué les pasa a los zorros?', 'Les falta alimento', ['Tienen más comida', 'No les afecta'], 'En un ecosistema todo está relacionado.']
    ]],
    'Biodiversidad en peligro': ['Reconoce las amenazas.', [
      ['Talar muchos árboles de un bosque', '¿Cómo se llama?', 'Deforestación', ['Reforestación', 'Polinización'], 'Destruye el hogar de muchas especies.'],
      ['Una especie de otro lugar que desplaza a las de aquí', '¿Qué es?', 'Una especie invasora', ['Una especie protegida', 'Un productor'], 'Por ejemplo, la cotorra argentina.'],
      ['Verter basura y productos químicos al río', '¿Qué provoca?', 'Contaminación', ['Biodiversidad', 'Fotosíntesis'], 'Daña a los seres vivos del agua.'],
      ['Plantar árboles en una zona quemada', '¿Cómo se llama?', 'Reforestación', ['Deforestación', 'Erosión'], 'Ayuda a recuperar el ecosistema.'],
      ['¿Qué significa biodiversidad?', 'Elige la respuesta.', 'Variedad de seres vivos', ['Número de casas', 'Cantidad de rocas'], 'Bio = vida; diversidad = variedad.'],
      ['El Parque Regional de Calblanque', '¿Qué es?', 'Un espacio natural protegido', ['Una fábrica', 'Una ciudad'], 'Protege la biodiversidad de la costa de Cartagena.']
    ]],
    'Energía para el planeta': ['Renovables y uso responsable de los recursos.', [
      ['La energía del sol', '¿Es renovable?', 'Sí, es renovable', ['No, se agota', 'No es energía'], 'Energía solar.'],
      ['La energía del viento', '¿Cómo se llama?', 'Eólica', ['Solar', 'Fósil'], 'Los aerogeneradores la aprovechan.'],
      ['El petróleo y el carbón', '¿Qué energía son?', 'No renovables', ['Renovables', 'Eólicas'], 'Se agotan y contaminan.'],
      ['La energía del agua de los embalses', '¿Cómo se llama?', 'Hidráulica', ['Solar', 'Eólica'], 'Es renovable.'],
      ['Dejar el grifo abierto al lavarte los dientes', '¿Es un buen uso de los recursos?', 'No, malgasta agua', ['Sí, es lo correcto', 'No importa'], 'Debemos ahorrar agua.'],
      ['¿Qué ayuda a la biodiversidad?', 'Elige la respuesta.', 'Reciclar y reducir residuos', ['Quemar rastrojos', 'Usar más plásticos'], 'Menos residuos, menos contaminación.']
    ]]
  }),
  natureTopic(4, 4, '¿Frío o calor?', 'El calor y la temperatura · El termómetro · Conductores y aislantes · Cambios de estado.', [
    ['Calor y temperatura', 'El calor es energía que pasa de los cuerpos calientes a los fríos. La temperatura indica lo caliente o frío que está un cuerpo y se mide en grados (°C) con el termómetro.'],
    ['Conductores y aislantes', 'Los conductores dejan pasar bien el calor (metales). Los aislantes lo dejan pasar mal (madera, plástico, lana, corcho).'],
    ['Efectos del calor', 'Dilata los cuerpos y produce cambios de estado: fusión (sólido → líquido), evaporación (líquido → gas), solidificación (líquido → sólido) y condensación (gas → líquido).']
  ], {
    'Termómetro en mano': ['Calor, temperatura e instrumentos.', [
      ['¿Con qué medimos la temperatura?', 'Elige la respuesta.', 'Con un termómetro', ['Con una regla', 'Con una balanza'], 'El termómetro mide grados.'],
      ['¿En qué unidad medimos la temperatura?', 'Elige la respuesta.', 'Grados Celsius (°C)', ['Kilos', 'Metros'], 'Por ejemplo, 37 °C.'],
      ['El agua hierve a…', 'Elige la temperatura.', '100 °C', ['0 °C', '37 °C'], 'A 100 °C el agua líquida pasa a gas.'],
      ['El agua se congela a…', 'Elige la temperatura.', '0 °C', ['100 °C', '50 °C'], 'A 0 °C el agua se vuelve hielo.'],
      ['Pones una cuchara fría en sopa caliente.', '¿Qué ocurre?', 'El calor pasa de la sopa a la cuchara', ['El frío pasa a la sopa', 'No pasa nada'], 'El calor va de lo caliente a lo frío.'],
      ['La temperatura normal del cuerpo humano es de unos…', 'Elige la respuesta.', '36-37 °C', ['10 °C', '80 °C'], 'Por encima, tenemos fiebre.']
    ]],
    'Conductor o aislante': ['Clasifica los materiales.', [
      ['Una cazuela de metal', '¿Cómo es su material?', 'Conductor', ['Aislante', 'Transparente'], 'Los metales conducen bien el calor.'],
      ['El mango de madera de la sartén', '¿Por qué es de madera?', 'Porque es aislante', ['Porque es conductor', 'Porque es más bonito'], 'Así no nos quemamos.'],
      ['Un guante de cocina', '¿Cómo es su material?', 'Aislante', ['Conductor', 'Líquido'], 'Protege del calor.'],
      ['Una cuchara de acero', '¿Cómo es su material?', 'Conductor', ['Aislante', 'Gaseoso'], 'El acero es un metal.'],
      ['Un jersey de lana', '¿Por qué abriga?', 'La lana es aislante', ['La lana da calor propio', 'La lana es conductora'], 'Impide que perdamos nuestro calor.'],
      ['Una nevera portátil de corcho blanco', '¿Cómo es el corcho blanco?', 'Aislante', ['Conductor', 'Metálico'], 'Mantiene el frío dentro.']
    ]],
    'Cambios de estado': ['Identifica cada cambio de estado.', [
      ['Un helado al sol se derrite.', '¿Qué cambio es?', 'Fusión', ['Solidificación', 'Condensación'], 'Sólido → líquido.'],
      ['El agua de un charco desaparece con el calor.', '¿Qué cambio es?', 'Evaporación', ['Fusión', 'Solidificación'], 'Líquido → gas.'],
      ['Metemos agua en el congelador.', '¿Qué cambio es?', 'Solidificación', ['Evaporación', 'Fusión'], 'Líquido → sólido.'],
      ['El espejo del baño se empaña al ducharnos.', '¿Qué cambio es?', 'Condensación', ['Fusión', 'Evaporación'], 'Gas → líquido.'],
      ['Las vías del tren tienen pequeñas separaciones.', '¿Por qué?', 'Porque el calor dilata el metal', ['Para que suene', 'Para ahorrar hierro'], 'Con el calor los cuerpos se dilatan.'],
      ['¿Qué cambio de estado ocurre en la nube?', 'Elige la respuesta.', 'Condensación', ['Fusión', 'Solidificación'], 'El vapor se enfría y forma gotitas.']
    ]]
  }),
  natureTopic(4, 5, '¡Qué invento!', 'Fuerzas, máquinas simples y compuestas, operadores mecánicos e inventos.', [
    ['Las fuerzas', 'Una fuerza puede mover un objeto, pararlo, cambiar su dirección o deformarlo. La gravedad atrae los objetos hacia la Tierra.'],
    ['Máquinas simples', 'Palanca, polea, rueda y plano inclinado. Las compuestas combinan varias, como la bicicleta.'],
    ['Operadores mecánicos', 'Piezas que transmiten el movimiento: engranajes, cadenas, ejes, manivelas. Los operadores energéticos son pilas, motores…'],
    ['Inventos', 'La rueda, la imprenta, la bombilla, el teléfono o internet cambiaron nuestra forma de vivir.']
  ], {
    'Fuerzas en acción': ['Reconoce los efectos de las fuerzas.', [
      ['Das una patada al balón.', '¿Qué efecto tiene la fuerza?', 'Lo pone en movimiento', ['Lo deforma para siempre', 'No hace nada'], 'Las fuerzas pueden mover objetos.'],
      ['Aprietas una bola de plastilina.', '¿Qué efecto tiene la fuerza?', 'La deforma', ['La para', 'La hace flotar'], 'También pueden deformar.'],
      ['Una manzana cae del árbol.', '¿Qué fuerza actúa?', 'La gravedad', ['El magnetismo', 'El viento solar'], 'La Tierra atrae los objetos.'],
      ['Un imán atrae un clip.', '¿Qué fuerza actúa?', 'Magnética', ['Gravedad', 'Rozamiento'], 'Fuerza a distancia de los imanes.'],
      ['El portero detiene el balón.', '¿Qué efecto tiene la fuerza?', 'Lo para', ['Lo deforma', 'Lo acelera'], 'Las fuerzas también frenan.'],
      ['¿Qué frena una bici cuando dejas de pedalear?', 'Elige la respuesta.', 'El rozamiento', ['La gravedad de la luna', 'El magnetismo'], 'El rozamiento se opone al movimiento.']
    ]],
    'La bicicleta': ['Descubre sus mecanismos.', [
      ['Los pedales hacen girar una rueda dentada.', '¿Cómo se llama esa rueda?', 'Plato', ['Manillar', 'Sillín'], 'El plato está unido a los pedales.'],
      ['Une el plato con el piñón de la rueda trasera.', '¿Qué pieza es?', 'La cadena', ['El freno', 'El timbre'], 'La cadena transmite el movimiento.'],
      ['Al apretar la maneta, la rueda se para.', '¿Qué pieza actúa?', 'El freno', ['La cadena', 'El plato'], 'Los frenos usan el rozamiento.'],
      ['¿Qué tipo de máquina es una bicicleta?', 'Elige la respuesta.', 'Compuesta', ['Simple', 'No es una máquina'], 'Combina ruedas, palancas y engranajes.'],
      ['Ruedas dentadas que encajan entre sí', '¿Cómo se llaman?', 'Engranajes', ['Poleas', 'Palancas'], 'Son operadores mecánicos.'],
      ['El manillar sirve para…', 'Elige la respuesta.', 'Cambiar de dirección', ['Frenar', 'Inflar la rueda'], 'Es una palanca para girar.']
    ]],
    'Grandes inventos': ['Relaciona inventos y avances.', [
      ['Gracias a ella podemos ver de noche dentro de casa.', '¿Qué invento es?', 'La bombilla', ['La imprenta', 'La rueda'], 'Thomas Edison la perfeccionó.'],
      ['Permitió hacer muchas copias de un libro.', '¿Qué invento es?', 'La imprenta', ['El teléfono', 'La brújula'], 'Gutenberg la inventó en el siglo XV.'],
      ['Uno de los inventos más antiguos para transportar cargas.', '¿Qué invento es?', 'La rueda', ['El avión', 'La bombilla'], 'Se usa desde hace miles de años.'],
      ['Sube un cubo con una cuerda y una rueda acanalada.', '¿Qué máquina es?', 'La polea', ['La palanca', 'El tornillo'], 'Facilita levantar pesos.'],
      ['Una pila o un motor', '¿Qué tipo de operador es?', 'Energético', ['Mecánico', 'Natural'], 'Aportan energía.'],
      ['Isaac Peral, nacido en Cartagena, diseñó…', 'Elige la respuesta.', 'Un submarino', ['La bombilla', 'El teléfono'], 'Su submarino se exhibe en el Museo Naval de Cartagena.']
    ]]
  }),
  natureTopic(4, 6, 'Una fuerza invisible', 'El magnetismo · Imanes, polos, la brújula y el magnetismo terrestre.', [
    ['Los imanes', 'Atraen objetos de hierro, acero, níquel o cobalto. Tienen dos polos: norte y sur. Polos iguales se repelen y polos distintos se atraen.'],
    ['La Tierra es un gran imán', 'Por eso la aguja de una brújula señala siempre el norte. Las auroras polares se relacionan con el magnetismo terrestre.'],
    ['Usos', 'Brújulas, puertas de nevera, altavoces, motores eléctricos, trenes de levitación magnética.']
  ], {
    '¿Lo atrae el imán?': ['Descubre qué atrae un imán.', [
      ['Un clip de acero', '¿Lo atrae el imán?', 'Sí', ['No', 'Solo si está mojado'], 'El acero contiene hierro.'],
      ['Una goma de borrar', '¿La atrae el imán?', 'No', ['Sí', 'Solo el polo norte'], 'La goma no es magnética.'],
      ['Un clavo de hierro', '¿Lo atrae el imán?', 'Sí', ['No', 'Solo de noche'], 'El hierro es magnético.'],
      ['Una lata de aluminio', '¿La atrae el imán?', 'No', ['Sí', 'Solo si está vacía'], 'El aluminio no es magnético.'],
      ['Un lápiz de madera', '¿Lo atrae el imán?', 'No', ['Sí', 'Solo la punta'], 'La madera no es magnética.'],
      ['Una moneda de cobre', '¿La atrae el imán?', 'No', ['Sí', 'A veces'], 'El cobre no es magnético.']
    ]],
    'Polos y fuerzas': ['Atracción y repulsión.', [
      ['Acercas el polo norte de un imán al polo sur de otro.', '¿Qué ocurre?', 'Se atraen', ['Se repelen', 'No pasa nada'], 'Polos distintos se atraen.'],
      ['Acercas dos polos norte.', '¿Qué ocurre?', 'Se repelen', ['Se atraen', 'Se pegan'], 'Polos iguales se repelen.'],
      ['¿Cuántos polos tiene un imán?', 'Elige la respuesta.', 'Dos', ['Uno', 'Cuatro'], 'Norte y sur.'],
      ['Partes un imán por la mitad.', '¿Qué obtienes?', 'Dos imanes con dos polos cada uno', ['Un polo norte y un polo sur sueltos', 'Dos trozos sin magnetismo'], 'Cada trozo vuelve a tener norte y sur.'],
      ['¿Dónde es más fuerte un imán?', 'Elige la respuesta.', 'En los polos', ['En el centro', 'Igual en todas partes'], 'La fuerza se concentra en los extremos.'],
      ['El magnetismo actúa…', 'Elige la respuesta.', 'Sin necesidad de tocar', ['Solo tocando', 'Solo en el agua'], 'Es una fuerza a distancia.']
    ]],
    'La brújula': ['Magnetismo terrestre y aplicaciones.', [
      ['¿Hacia dónde señala la aguja de una brújula?', 'Elige la respuesta.', 'Hacia el norte', ['Hacia el sol', 'Hacia abajo'], 'La aguja se orienta con el magnetismo terrestre.'],
      ['¿Por qué funciona la brújula?', 'Elige la respuesta.', 'La Tierra se comporta como un gran imán', ['Porque tiene pilas', 'Por el viento'], 'El núcleo de la Tierra genera un campo magnético.'],
      ['Para hacer una brújula casera imantas una aguja y…', 'Elige la respuesta.', 'La pones a flotar en agua sobre un corcho', ['La metes en el horno', 'La pintas de rojo'], 'Así puede girar libremente.'],
      ['Luces de colores en el cielo cerca de los polos', '¿Cómo se llaman?', 'Auroras polares', ['Arcoíris', 'Relámpagos'], 'Se relacionan con el magnetismo terrestre.'],
      ['¿Qué máquina usa imanes?', 'Elige la respuesta.', 'Un altavoz', ['Una tijera', 'Una rampa'], 'Altavoces y motores usan imanes.'],
      ['¿Quién usaba la brújula para orientarse en el mar?', 'Elige la respuesta.', 'Los navegantes', ['Los panaderos', 'Los pintores'], 'Fue clave para los viajes de exploración.']
    ]]
  })
]

courses[5] = [
  natureTopic(5, 1, 'Una vida en común', 'Los niveles de organización del ser humano · Células, tejidos, órganos, aparatos y sistemas.', [
    ['La célula', 'Es la unidad más pequeña de los seres vivos. El ser humano está formado por millones de células.'],
    ['Niveles de organización', 'Célula → tejido → órgano → aparato o sistema → organismo.'],
    ['Las funciones vitales', 'Nutrición (aparatos digestivo, respiratorio, circulatorio y excretor), relación (sentidos, sistema nervioso y aparato locomotor) y reproducción (aparato reproductor).']
  ], {
    'De la célula al organismo': ['Ordena los niveles de organización.', [
      ['La unidad más pequeña de un ser vivo', '¿Qué es?', 'La célula', ['El órgano', 'El tejido'], 'Todo ser vivo está formado por células.'],
      ['Un conjunto de células iguales que hacen la misma tarea', '¿Qué es?', 'Un tejido', ['Un aparato', 'Un organismo'], 'Por ejemplo, el tejido muscular.'],
      ['El corazón, formado por varios tejidos', '¿Qué es?', 'Un órgano', ['Una célula', 'Un sistema'], 'Los órganos reúnen varios tejidos.'],
      ['Varios órganos que trabajan juntos, como el estómago y el intestino', '¿Qué forman?', 'Un aparato', ['Un tejido', 'Una célula'], 'Forman el aparato digestivo.'],
      ['Ordena de menor a mayor', 'Elige el orden correcto.', 'Célula, tejido, órgano, aparato', ['Órgano, célula, tejido, aparato', 'Tejido, célula, aparato, órgano'], 'Cada nivel agrupa al anterior.'],
      ['Tú, como ser vivo completo', '¿Qué nivel eres?', 'Un organismo', ['Un tejido', 'Un órgano'], 'El organismo es el nivel más complejo.']
    ]],
    '¿Qué función vital?': ['Relaciona cada aparato con su función.', [
      ['El aparato digestivo', '¿A qué función pertenece?', 'Nutrición', ['Relación', 'Reproducción'], 'Transforma los alimentos en nutrientes.'],
      ['Los ojos y los oídos', '¿A qué función pertenecen?', 'Relación', ['Nutrición', 'Reproducción'], 'Captan información del entorno.'],
      ['El aparato respiratorio', '¿A qué función pertenece?', 'Nutrición', ['Relación', 'Reproducción'], 'Aporta oxígeno a las células.'],
      ['El sistema nervioso', '¿A qué función pertenece?', 'Relación', ['Nutrición', 'Reproducción'], 'Recibe información y da órdenes.'],
      ['Los huesos y los músculos', '¿Qué aparato forman?', 'El locomotor', ['El circulatorio', 'El excretor'], 'Nos permiten movernos.'],
      ['El corazón y los vasos sanguíneos', '¿Qué aparato forman?', 'El circulatorio', ['El digestivo', 'El locomotor'], 'Reparten la sangre por todo el cuerpo.']
    ]],
    'Seres vivos a nuestro alrededor': ['Compara a las personas con otros seres vivos.', [
      ['¿Qué tienen en común todos los seres vivos?', 'Elige la respuesta.', 'Están formados por células', ['Tienen huesos', 'Hacen la fotosíntesis'], 'La célula es común a todos.'],
      ['Una bacteria', '¿Cuántas células tiene?', 'Una', ['Millones', 'Ninguna'], 'Es un ser unicelular.'],
      ['El ser humano', '¿Cómo es?', 'Pluricelular', ['Unicelular', 'Inerte'], 'Tiene muchísimas células.'],
      ['Una planta', '¿En qué se diferencia de las personas?', 'Fabrica su propio alimento', ['No tiene células', 'No se reproduce'], 'Las plantas hacen la fotosíntesis.'],
      ['Un champiñón', '¿A qué reino pertenece?', 'Hongos', ['Plantas', 'Animales'], 'Los hongos no hacen la fotosíntesis.'],
      ['Las personas nos relacionamos con los demás y con el entorno.', '¿Qué función vital es?', 'Relación', ['Nutrición', 'Reproducción'], 'Somos seres sociales.']
    ]]
  }),
  natureTopic(5, 2, '¿Cómo que cómo como?', 'La nutrición: digestión, respiración, circulación y excreción · Alimentación saludable y dieta mediterránea.', [
    ['Alimentación y nutrición', 'Alimentarse es tomar alimentos (acto voluntario). La nutrición es el proceso por el que el cuerpo obtiene nutrientes y energía (involuntario).'],
    ['Los aparatos', 'Digestivo: boca, esófago, estómago, intestinos. Respiratorio: fosas nasales, tráquea, bronquios, pulmones. Circulatorio: corazón, arterias, venas, capilares. Excretor: riñones, vejiga.'],
    ['Dieta mediterránea', 'Mucha fruta, verdura, legumbres y cereales, aceite de oliva, pescado; poca carne roja y pocos dulces. Agua y ejercicio diario.']
  ], {
    'El viaje de la comida': ['Recorre el aparato digestivo.', [
      ['Aquí empieza la digestión: masticamos y mezclamos con saliva.', '¿Qué órgano es?', 'La boca', ['El estómago', 'El riñón'], 'Los dientes trituran el alimento.'],
      ['Tubo que lleva el alimento de la boca al estómago.', '¿Qué es?', 'El esófago', ['La tráquea', 'El intestino'], 'No confundir con la tráquea, que lleva el aire.'],
      ['Mezcla el alimento con jugos gástricos.', '¿Qué órgano es?', 'El estómago', ['El pulmón', 'La vejiga'], 'Allí se forma una papilla.'],
      ['Aquí los nutrientes pasan a la sangre.', '¿Qué órgano es?', 'El intestino delgado', ['El esófago', 'La boca'], 'Sus paredes absorben los nutrientes.'],
      ['Aquí se absorbe agua y se forman las heces.', '¿Qué órgano es?', 'El intestino grueso', ['El estómago', 'El corazón'], 'Lo que no se aprovecha se expulsa.'],
      ['Comer es voluntario, pero la nutrición…', 'Elige la respuesta.', 'Es involuntaria', ['También es voluntaria', 'No existe'], 'El cuerpo la realiza solo.']
    ]],
    'Respirar, circular, excretar': ['Relaciona órganos y funciones.', [
      ['Aquí se intercambia oxígeno y dióxido de carbono.', '¿Qué órgano es?', 'Los pulmones', ['El corazón', 'Los riñones'], 'En los alvéolos pulmonares.'],
      ['Bombea la sangre a todo el cuerpo.', '¿Qué órgano es?', 'El corazón', ['El pulmón', 'El estómago'], 'Es un músculo que late sin parar.'],
      ['Vasos que llevan la sangre desde el corazón.', '¿Cómo se llaman?', 'Arterias', ['Venas', 'Bronquios'], 'Las venas la devuelven al corazón.'],
      ['Filtran la sangre y producen la orina.', '¿Qué órganos son?', 'Los riñones', ['Los pulmones', 'Los intestinos'], 'Forman parte del aparato excretor.'],
      ['Almacena la orina antes de expulsarla.', '¿Qué órgano es?', 'La vejiga', ['El estómago', 'El corazón'], 'Aparato excretor.'],
      ['El sudor que sale por la piel…', '¿Qué función tiene?', 'Expulsar sustancias de desecho', ['Hacer la digestión', 'Bombear sangre'], 'Las glándulas sudoríparas también excretan.']
    ]],
    'Come sano': ['Hábitos y dieta mediterránea.', [
      ['¿Qué alimento es típico de la dieta mediterránea?', 'Elige la respuesta.', 'El aceite de oliva', ['La bollería industrial', 'Los refrescos'], 'Es la grasa principal de esta dieta.'],
      ['¿Qué alimentos debemos comer con más frecuencia?', 'Elige la respuesta.', 'Frutas y verduras', ['Dulces', 'Embutidos'], 'Deben estar en todas las comidas.'],
      ['Las lentejas y los garbanzos son…', 'Elige la respuesta.', 'Legumbres', ['Lácteos', 'Dulces'], 'Aportan proteínas y fibra.'],
      ['¿Qué nutriente aportan sobre todo el pan y la pasta?', 'Elige la respuesta.', 'Hidratos de carbono', ['Vitaminas solo', 'Grasas'], 'Nos dan energía.'],
      ['¿Qué hábito ayuda a prevenir enfermedades?', 'Elige la respuesta.', 'Lavarse las manos antes de comer', ['Saltarse el desayuno', 'Dormir poco'], 'La higiene previene infecciones.'],
      ['¿Qué bebida es la mejor para hidratarse?', 'Elige la respuesta.', 'El agua', ['Un refresco', 'Una bebida energética'], 'El agua no tiene azúcares añadidos.']
    ]]
  }),
  natureTopic(5, 3, 'Te lo recomiendo', 'Alimentos y consumo responsable · Etiquetas, conservación y cocina saludable.', [
    ['Las etiquetas', 'Indican ingredientes, información nutricional (energía, grasas, azúcares, sal), fecha de caducidad o de consumo preferente.'],
    ['Conservar los alimentos', 'Refrigeración, congelación, envasado al vacío, conservas, salazón o secado evitan que se estropeen.'],
    ['Cocinar sano', 'Mejor a la plancha, al horno, al vapor o cocido que frito. Elegir productos frescos, de temporada y cercanos.']
  ], {
    'Lee la etiqueta': ['Interpreta la información de los alimentos.', [
      ['«Consumir antes de: 12/03»', '¿Qué fecha es?', 'Fecha de caducidad', ['Fecha de fabricación', 'Precio'], 'Después de esa fecha no es seguro comerlo.'],
      ['«Consumir preferentemente antes de…»', '¿Qué significa?', 'Después puede perder calidad, pero no es peligroso', ['Es peligroso al día siguiente', 'Es la fecha de compra'], 'Es la fecha de consumo preferente.'],
      ['Un yogur con 15 g de azúcar y otro con 5 g', '¿Cuál es más saludable?', 'El de 5 g', ['El de 15 g', 'Son iguales'], 'Conviene tomar poco azúcar.'],
      ['¿Dónde miras qué lleva un alimento?', 'Elige la respuesta.', 'En la lista de ingredientes', ['En el código de barras', 'En el precio'], 'Los ingredientes aparecen ordenados por cantidad.'],
      ['Una persona alérgica al cacahuete', '¿Qué debe revisar?', 'Los alérgenos de la etiqueta', ['El color del envase', 'La marca'], 'Los alérgenos aparecen destacados.'],
      ['Un producto «bajo en grasa»', '¿Qué significa?', 'Tiene poca grasa', ['No tiene calorías', 'Es solo fruta'], 'Así lo buscamos en el supermercado.']
    ]],
    'Conserva bien': ['Elige el método de conservación.', [
      ['La leche abierta', '¿Dónde la guardas?', 'En la nevera', ['Al sol', 'En el armario caliente'], 'El frío frena los microbios.'],
      ['Guisantes para dentro de tres meses', '¿Qué método usas?', 'Congelación', ['Dejarlos en la mesa', 'Secarlos al sol'], 'Por debajo de 0 °C duran mucho más.'],
      ['El jamón serrano', '¿Cómo se conserva?', 'Con sal y secado', ['En el congelador', 'En agua'], 'La salazón es un método tradicional.'],
      ['Atún en lata', '¿Qué método es?', 'Conserva', ['Congelación', 'Secado'], 'Envasado y esterilizado.'],
      ['Higos y uvas pasas', '¿Qué método es?', 'Secado', ['Congelación', 'Conserva en lata'], 'Al perder agua duran más.'],
      ['¿Por qué se estropean los alimentos?', 'Elige la respuesta.', 'Por microorganismos', ['Por la luz de la luna', 'Por el envase'], 'Bacterias y hongos los descomponen.']
    ]],
    'Chef saludable': ['Cocinar y elegir bien.', [
      ['¿Qué forma de cocinar es más saludable?', 'Elige la respuesta.', 'Al vapor', ['Rebozado y frito', 'Con mucha mantequilla'], 'Conserva nutrientes y usa poca grasa.'],
      ['Fruta de temporada y cultivada cerca', '¿Por qué es mejor?', 'Es más fresca y contamina menos al transportarla', ['Es más cara', 'No tiene vitaminas'], 'Consumo responsable.'],
      ['Antes de cocinar…', '¿Qué debes hacer?', 'Lavarte las manos', ['Encender la tele', 'Abrir todos los paquetes'], 'La higiene es fundamental.'],
      ['Sobra comida de la cena.', '¿Qué haces?', 'Guardarla en la nevera para otro día', ['Tirarla', 'Dejarla fuera toda la noche'], 'Evitamos el desperdicio.'],
      ['Un menú escolar equilibrado lleva…', 'Elige la respuesta.', 'Verdura, proteína, pan y fruta', ['Solo patatas fritas', 'Solo postre'], 'Variado y equilibrado.'],
      ['Comer en familia y sin pantallas…', '¿Qué favorece?', 'Comer despacio y disfrutar', ['Comer más rápido', 'Comer más dulces'], 'Es un hábito saludable.']
    ]]
  }),
  natureTopic(5, 4, '¡Eureka!', 'La materia y sus propiedades · Masa, volumen, densidad y flotabilidad · El laboratorio.', [
    ['Masa y volumen', 'La masa es la cantidad de materia (se mide en kilogramos con la balanza). El volumen es el espacio que ocupa (se mide en litros o en centímetros cúbicos).'],
    ['Densidad', 'Es la relación entre masa y volumen. Un cuerpo flota si es menos denso que el líquido en que está.'],
    ['El laboratorio', 'Probeta (medir volúmenes), balanza (masa), vaso de precipitados, tubo de ensayo, lupa y microscopio. Siempre con gafas y bata.']
  ], {
    '¿Flota o se hunde?': ['Densidad y flotabilidad.', [
      ['Un corcho en agua', '¿Qué ocurre?', 'Flota', ['Se hunde', 'Se disuelve'], 'El corcho es menos denso que el agua.'],
      ['Una piedra en agua', '¿Qué ocurre?', 'Se hunde', ['Flota', 'Se evapora'], 'La piedra es más densa que el agua.'],
      ['Un huevo en agua muy salada', '¿Qué ocurre?', 'Flota', ['Se hunde', 'Se rompe'], 'La sal aumenta la densidad del agua.'],
      ['Aceite y agua en un vaso', '¿Qué queda arriba?', 'El aceite', ['El agua', 'Se mezclan'], 'El aceite es menos denso.'],
      ['¿Por qué flota un barco de hierro?', 'Elige la respuesta.', 'Porque tiene mucho aire dentro', ['Porque el hierro flota', 'Porque es pequeño'], 'Su densidad total es menor que la del agua.'],
      ['Arquímedes gritó «¡Eureka!» al descubrir…', 'Elige la respuesta.', 'El empuje de los líquidos', ['La gravedad', 'La electricidad'], 'Todo cuerpo sumergido recibe un empuje hacia arriba.']
    ]],
    'Mide la materia': ['Masa, volumen e instrumentos.', [
      ['¿Con qué medimos la masa?', 'Elige la respuesta.', 'Con una balanza', ['Con una probeta', 'Con un termómetro'], 'La masa se mide en kilos o gramos.'],
      ['¿Con qué medimos el volumen de un líquido?', 'Elige la respuesta.', 'Con una probeta', ['Con una balanza', 'Con una regla'], 'Tiene marcas en mililitros.'],
      ['Un dado de 2 cm de lado', '¿Cuál es su volumen?', '8 cm³', ['6 cm³', '4 cm³'], 'Volumen = lado × lado × lado = 2 × 2 × 2.'],
      ['Un kilo de plumas y un kilo de hierro', '¿Cuál tiene más masa?', 'Tienen la misma', ['El hierro', 'Las plumas'], 'Los dos tienen 1 kg; el hierro ocupa menos.'],
      ['La masa y el volumen son…', 'Elige la respuesta.', 'Propiedades generales', ['Propiedades específicas', 'Estados de la materia'], 'Todos los cuerpos las tienen.'],
      ['El color, la dureza o la densidad son…', 'Elige la respuesta.', 'Propiedades específicas', ['Propiedades generales', 'Cambios químicos'], 'Sirven para distinguir materiales.']
    ]],
    'En el laboratorio': ['Instrumentos y normas de seguridad.', [
      ['Recipiente alargado para pequeñas pruebas', '¿Qué es?', 'Un tubo de ensayo', ['Una balanza', 'Una lupa'], 'Se coloca en una gradilla.'],
      ['Sirve para ver lo que no se ve a simple vista, como las células', '¿Qué es?', 'Un microscopio', ['Una probeta', 'Un embudo'], 'Aumenta mucho la imagen.'],
      ['Antes de un experimento…', '¿Qué te pones?', 'Gafas y bata', ['Gorra y bufanda', 'Nada'], 'Protegen ojos y ropa.'],
      ['¿Se puede probar una sustancia del laboratorio?', 'Elige la respuesta.', 'No, nunca', ['Sí, si huele bien', 'Sí, un poco'], 'Nunca se prueban ni se huelen directamente.'],
      ['Primero haces una pregunta, luego una hipótesis, después…', 'Elige la respuesta.', 'Experimentas y compruebas', ['Inventas el resultado', 'Te rindes'], 'Es el método científico.'],
      ['Un vaso graduado de vidrio para mezclar líquidos', '¿Qué es?', 'Un vaso de precipitados', ['Un microscopio', 'Una gradilla'], 'Tiene marcas de volumen aproximado.']
    ]]
  }),
  natureTopic(5, 5, '¡Cuánta energía!', 'Formas de energía, transformaciones y fuentes renovables y no renovables · Los ODS.', [
    ['Formas de energía', 'Mecánica (movimiento), térmica (calor), luminosa (luz), eléctrica, química (alimentos, pilas) y sonora.'],
    ['Transformaciones', 'La energía no se crea ni se destruye: se transforma. Una bombilla transforma energía eléctrica en luminosa y térmica.'],
    ['Fuentes', 'Renovables: solar, eólica, hidráulica, biomasa, geotérmica. No renovables: petróleo, carbón, gas natural, uranio.'],
    ['ODS', 'Los Objetivos de Desarrollo Sostenible incluyen energía asequible y no contaminante (ODS 7) y acción por el clima (ODS 13).']
  ], {
    '¿Qué energía es?': ['Identifica las formas de energía.', [
      ['Un coche en movimiento', '¿Qué energía tiene?', 'Mecánica', ['Química', 'Luminosa'], 'La energía del movimiento.'],
      ['El calor de una estufa', '¿Qué energía es?', 'Térmica', ['Sonora', 'Mecánica'], 'Térmica = calor.'],
      ['La energía guardada en una pila', '¿Qué energía es?', 'Química', ['Luminosa', 'Eólica'], 'Se libera con una reacción química.'],
      ['La música de un altavoz', '¿Qué energía es?', 'Sonora', ['Térmica', 'Química'], 'El sonido es energía.'],
      ['La luz de una linterna', '¿Qué energía es?', 'Luminosa', ['Mecánica', 'Química'], 'La luz es energía.'],
      ['Los alimentos nos dan…', 'Elige la respuesta.', 'Energía química', ['Energía eólica', 'Energía nuclear'], 'El cuerpo la transforma en movimiento y calor.']
    ]],
    'Transformaciones': ['Sigue los cambios de energía.', [
      ['Una bombilla encendida', '¿Qué transformación hace?', 'Eléctrica → luminosa y térmica', ['Luminosa → química', 'Sonora → eléctrica'], 'Da luz y algo de calor.'],
      ['Un aerogenerador', '¿Qué transformación hace?', 'Eólica → eléctrica', ['Eléctrica → eólica', 'Química → sonora'], 'El viento mueve las aspas.'],
      ['Una placa solar', '¿Qué transformación hace?', 'Luminosa → eléctrica', ['Eléctrica → luminosa', 'Térmica → sonora'], 'Aprovecha la luz del sol.'],
      ['Al correr, tu cuerpo transforma…', 'Elige la respuesta.', 'Química → mecánica y térmica', ['Eléctrica → química', 'Luminosa → sonora'], 'Por eso nos calentamos al hacer deporte.'],
      ['Un timbre', '¿Qué transformación hace?', 'Eléctrica → sonora', ['Sonora → luminosa', 'Química → eólica'], 'Suena gracias a la electricidad.'],
      ['¿Qué dice el principio de conservación?', 'Elige la respuesta.', 'La energía se transforma, no se destruye', ['La energía se gasta y desaparece', 'La energía solo es eléctrica'], 'Cambia de forma.']
    ]],
    'Renovables y ODS': ['Fuentes de energía y sostenibilidad.', [
      ['La Región de Murcia tiene muchas horas de sol.', '¿Qué energía renovable le conviene?', 'Solar', ['Carbón', 'Petróleo'], 'Placas solares y huertos solares.'],
      ['El gas natural', '¿Qué tipo de fuente es?', 'No renovable', ['Renovable', 'Inagotable'], 'Es un combustible fósil.'],
      ['El calor del interior de la Tierra', '¿Cómo se llama?', 'Geotérmica', ['Eólica', 'Hidráulica'], 'Es renovable.'],
      ['Restos de plantas y madera usados como combustible', '¿Cómo se llama?', 'Biomasa', ['Petróleo', 'Uranio'], 'Es renovable si se gestiona bien.'],
      ['¿Qué ODS habla de energía asequible y no contaminante?', 'Elige la respuesta.', 'El ODS 7', ['El ODS 1', 'El ODS 15'], 'Energía limpia para todas las personas.'],
      ['¿Cómo reduces la contaminación?', 'Elige la mejor opción.', 'Ir andando o en bici al colegio', ['Dejar luces encendidas', 'Usar más el coche'], 'Menos combustibles, menos emisiones.']
    ]]
  }),
  natureTopic(5, 6, 'La ciencia tiene premio', 'Grandes descubrimientos y personas científicas · Retos de la ciencia, la tecnología y el medio ambiente.', [
    ['Científicas y científicos', 'Marie Curie (radiactividad), Santiago Ramón y Cajal (neuronas), Isaac Newton (gravedad), Margarita Salas (biología molecular), Alexander Fleming (penicilina).'],
    ['Premios', 'Los Premios Nobel y los Premios Princesa de Asturias reconocen grandes aportaciones a la humanidad.'],
    ['Retos actuales', 'Frenar el cambio climático, curar enfermedades, conseguir energía limpia, cuidar los océanos y usar la tecnología de forma responsable.']
  ], {
    '¿Quién lo descubrió?': ['Relaciona personas y descubrimientos.', [
      ['Descubrió la penicilina, el primer antibiótico.', '¿Quién fue?', 'Alexander Fleming', ['Isaac Newton', 'Marie Curie'], 'Gracias a ella se curan muchas infecciones.'],
      ['Estudió las neuronas y ganó el Premio Nobel en 1906.', '¿Quién fue?', 'Santiago Ramón y Cajal', ['Alexander Fleming', 'Galileo Galilei'], 'Científico español.'],
      ['Primera mujer en ganar un Premio Nobel; investigó la radiactividad.', '¿Quién fue?', 'Marie Curie', ['Margarita Salas', 'Rosalind Franklin'], 'Ganó dos Premios Nobel.'],
      ['Formuló la ley de la gravedad.', '¿Quién fue?', 'Isaac Newton', ['Charles Darwin', 'Santiago Ramón y Cajal'], 'Según la leyenda, al ver caer una manzana.'],
      ['Bioquímica española, investigó el ADN de los virus.', '¿Quién fue?', 'Margarita Salas', ['Marie Curie', 'Ada Lovelace'], 'Su trabajo dio lugar a una patente muy importante.'],
      ['Propuso la teoría de la evolución de las especies.', '¿Quién fue?', 'Charles Darwin', ['Isaac Newton', 'Thomas Edison'], 'Viajó en el barco Beagle.']
    ]],
    'Retos del planeta': ['Ciencia, tecnología y medio ambiente.', [
      ['El aumento de la temperatura media de la Tierra', '¿Cómo se llama?', 'Cambio climático', ['Estaciones', 'Fotosíntesis'], 'Es uno de los grandes retos actuales.'],
      ['Las vacunas', '¿Para qué sirven?', 'Para prevenir enfermedades', ['Para curar roturas de huesos', 'Para dar energía'], 'Preparan al cuerpo contra los microbios.'],
      ['Los plásticos en el mar', '¿Qué reto plantean?', 'Proteger los océanos', ['Explorar Marte', 'Hacer más plástico'], 'Dañan a la fauna marina.'],
      ['Desarrollar coches que no contaminen', '¿Qué tipo de reto es?', 'Tecnológico y ambiental', ['Deportivo', 'Artístico'], 'Ciencia al servicio del planeta.'],
      ['La inteligencia artificial', '¿Cómo debemos usarla?', 'De forma responsable y segura', ['Sin ninguna norma', 'Solo para jugar'], 'Es un reto tecnológico y ético.'],
      ['¿Por qué son importantes los retos científicos?', 'Elige la respuesta.', 'Mejoran nuestra vida y la del planeta', ['Solo sirven para ganar premios', 'No sirven para nada'], 'La ciencia busca soluciones.']
    ]],
    'Pequeños científicos': ['El método científico en acción.', [
      ['Observo que las plantas de la ventana crecen torcidas.', '¿Qué paso es?', 'Observación', ['Conclusión', 'Experimento'], 'Todo empieza observando.'],
      ['«Creo que crecen hacia la luz.»', '¿Qué paso es?', 'Hipótesis', ['Observación', 'Conclusión'], 'Es una posible explicación.'],
      ['Pongo una planta a oscuras y otra con luz.', '¿Qué paso es?', 'Experimentación', ['Hipótesis', 'Conclusión'], 'Comprobamos la hipótesis.'],
      ['«Las plantas crecen hacia la luz.»', '¿Qué paso es?', 'Conclusión', ['Observación', 'Hipótesis'], 'Resultado tras experimentar.'],
      ['Compartimos el resultado con la clase.', '¿Qué paso es?', 'Comunicación', ['Hipótesis', 'Observación'], 'La ciencia se comparte.'],
      ['¿Qué premio recibieron Ramón y Cajal y Marie Curie?', 'Elige la respuesta.', 'El Premio Nobel', ['Un Óscar', 'Un Balón de Oro'], 'El premio científico más famoso.']
    ]]
  })
]

courses[6] = [
  natureTopic(6, 1, 'Veo, veo', 'La función de relación · Sentidos, sistema nervioso y aparato locomotor · Salud física, mental y social.', [
    ['Los sentidos', 'Vista (ojos), oído (oídos), olfato (nariz), gusto (lengua) y tacto (piel). Captan estímulos del entorno.'],
    ['El sistema nervioso', 'Central: encéfalo (cerebro, cerebelo, tronco encefálico) y médula espinal. Periférico: nervios que llevan la información. Las neuronas son sus células.'],
    ['El aparato locomotor', 'Huesos (sostienen y protegen), músculos (mueven) y articulaciones (unen huesos). Los tendones unen músculos y huesos.'],
    ['Salud', 'Estar sano es tener bienestar físico, mental y social: ejercicio, descanso, buena alimentación y buenas relaciones.']
  ], {
    'Los cinco sentidos': ['Relaciona estímulos y órganos.', [
      ['Notas que la arena está caliente.', '¿Qué sentido usas?', 'El tacto', ['El oído', 'El olfato'], 'La piel capta calor, presión y dolor.'],
      ['Distingues lo dulce de lo salado.', '¿Qué sentido usas?', 'El gusto', ['La vista', 'El tacto'], 'La lengua tiene papilas gustativas.'],
      ['Oyes la sirena de una ambulancia.', '¿Qué sentido usas?', 'El oído', ['El gusto', 'El olfato'], 'El oído capta los sonidos.'],
      ['Hueles el pan recién hecho.', '¿Qué sentido usas?', 'El olfato', ['El tacto', 'La vista'], 'La nariz capta los olores.'],
      ['Parte del ojo que regula la entrada de luz', '¿Qué es?', 'La pupila', ['La retina', 'El tímpano'], 'Se hace grande o pequeña según la luz.'],
      ['Membrana del oído que vibra con el sonido', '¿Qué es?', 'El tímpano', ['La córnea', 'La pupila'], 'Transmite las vibraciones al oído interno.']
    ]],
    'El sistema nervioso': ['Central, periférico y neuronas.', [
      ['La célula del sistema nervioso', '¿Cómo se llama?', 'Neurona', ['Glóbulo rojo', 'Alvéolo'], 'Ramón y Cajal las estudió.'],
      ['Piensa, recuerda y controla los movimientos voluntarios.', '¿Qué órgano es?', 'El cerebro', ['El cerebelo', 'El corazón'], 'Es la parte más grande del encéfalo.'],
      ['Coordina los movimientos y el equilibrio.', '¿Qué órgano es?', 'El cerebelo', ['El cerebro', 'El estómago'], 'Gracias a él no nos caemos.'],
      ['Retiras la mano rápido al tocar algo que quema.', '¿Qué es?', 'Un acto reflejo', ['Un acto voluntario', 'Un sueño'], 'Lo controla la médula espinal.'],
      ['Encéfalo y médula espinal', '¿Qué forman?', 'El sistema nervioso central', ['El sistema periférico', 'El aparato locomotor'], 'Protegidos por el cráneo y la columna.'],
      ['Los nervios que recorren todo el cuerpo', '¿Qué forman?', 'El sistema nervioso periférico', ['El sistema central', 'El aparato excretor'], 'Llevan y traen información.']
    ]],
    'Huesos y músculos': ['El aparato locomotor y la salud.', [
      ['Protege el cerebro.', '¿Qué hueso es?', 'El cráneo', ['El fémur', 'La rótula'], 'Es una caja ósea.'],
      ['El hueso más largo del cuerpo', '¿Cuál es?', 'El fémur', ['El húmero', 'La costilla'], 'Está en el muslo.'],
      ['Unen un músculo con un hueso.', '¿Qué son?', 'Los tendones', ['Los ligamentos', 'Las neuronas'], 'Como el tendón de Aquiles.'],
      ['Unión entre dos huesos, como la rodilla.', '¿Qué es?', 'Una articulación', ['Un tendón', 'Un músculo'], 'Permiten el movimiento.'],
      ['Músculo que flexiona el brazo', '¿Cuál es?', 'El bíceps', ['El gemelo', 'El abdominal'], 'Está en la parte delantera del brazo.'],
      ['¿Qué ayuda a cuidar la salud mental y social?', 'Elige la respuesta.', 'Pasar tiempo con amigos y descansar', ['Estar siempre con pantallas', 'Dormir muy poco'], 'La salud es física, mental y social.']
    ]]
  }),
  natureTopic(6, 2, '¡Fuera del cascarón!', 'La reproducción humana · Adolescencia, fecundación, embarazo y parto · Igualdad de género.', [
    ['La pubertad', 'Etapa en la que el cuerpo cambia para convertirse en adulto: estirón, cambios en la voz, en la piel y en las emociones. Cada persona tiene su propio ritmo.'],
    ['Los aparatos reproductores', 'Masculino: testículos, que producen espermatozoides. Femenino: ovarios, que producen óvulos, y útero, donde se desarrolla el bebé.'],
    ['De la fecundación al parto', 'La unión de un óvulo y un espermatozoide es la fecundación. El embarazo dura unos nueve meses. El bebé nace en el parto.'],
    ['Igualdad', 'Chicas y chicos tienen los mismos derechos y oportunidades. Respetamos los cambios y los ritmos de cada persona.']
  ], {
    'Crecemos': ['Cambios de la adolescencia.', [
      ['Etapa en la que el cuerpo empieza a madurar', '¿Cómo se llama?', 'Pubertad', ['Vejez', 'Infancia'], 'Suele empezar entre los 9 y los 14 años.'],
      ['¿Todas las personas cambian al mismo ritmo?', 'Elige la respuesta.', 'No, cada una tiene su ritmo', ['Sí, todas a la vez', 'Solo cambian los chicos'], 'Es normal que haya diferencias.'],
      ['En la adolescencia, además del cuerpo, cambian…', 'Elige la respuesta.', 'Las emociones y la forma de pensar', ['Solo los zapatos', 'Nada más'], 'También hay cambios emocionales.'],
      ['¿Qué hábito es importante en la adolescencia?', 'Elige la respuesta.', 'Higiene diaria y descanso', ['Saltarse comidas', 'No dormir'], 'El cuerpo necesita cuidados.'],
      ['Si tienes dudas sobre los cambios…', '¿Qué es lo mejor?', 'Hablar con tu familia o tu tutor', ['Callarlas siempre', 'Buscar en cualquier web'], 'Las personas adultas de confianza ayudan.'],
      ['Burlarse de un compañero por cómo cambia su cuerpo…', 'Elige la respuesta.', 'Es una falta de respeto', ['Es una broma sin importancia', 'Es lo normal'], 'Respetamos a todas las personas.']
    ]],
    'Una nueva vida': ['Reproducción, embarazo y parto.', [
      ['Células reproductoras femeninas', '¿Cómo se llaman?', 'Óvulos', ['Espermatozoides', 'Neuronas'], 'Se forman en los ovarios.'],
      ['Células reproductoras masculinas', '¿Cómo se llaman?', 'Espermatozoides', ['Óvulos', 'Glóbulos'], 'Se forman en los testículos.'],
      ['La unión de un óvulo y un espermatozoide', '¿Cómo se llama?', 'Fecundación', ['Parto', 'Digestión'], 'Así empieza una nueva vida.'],
      ['Órgano donde se desarrolla el bebé durante el embarazo', '¿Cuál es?', 'El útero', ['El estómago', 'El pulmón'], 'También se llama matriz.'],
      ['¿Cuánto dura aproximadamente el embarazo?', 'Elige la respuesta.', 'Nueve meses', ['Tres meses', 'Un año y medio'], 'Unas 40 semanas.'],
      ['Cordón que une al bebé con la placenta', '¿Cómo se llama?', 'Cordón umbilical', ['Tendón', 'Nervio'], 'Por él recibe alimento y oxígeno.']
    ]],
    'Igualdad y salud': ['Respeto, igualdad y hábitos saludables.', [
      ['Las tareas de casa…', '¿Quién debe hacerlas?', 'Todas las personas de la familia', ['Solo las mujeres', 'Solo los hombres'], 'Corresponsabilidad.'],
      ['¿Una chica puede ser ingeniera y un chico enfermero?', 'Elige la respuesta.', 'Sí, cualquiera puede elegir su profesión', ['No', 'Solo a veces'], 'Las profesiones no tienen género.'],
      ['El deporte…', '¿Para quién es?', 'Para todas las personas', ['Solo para chicos', 'Solo para chicas'], 'Igualdad de oportunidades.'],
      ['Durante el embarazo, ¿qué hábito es saludable?', 'Elige la respuesta.', 'Comer bien y no fumar', ['Fumar', 'No ir al médico'], 'Cuida la salud de la madre y del bebé.'],
      ['¿Qué significa igualdad de género?', 'Elige la respuesta.', 'Mismos derechos y oportunidades', ['Que todos seamos iguales físicamente', 'Que no haya diferencias de gustos'], 'Igualdad en derechos.'],
      ['Algunas familias tienen hijos por adopción.', '¿Son familias?', 'Sí, hay muchos tipos de familia', ['No', 'Solo si son grandes'], 'Respetamos la diversidad familiar.']
    ]]
  }),
  natureTopic(6, 3, 'Yo sano, tú sanas', 'La salud y los primeros auxilios · Situaciones de riesgo · Las emociones.', [
    ['Primeros auxilios', 'Ante un accidente: proteger (que no haya más peligro), avisar al 112 y socorrer (ayudar sin poner en riesgo a nadie): PAS.'],
    ['Situaciones de riesgo', 'Caídas, quemaduras, cortes, atragantamientos, golpes de calor. Prevenir es la mejor manera de cuidarse.'],
    ['Las emociones', 'Alegría, tristeza, miedo, enfado, sorpresa… Reconocerlas y expresarlas bien es parte de la salud mental.']
  ], {
    'Primeros auxilios': ['Actúa ante un accidente.', [
      ['¿A qué teléfono llamas en una emergencia?', 'Elige la respuesta.', '112', ['010', '123'], 'Es el número de emergencias europeo.'],
      ['¿Qué significa PAS?', 'Elige la respuesta.', 'Proteger, Avisar, Socorrer', ['Parar, Andar, Saltar', 'Pedir, Abrir, Sentar'], 'Es el orden de actuación.'],
      ['Te haces una pequeña quemadura en la mano.', '¿Qué haces?', 'Poner agua fría unos minutos', ['Poner mantequilla', 'Explotar la ampolla'], 'El agua fría alivia la quemadura.'],
      ['Un compañero sangra por la nariz.', '¿Qué hace?', 'Inclinar la cabeza hacia delante y apretar la nariz', ['Echar la cabeza hacia atrás', 'Tumbarse boca arriba'], 'Así no traga la sangre.'],
      ['Un pequeño corte en la rodilla', '¿Qué es lo primero?', 'Lavarlo con agua y jabón', ['Taparlo sin limpiar', 'Echar tierra'], 'Limpiar evita infecciones.'],
      ['Al llamar al 112, ¿qué debes decir?', 'Elige la respuesta.', 'Qué ha pasado y dónde estás', ['Solo tu nombre', 'Nada, colgar'], 'Datos claros y tranquilos.']
    ]],
    'Prevenir riesgos': ['Reconoce y evita situaciones de riesgo.', [
      ['Montas en bici por la ciudad.', '¿Qué debes llevar?', 'Casco', ['Gorra', 'Auriculares'], 'El casco protege la cabeza.'],
      ['Hace mucho calor en verano.', '¿Qué haces?', 'Beber agua y buscar la sombra', ['Correr al mediodía', 'No beber'], 'Evita el golpe de calor.'],
      ['Ves un producto de limpieza sin etiqueta.', '¿Qué haces?', 'No tocarlo y avisar a un adulto', ['Olerlo', 'Probarlo'], 'Pueden ser tóxicos.'],
      ['Un enchufe con el cable pelado', '¿Qué haces?', 'No tocarlo y avisar', ['Arreglarlo tú', 'Tocarlo con las manos mojadas'], 'Riesgo de descarga eléctrica.'],
      ['Comer muy deprisa y hablando a la vez…', '¿Qué riesgo tiene?', 'Atragantarse', ['Ninguno', 'Engordar al instante'], 'Hay que masticar bien.'],
      ['En la piscina…', '¿Qué no se debe hacer?', 'Correr por el borde', ['Ducharse antes', 'Hacer caso al socorrista'], 'El suelo mojado resbala.']
    ]],
    'Mis emociones': ['Reconoce y gestiona las emociones.', [
      ['Tu equipo gana el partido.', '¿Qué sientes?', 'Alegría', ['Tristeza', 'Miedo'], 'La alegría nos da energía.'],
      ['Se va a vivir lejos tu mejor amigo.', '¿Qué sientes?', 'Tristeza', ['Alegría', 'Sorpresa'], 'Está bien sentirse triste y hablarlo.'],
      ['Alguien te quita el bocadillo.', '¿Qué emoción aparece?', 'Enfado', ['Alegría', 'Calma'], 'Podemos expresar el enfado sin hacer daño.'],
      ['Estás muy enfadado.', '¿Qué te puede ayudar?', 'Respirar hondo y contar hasta diez', ['Gritar e insultar', 'Romper cosas'], 'Calmarse antes de actuar.'],
      ['Ves a un compañero solo y triste en el recreo.', '¿Qué haces?', 'Acercarte e invitarle a jugar', ['Ignorarlo', 'Reírte'], 'La empatía cuida la salud de todos.'],
      ['Tienes miedo antes de un examen.', '¿Qué te ayuda?', 'Prepararte bien y hablarlo con alguien', ['No dormir', 'Callártelo siempre'], 'El miedo se gestiona hablando y preparándonos.']
    ]]
  }),
  natureTopic(6, 4, 'Energía limpia, por favor', 'Fuentes de energía, impactos ambientales, cambio climático y los ODS.', [
    ['Fuentes de energía', 'Renovables: solar, eólica, hidráulica, geotérmica, biomasa, mareomotriz. No renovables: carbón, petróleo, gas natural, nuclear.'],
    ['Impactos', 'Quemar combustibles fósiles produce gases de efecto invernadero, esmog (contaminación en las ciudades) y lluvia ácida.'],
    ['Cambio climático', 'El aumento de gases de efecto invernadero calienta el planeta: suben las temperaturas y el nivel del mar y hay fenómenos extremos.'],
    ['Los 17 ODS', 'Objetivos de la ONU para 2030: acabar con la pobreza, cuidar el planeta y garantizar la paz y la prosperidad.']
  ], {
    'Renovable o no renovable': ['Clasifica las fuentes de energía.', [
      ['La energía de las mareas', '¿Qué tipo de fuente es?', 'Renovable', ['No renovable', 'Fósil'], 'Se llama mareomotriz.'],
      ['El carbón', '¿Qué tipo de fuente es?', 'No renovable', ['Renovable', 'Inagotable'], 'Combustible fósil.'],
      ['El uranio de las centrales nucleares', '¿Qué tipo de fuente es?', 'No renovable', ['Renovable', 'Eólica'], 'Es un mineral que se agota.'],
      ['El viento', '¿Qué tipo de fuente es?', 'Renovable', ['No renovable', 'Fósil'], 'Energía eólica.'],
      ['El petróleo', '¿De dónde procede?', 'De restos de seres vivos de hace millones de años', ['Del viento', 'Del sol directamente'], 'Por eso es un combustible fósil.'],
      ['Una central hidroeléctrica usa…', 'Elige la respuesta.', 'La fuerza del agua', ['El carbón', 'El gas'], 'Es renovable.']
    ]],
    'Impactos en el planeta': ['Contaminación y cambio climático.', [
      ['Nube de contaminación sobre una gran ciudad', '¿Cómo se llama?', 'Esmog', ['Niebla limpia', 'Arcoíris'], 'Mezcla de humo y niebla.'],
      ['Lluvia con ácidos que daña bosques y edificios', '¿Cómo se llama?', 'Lluvia ácida', ['Granizo', 'Rocío'], 'La causan gases de la quema de combustibles.'],
      ['Gases que retienen el calor en la atmósfera', '¿Cómo se llaman?', 'Gases de efecto invernadero', ['Gases nobles', 'Oxígeno'], 'Como el dióxido de carbono.'],
      ['¿Qué consecuencia tiene el cambio climático?', 'Elige la respuesta.', 'Sube el nivel del mar', ['Hay más hielo en los polos', 'Bajan las temperaturas'], 'Se derrite el hielo de los polos.'],
      ['Nuestra «huella de carbono» es…', 'Elige la respuesta.', 'Los gases que emitimos con nuestras actividades', ['Una huella en la arena', 'Un tipo de lápiz'], 'Podemos reducirla.'],
      ['¿Qué reduce las emisiones?', 'Elige la mejor opción.', 'Usar transporte público', ['Dejar el coche encendido', 'Usar más aire acondicionado'], 'Menos combustible quemado.']
    ]],
    'Objetivos para 2030': ['Los Objetivos de Desarrollo Sostenible.', [
      ['¿Cuántos ODS hay?', 'Elige la respuesta.', '17', ['10', '30'], 'Diecisiete objetivos.'],
      ['¿Qué organización aprobó los ODS?', 'Elige la respuesta.', 'La ONU', ['La FIFA', 'La NASA'], 'Naciones Unidas, en 2015.'],
      ['ODS 7', '¿De qué trata?', 'Energía asequible y no contaminante', ['Vida submarina', 'Hambre cero'], 'Energía limpia para todos.'],
      ['ODS 13', '¿De qué trata?', 'Acción por el clima', ['Educación de calidad', 'Igualdad de género'], 'Frenar el cambio climático.'],
      ['ODS 14', '¿De qué trata?', 'Vida submarina', ['Ciudades sostenibles', 'Fin de la pobreza'], 'Proteger océanos y mares.'],
      ['¿Qué puedes hacer tú por los ODS?', 'Elige la respuesta.', 'Ahorrar energía, reciclar y cuidar a los demás', ['Nada, es cosa de los gobiernos', 'Gastar más'], 'Cada acción cuenta.']
    ]]
  }),
  natureTopic(6, 5, '¡Vaya chispa!', 'La electricidad · Circuitos, conductores y aislantes · Electromagnetismo y robótica.', [
    ['La electricidad', 'Es una forma de energía producida por el movimiento de cargas eléctricas. La corriente eléctrica circula por los conductores.'],
    ['El circuito eléctrico', 'Generador (pila), conductores (cables), receptores (bombilla, motor) e interruptor. En serie, los receptores van uno tras otro; en paralelo, cada uno en su rama.'],
    ['Conductores y aislantes', 'Conductores: metales como el cobre. Aislantes: plástico, goma, madera, vidrio.'],
    ['Electromagnetismo', 'Un electroimán es un imán que funciona con corriente eléctrica: se activa y desactiva. Lo usan motores, timbres y robots.']
  ], {
    'Monta el circuito': ['Elementos de un circuito eléctrico.', [
      ['Proporciona la energía al circuito.', '¿Qué es?', 'El generador (pila)', ['La bombilla', 'El interruptor'], 'Sin generador no hay corriente.'],
      ['Abre o cierra el paso de la corriente.', '¿Qué es?', 'El interruptor', ['El cable', 'La pila'], 'Encendemos y apagamos.'],
      ['Transforma la electricidad en luz.', '¿Qué es?', 'Un receptor: la bombilla', ['El generador', 'El conductor'], 'Los receptores usan la energía.'],
      ['Si el circuito está abierto…', '¿Qué pasa?', 'No circula la corriente', ['La bombilla brilla más', 'La pila se carga'], 'El circuito debe estar cerrado.'],
      ['Dos bombillas en serie: si una se funde…', '¿Qué pasa con la otra?', 'Se apaga', ['Brilla más', 'Sigue igual'], 'En serie solo hay un camino.'],
      ['Dos bombillas en paralelo: si una se funde…', '¿Qué pasa con la otra?', 'Sigue encendida', ['Se apaga', 'Explota'], 'Cada una tiene su propio camino.']
    ]],
    '¿Conduce la electricidad?': ['Materiales y electricidad segura.', [
      ['El cobre de los cables', '¿Cómo es?', 'Conductor', ['Aislante', 'Imán'], 'Deja pasar la corriente.'],
      ['La goma que recubre los cables', '¿Cómo es?', 'Aislante', ['Conductor', 'Metal'], 'Nos protege de las descargas.'],
      ['Una llave de hierro', '¿Cómo es?', 'Conductora', ['Aislante', 'Plástica'], 'Los metales conducen.'],
      ['Un vaso de vidrio', '¿Cómo es?', 'Aislante', ['Conductor', 'Magnético'], 'El vidrio no conduce la electricidad.'],
      ['¿Por qué no se tocan los enchufes con las manos mojadas?', 'Elige la respuesta.', 'El agua con sales conduce la electricidad', ['Se oxidan los enchufes', 'No pasa nada'], 'Riesgo de descarga.'],
      ['¿Qué efecto de la electricidad usa una tostadora?', 'Elige la respuesta.', 'Calorífico', ['Luminoso', 'Magnético'], 'Transforma electricidad en calor.']
    ]],
    'Imanes y robots': ['Electromagnetismo y robótica.', [
      ['Imán que funciona solo cuando pasa corriente', '¿Qué es?', 'Un electroimán', ['Un imán natural', 'Una pila'], 'Se puede encender y apagar.'],
      ['¿En qué se diferencia de un imán normal?', 'Elige la respuesta.', 'Se puede activar y desactivar', ['Atrae la madera', 'No tiene polos'], 'Depende de la corriente.'],
      ['Grúa que levanta coches en un desguace', '¿Qué usa?', 'Un gran electroimán', ['Pegamento', 'Una cuerda'], 'Suelta el coche al cortar la corriente.'],
      ['Partes de un robot que captan información (luz, distancia)', '¿Cómo se llaman?', 'Sensores', ['Ruedas', 'Baterías'], 'Como los sentidos del robot.'],
      ['Partes de un robot que producen movimiento', '¿Cómo se llaman?', 'Motores o actuadores', ['Sensores', 'Programas'], 'Transforman electricidad en movimiento.'],
      ['El robot sigue una lista de órdenes.', '¿Cómo se llama?', 'Programa', ['Circuito en serie', 'Electroimán'], 'La programación le dice qué hacer.']
    ]]
  }),
  natureTopic(6, 6, '¡Buen viaje!', 'Fuerzas y movimiento: por tierra y por agua · Velocidad, rozamiento y flotación.', [
    ['El movimiento', 'Un cuerpo se mueve cuando cambia de posición. La velocidad indica la distancia recorrida en un tiempo: velocidad = distancia ÷ tiempo (km/h, m/s).'],
    ['Fuerzas en tierra', 'El rozamiento frena el movimiento; las ruedas lo reducen. La gravedad nos mantiene en el suelo.'],
    ['Fuerzas en el agua', 'El empuje permite que los barcos floten. La forma alargada (hidrodinámica) ayuda a avanzar con menos resistencia.']
  ], {
    'Velocidad': ['Calcula y compara velocidades.', [
      ['Un coche recorre 120 km en 2 horas.', '¿A qué velocidad va?', '60 km/h', ['240 km/h', '122 km/h'], 'Velocidad = 120 ÷ 2.'],
      ['Un ciclista recorre 30 km en 1 hora.', '¿A qué velocidad va?', '30 km/h', ['3 km/h', '60 km/h'], 'Distancia ÷ tiempo.'],
      ['Andando a 5 km/h durante 2 horas…', '¿Qué distancia recorres?', '10 km', ['7 km', '2,5 km'], 'Distancia = velocidad × tiempo.'],
      ['¿Qué mide el velocímetro de un coche?', 'Elige la respuesta.', 'La velocidad', ['La gasolina', 'La temperatura'], 'Se expresa en km/h.'],
      ['¿Quién es más rápido?', 'Elige la respuesta.', 'Un tren de alta velocidad', ['Una persona andando', 'Una bicicleta'], 'El AVE supera los 300 km/h.'],
      ['¿En qué unidad se expresa la velocidad?', 'Elige la respuesta.', 'km/h', ['kg', '°C'], 'Kilómetros por hora.']
    ]],
    'Por tierra': ['Fuerzas en el movimiento terrestre.', [
      ['La fuerza que se opone al movimiento al arrastrar una caja', '¿Cuál es?', 'El rozamiento', ['El empuje', 'El magnetismo'], 'Depende de las superficies.'],
      ['¿Por qué inventamos la rueda?', 'Elige la respuesta.', 'Para reducir el rozamiento', ['Para aumentar el peso', 'Para flotar'], 'Rodar cuesta menos que arrastrar.'],
      ['¿Por qué patinamos sobre el hielo?', 'Elige la respuesta.', 'Porque hay muy poco rozamiento', ['Porque hay mucho rozamiento', 'Por el magnetismo'], 'El hielo es muy liso.'],
      ['Los dibujos de las ruedas de un coche', '¿Para qué sirven?', 'Para agarrarse mejor al suelo', ['Para ir más despacio siempre', 'Para decorar'], 'Aumentan el agarre.'],
      ['Al saltar volvemos al suelo por…', 'Elige la respuesta.', 'La gravedad', ['El rozamiento', 'El empuje del agua'], 'La Tierra nos atrae.'],
      ['El cinturón de seguridad…', '¿Para qué sirve?', 'Para que no salgamos despedidos al frenar', ['Para ir más rápido', 'Para no tener frío'], 'Al frenar, nuestro cuerpo tiende a seguir moviéndose.']
    ]],
    'Por agua': ['Flotación y navegación.', [
      ['Fuerza que el agua ejerce hacia arriba', '¿Cómo se llama?', 'Empuje', ['Gravedad', 'Rozamiento'], 'Principio de Arquímedes.'],
      ['¿Por qué un barco tiene la proa en punta?', 'Elige la respuesta.', 'Para cortar el agua con menos resistencia', ['Para que pese más', 'Para decorarlo'], 'Forma hidrodinámica.'],
      ['El submarino de Isaac Peral', '¿Cómo baja y sube?', 'Llenando y vaciando tanques de agua', ['Con hélices en el techo', 'Con un imán'], 'Cambia su densidad.'],
      ['Un velero avanza gracias a…', 'Elige la respuesta.', 'La fuerza del viento en las velas', ['El rozamiento', 'La gravedad'], 'Energía eólica.'],
      ['El puerto de Cartagena', '¿Qué transporte acoge?', 'Barcos y buques', ['Aviones', 'Trenes'], 'Transporte por agua.'],
      ['Un chaleco salvavidas te ayuda a flotar porque…', 'Elige la respuesta.', 'Es menos denso que el agua', ['Es más pesado', 'Tiene imanes'], 'Aumenta tu flotabilidad.']
    ]]
  })
]
