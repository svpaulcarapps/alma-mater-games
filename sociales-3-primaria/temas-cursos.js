// Temas de Ciencias Sociales: 3.º (unidades 2-6), 4.º, 5.º y 6.º de Primaria.
// Siguen las unidades y los objetivos de Edelvives Digital Plus (FanFest, Murcia). Cada tema es una sección.
// Formato de cada reto: [texto, pregunta, respuesta correcta, [distractores], explicación]
gameCatalog['Teoría'][2] = 'Repasa las ideas principales del tema.'
const socialTopic = (course, number, title, description, theory, games) => {
  const activities = {'Teoría': []}
  let index = 0
  for (const [name, [summary, rows]] of Object.entries(games)) {
    gameCatalog[name] ??= ['sociales-' + course + '-' + number + '-' + (index + 1), [6, 7, 8, 9][(number + index) % 4], summary, 4 + (number + index) % 4, 6]
    activities[name] = rows.map(([text, question, answer, wrong, explanation]) => [text, question, [answer, ...wrong], explanation])
    index++
  }
  return {title: number + '. ' + title, description, theory, activities}
}

courses[3].push(
  socialTopic(3, 2, 'Recoges lo que siembras', 'Necesidades humanas, profesiones y sectores económicos · El uso del dinero y el cuidado del entorno.', [
    ['Necesidades', 'Las personas necesitamos alimento, vivienda, ropa, salud y educación. Para cubrirlas trabajamos y usamos recursos.'],
    ['Sectores económicos', 'Primario: obtiene recursos de la naturaleza (agricultura, ganadería, pesca, minería). Secundario: transforma materias primas (industria, construcción). Terciario: ofrece servicios.'],
    ['El dinero', 'Sirve para intercambiar bienes y servicios. Ahorrar y consumir con responsabilidad es importante.']
  ], {
    '¿Qué sector es?': ['Clasifica cada trabajo por sectores.', [
      ['Una agricultora recoge limones en la huerta.', '¿A qué sector pertenece?', 'Primario', ['Secundario', 'Terciario'], 'Obtiene productos de la naturaleza.'],
      ['Un pescador del puerto de Cartagena', '¿A qué sector pertenece?', 'Primario', ['Terciario', 'Secundario'], 'La pesca es sector primario.'],
      ['Una fábrica de conservas convierte tomates en tomate frito.', '¿A qué sector pertenece?', 'Secundario', ['Primario', 'Terciario'], 'Transforma materias primas.'],
      ['Un albañil construye una casa.', '¿A qué sector pertenece?', 'Secundario', ['Primario', 'Terciario'], 'La construcción es sector secundario.'],
      ['Una maestra enseña en el colegio.', '¿A qué sector pertenece?', 'Terciario', ['Primario', 'Secundario'], 'Ofrece un servicio.'],
      ['Un ganadero cuida ovejas.', '¿A qué sector pertenece?', 'Primario', ['Secundario', 'Terciario'], 'La ganadería es sector primario.']
    ]],
    'Profesiones y necesidades': ['Relaciona trabajos con necesidades.', [
      ['Necesitas un tratamiento porque estás enfermo.', '¿Qué profesional te ayuda?', 'Una médica', ['Un carpintero', 'Una panadera'], 'Cubre la necesidad de salud.'],
      ['Necesitas pan para el desayuno.', '¿Quién lo elabora?', 'El panadero', ['La bombera', 'El cartero'], 'Cubre la necesidad de alimento.'],
      ['Necesitas aprender a leer.', '¿Quién te ayuda?', 'Un maestro', ['Un pescador', 'Una conductora'], 'Cubre la necesidad de educación.'],
      ['Necesitas una casa donde vivir.', '¿Quién la construye?', 'Albañiles y arquitectas', ['Pescadores', 'Peluqueros'], 'Cubre la necesidad de vivienda.'],
      ['¿Cuál de estas es una necesidad básica?', 'Elige la respuesta.', 'Alimentarse', ['Tener un videojuego', 'Comprar golosinas'], 'Las necesidades básicas son imprescindibles para vivir.'],
      ['Ahorrar parte de tu paga…', '¿Qué es?', 'Guardar dinero para el futuro', ['Gastarlo todo', 'Perderlo'], 'Consumo responsable.']
    ]],
    'Cuidamos el entorno': ['Acciones que dañan o protegen la naturaleza.', [
      ['Tirar restos de plásticos al campo', '¿Daña o protege?', 'Daña', ['Protege', 'No afecta'], 'Contamina el suelo y daña a los animales.'],
      ['Regar con goteo en la huerta', '¿Daña o protege?', 'Protege', ['Daña', 'No afecta'], 'Ahorra agua, un recurso escaso en Murcia.'],
      ['Pescar crías de peces', '¿Daña o protege?', 'Daña', ['Protege', 'No afecta'], 'Impide que las especies se reproduzcan.'],
      ['Separar la basura para reciclar', '¿Daña o protege?', 'Protege', ['Daña', 'No afecta'], 'Los residuos se aprovechan.'],
      ['Una fábrica que echa humo sin filtros', '¿Daña o protege?', 'Daña', ['Protege', 'No afecta'], 'Contamina el aire.'],
      ['Comprar fruta de cercanía', '¿Daña o protege?', 'Protege', ['Daña', 'No afecta'], 'Menos transporte, menos contaminación.']
    ]]
  }),
  socialTopic(3, 3, '¡No te lo pierdas!', 'El sector terciario, el turismo y el patrimonio cultural de nuestra localidad.', [
    ['El sector terciario', 'Agrupa los servicios: comercio, transporte, turismo, sanidad, educación, comunicación…'],
    ['El turismo', 'Las personas visitan lugares por sus playas, monumentos, fiestas o gastronomía. Los folletos turísticos informan de lo que se puede visitar.'],
    ['El patrimonio cultural', 'Son los monumentos, tradiciones, fiestas y costumbres que heredamos. En Cartagena: el Teatro Romano, la muralla, Carthagineses y Romanos o la Semana Santa.']
  ], {
    'Servicios a tu alrededor': ['Reconoce los servicios del sector terciario.', [
      ['Un conductor de autobús', '¿Qué servicio ofrece?', 'Transporte', ['Comercio', 'Sanidad'], 'Lleva personas de un lugar a otro.'],
      ['Una dependienta de una tienda de ropa', '¿Qué servicio ofrece?', 'Comercio', ['Educación', 'Transporte'], 'Vende productos.'],
      ['Un enfermero del hospital', '¿Qué servicio ofrece?', 'Sanidad', ['Turismo', 'Comercio'], 'Cuida la salud.'],
      ['Una guía que enseña la ciudad a visitantes', '¿Qué servicio ofrece?', 'Turismo', ['Sanidad', 'Industria'], 'Atiende a turistas.'],
      ['Una periodista de la radio', '¿Qué servicio ofrece?', 'Comunicación', ['Agricultura', 'Construcción'], 'Informa a la población.'],
      ['¿A qué sector pertenecen todos estos trabajos?', 'Elige la respuesta.', 'Terciario', ['Primario', 'Secundario'], 'Son servicios.']
    ]],
    'Folleto turístico': ['Lee e interpreta información turística.', [
      ['«Teatro Romano de Cartagena. Abierto de martes a domingo. Lunes cerrado.»', '¿Qué día no puedes visitarlo?', 'El lunes', ['El sábado', 'El martes'], 'Lee bien los horarios.'],
      ['«Entrada general: 6 €. Menores de 12 años: gratis.»', '¿Cuánto paga una niña de 8 años?', 'Nada, es gratis', ['6 €', '12 €'], 'Es menor de 12 años.'],
      ['En un folleto aparece un dibujo de un tenedor y un cuchillo.', '¿Qué indica?', 'Un restaurante', ['Un museo', 'Una playa'], 'Los símbolos dan información rápida.'],
      ['¿Para qué sirve un folleto turístico?', 'Elige la respuesta.', 'Para dar a conocer lugares que visitar', ['Para pagar impuestos', 'Para hacer deberes'], 'Promociona el turismo.'],
      ['«Visita guiada a las 11:00 y a las 17:00.»', '¿Cuántas visitas hay al día?', 'Dos', ['Una', 'Tres'], 'Una por la mañana y otra por la tarde.'],
      ['¿Qué información NO suele tener un folleto turístico?', 'Elige la respuesta.', 'Las notas de los alumnos', ['Horarios', 'Precios'], 'Informa de lugares y servicios.']
    ]],
    'Nuestro patrimonio': ['Valora el patrimonio cultural.', [
      ['El Teatro Romano de Cartagena', '¿Qué tipo de patrimonio es?', 'Un monumento', ['Una fiesta', 'Una receta'], 'Es patrimonio material.'],
      ['Las fiestas de Carthagineses y Romanos', '¿Qué tipo de patrimonio es?', 'Una tradición festiva', ['Un monumento', 'Un río'], 'Es patrimonio inmaterial.'],
      ['El caldero del Mar Menor', '¿Qué tipo de patrimonio es?', 'Gastronómico', ['Un edificio', 'Un deporte'], 'La gastronomía también es patrimonio.'],
      ['¿Cómo cuidamos el patrimonio?', 'Elige la respuesta.', 'Respetándolo y sin pintar en él', ['Llevándonos piedras', 'Haciendo pintadas'], 'Es de todas las personas.'],
      ['Un museo', '¿Para qué sirve?', 'Para conservar y mostrar objetos valiosos', ['Para vender comida', 'Para dormir'], 'Conserva nuestra historia.'],
      ['¿Por qué es importante el patrimonio?', 'Elige la respuesta.', 'Nos cuenta nuestra historia y nuestra cultura', ['No es importante', 'Solo atrae dinero'], 'Lo heredamos y lo transmitimos.']
    ]]
  }),
  socialTopic(3, 4, '¡Cómo pasa el tiempo!', 'El paso del tiempo, las fuentes de la historia, el árbol genealógico y las edades de la historia.', [
    ['Medir el tiempo', 'Día, semana, mes, año, década (10 años), siglo (100 años) y milenio (1000 años).'],
    ['Las fuentes', 'Para conocer el pasado usamos fuentes: escritas (libros, cartas), materiales (objetos, edificios), orales (testimonios) y gráficas (fotos).'],
    ['Edades de la historia', 'Prehistoria, Edad Antigua, Edad Media, Edad Moderna y Edad Contemporánea. La invención de la escritura marca el final de la Prehistoria.']
  ], {
    'Medimos el tiempo': ['Unidades de tiempo.', [
      ['10 años', '¿Cómo se llama?', 'Una década', ['Un siglo', 'Un milenio'], 'Década = 10 años.'],
      ['100 años', '¿Cómo se llama?', 'Un siglo', ['Una década', 'Un lustro'], 'Siglo = 100 años.'],
      ['1000 años', '¿Cómo se llama?', 'Un milenio', ['Un siglo', 'Una década'], 'Milenio = 1000 años.'],
      ['El año 2026 pertenece al siglo…', 'Elige la respuesta.', 'XXI', ['XX', 'XXII'], 'Del 2001 al 2100: siglo XXI.'],
      ['¿Qué número romano es el XV?', 'Elige la respuesta.', '15', ['16', '14'], 'X = 10, V = 5.'],
      ['¿Cuántos meses tiene un año?', 'Elige la respuesta.', '12', ['10', '52'], 'De enero a diciembre.']
    ]],
    'Fuentes de la historia': ['Clasifica las fuentes históricas.', [
      ['Un diario escrito por tu bisabuela', '¿Qué tipo de fuente es?', 'Escrita', ['Material', 'Oral'], 'Es un texto.'],
      ['Una vasija romana del museo', '¿Qué tipo de fuente es?', 'Material', ['Escrita', 'Oral'], 'Es un objeto.'],
      ['Tu abuelo te cuenta cómo era el colegio antes', '¿Qué tipo de fuente es?', 'Oral', ['Escrita', 'Material'], 'Es un testimonio contado.'],
      ['Una foto antigua de tu familia', '¿Qué tipo de fuente es?', 'Gráfica', ['Oral', 'Material'], 'Es una imagen.'],
      ['La muralla de Cartagena', '¿Qué tipo de fuente es?', 'Material', ['Oral', 'Escrita'], 'Los edificios son fuentes materiales.'],
      ['Padres, abuelos, bisabuelos…', '¿Cómo se representa?', 'En un árbol genealógico', ['En un mapa', 'En un folleto'], 'Muestra los miembros de la familia por generaciones.']
    ]],
    'Las edades de la historia': ['Ordena las grandes etapas.', [
      ['Las personas vivían en cuevas y aún no existía la escritura.', '¿Qué etapa es?', 'Prehistoria', ['Edad Media', 'Edad Contemporánea'], 'Termina con la invención de la escritura.'],
      ['Época de los romanos y los griegos', '¿Qué etapa es?', 'Edad Antigua', ['Edad Moderna', 'Prehistoria'], 'Empieza con la escritura.'],
      ['Época de castillos, caballeros y monasterios', '¿Qué etapa es?', 'Edad Media', ['Edad Antigua', 'Edad Contemporánea'], 'Duró unos mil años.'],
      ['Comienza con la llegada de Colón a América en 1492.', '¿Qué etapa es?', 'Edad Moderna', ['Edad Media', 'Prehistoria'], 'Época de grandes descubrimientos.'],
      ['La época en la que vivimos', '¿Qué etapa es?', 'Edad Contemporánea', ['Edad Moderna', 'Edad Antigua'], 'Empieza en 1789.'],
      ['¿Qué invento marca el fin de la Prehistoria?', 'Elige la respuesta.', 'La escritura', ['La rueda', 'El fuego'], 'Con ella empieza la Historia.']
    ]]
  }),
  socialTopic(3, 5, 'En busca del norte', 'Representar la Tierra · Mapas, planos, puntos cardinales y orientación.', [
    ['Representar la Tierra', 'El globo terráqueo es una esfera que representa la Tierra. El mapa es una representación plana.'],
    ['Mapas y planos', 'El plano representa un lugar pequeño (una casa, un barrio). El mapa, un lugar grande. La leyenda explica los símbolos y la escala indica cuánto se ha reducido.'],
    ['Orientarse', 'Puntos cardinales: norte, sur, este y oeste. El sol sale por el este y se pone por el oeste. La brújula señala el norte.']
  ], {
    'Puntos cardinales': ['Oriéntate en el espacio.', [
      ['¿Por dónde sale el sol?', 'Elige la respuesta.', 'Por el este', ['Por el oeste', 'Por el norte'], 'Sale por el este.'],
      ['¿Por dónde se pone el sol?', 'Elige la respuesta.', 'Por el oeste', ['Por el este', 'Por el sur'], 'Se pone por el oeste.'],
      ['¿Qué instrumento señala el norte?', 'Elige la respuesta.', 'La brújula', ['El termómetro', 'El reloj'], 'Su aguja apunta al norte.'],
      ['En los mapas, ¿dónde suele estar el norte?', 'Elige la respuesta.', 'Arriba', ['Abajo', 'A la izquierda'], 'Por convención, arriba.'],
      ['Miras al norte. El este queda…', 'Elige la respuesta.', 'A tu derecha', ['A tu izquierda', 'Detrás'], 'Norte delante, este a la derecha.'],
      ['¿Cuántos puntos cardinales hay?', 'Elige la respuesta.', 'Cuatro', ['Dos', 'Ocho'], 'Norte, sur, este y oeste.']
    ]],
    'Mapas y planos': ['Interpreta mapas y planos.', [
      ['El dibujo de tu clase visto desde arriba', '¿Qué es?', 'Un plano', ['Un mapa del mundo', 'Un globo'], 'Representa un lugar pequeño.'],
      ['Representación de España en papel', '¿Qué es?', 'Un mapa', ['Un plano', 'Un globo terráqueo'], 'Representa un territorio grande.'],
      ['Cuadro que explica qué significa cada símbolo', '¿Cómo se llama?', 'La leyenda', ['La escala', 'El título'], 'Ayuda a leer el mapa.'],
      ['Indica cuántas veces se ha reducido la realidad', '¿Cómo se llama?', 'La escala', ['La leyenda', 'La brújula'], 'Por ejemplo, 1 cm = 1 km.'],
      ['Esfera que representa la Tierra', '¿Qué es?', 'El globo terráqueo', ['El plano', 'La leyenda'], 'Es la representación más fiel.'],
      ['En un mapa, el color azul suele indicar…', 'Elige la respuesta.', 'Agua: mares y ríos', ['Montañas', 'Ciudades'], 'Convenciones de color.']
    ]],
    'Exploradores': ['Localiza lugares.', [
      ['Cartagena está junto al mar Mediterráneo, en el…', 'Elige la respuesta.', 'Sureste de España', ['Noroeste de España', 'Centro de Francia'], 'Región de Murcia, al sureste.'],
      ['Una cuadrícula con letras y números en un mapa sirve para…', 'Elige la respuesta.', 'Localizar puntos', ['Pintar el mapa', 'Medir la temperatura'], 'Por ejemplo, B3.'],
      ['¿Qué continente está al sur de Europa?', 'Elige la respuesta.', 'África', ['Asia', 'Oceanía'], 'Separados por el Mediterráneo.'],
      ['La línea imaginaria que divide la Tierra en dos hemisferios', '¿Cómo se llama?', 'El ecuador', ['El meridiano', 'El polo'], 'Hemisferio norte y sur.'],
      ['¿En qué hemisferio está España?', 'Elige la respuesta.', 'Norte', ['Sur', 'Ninguno'], 'Al norte del ecuador.'],
      ['Los puntos más al norte y al sur de la Tierra', '¿Cómo se llaman?', 'Polos', ['Ecuadores', 'Trópicos'], 'Polo norte y polo sur.']
    ]]
  }),
  socialTopic(3, 6, 'Por el bien del planeta', 'Amenazas al entorno y acciones sostenibles · Las 3 erres.', [
    ['Amenazas', 'Contaminación del aire, del agua y del suelo, incendios, deforestación, exceso de residuos y cambio climático.'],
    ['Las 3 erres', 'Reducir (consumir menos), reutilizar (dar otro uso) y reciclar (separar residuos para fabricar cosas nuevas).'],
    ['Contenedores', 'Amarillo: envases y plásticos. Azul: papel y cartón. Verde: vidrio. Marrón: orgánico. Gris: el resto.']
  ], {
    '¿A qué contenedor?': ['Separa los residuos.', [
      ['Una botella de plástico', '¿A qué contenedor va?', 'Amarillo', ['Azul', 'Verde'], 'Envases y plásticos.'],
      ['Una caja de cartón', '¿A qué contenedor va?', 'Azul', ['Amarillo', 'Marrón'], 'Papel y cartón.'],
      ['Un tarro de cristal', '¿A qué contenedor va?', 'Verde', ['Azul', 'Gris'], 'Vidrio.'],
      ['Pieles de plátano', '¿A qué contenedor va?', 'Marrón', ['Amarillo', 'Verde'], 'Residuos orgánicos.'],
      ['Una lata de refresco', '¿A qué contenedor va?', 'Amarillo', ['Verde', 'Azul'], 'Las latas son envases.'],
      ['Pilas gastadas', '¿Dónde van?', 'A un punto de recogida especial', ['Al marrón', 'Al azul'], 'Son residuos peligrosos.']
    ]],
    'Reducir, reutilizar, reciclar': ['Clasifica las acciones sostenibles.', [
      ['Usar una botella reutilizable en vez de comprar agua', '¿Qué erre es?', 'Reducir', ['Reciclar', 'Ninguna'], 'Generas menos residuos.'],
      ['Hacer un portalápices con un bote', '¿Qué erre es?', 'Reutilizar', ['Reducir', 'Reciclar'], 'Le das otro uso.'],
      ['Llevar el papel al contenedor azul', '¿Qué erre es?', 'Reciclar', ['Reutilizar', 'Reducir'], 'Se fabrica papel nuevo.'],
      ['Imprimir por las dos caras', '¿Qué erre es?', 'Reducir', ['Reciclar', 'Reutilizar'], 'Gastas menos papel.'],
      ['Dar tu ropa pequeña a un primo', '¿Qué erre es?', 'Reutilizar', ['Reciclar', 'Reducir'], 'Otra persona la vuelve a usar.'],
      ['Llevar bolsa de tela a la compra', '¿Qué erre es?', 'Reducir', ['Reciclar', 'Reutilizar'], 'Evitas bolsas de plástico.']
    ]],
    '¿Sostenible o no?': ['Detecta acciones no sostenibles.', [
      ['Dejar la luz encendida al salir', '¿Es sostenible?', 'No', ['Sí', 'Da igual'], 'Malgasta energía.'],
      ['Ir al colegio andando', '¿Es sostenible?', 'Sí', ['No', 'Da igual'], 'No contamina.'],
      ['Ducharse en lugar de bañarse', '¿Es sostenible?', 'Sí', ['No', 'Da igual'], 'Se gasta menos agua.'],
      ['Tirar el aceite usado por el fregadero', '¿Es sostenible?', 'No', ['Sí', 'Da igual'], 'Contamina mucho el agua.'],
      ['Usar papel de un solo lado y tirarlo', '¿Es sostenible?', 'No', ['Sí', 'Da igual'], 'Aprovecha las dos caras.'],
      ['El Mar Menor necesita…', 'Elige la respuesta.', 'Que no lleguen vertidos contaminantes', ['Más plásticos', 'Más coches en la orilla'], 'Cuidar el entorno cercano.']
    ]]
  })
)

courses[4] = [
  socialTopic(4, 1, 'Una casa comunitaria', 'La Tierra en el universo · Geosfera, hidrosfera y atmósfera · Rocas y ciclo del agua.', [
    ['El universo', 'Formado por galaxias, estrellas y planetas. La Tierra es un planeta del sistema solar, en la galaxia Vía Láctea.'],
    ['Partes de la Tierra', 'Geosfera (parte sólida: corteza, manto y núcleo), hidrosfera (el agua) y atmósfera (capa de aire). Donde hay vida: biosfera.'],
    ['Las rocas', 'Pueden ser magmáticas (del magma, como el granito), sedimentarias (de restos acumulados, como la caliza) o metamórficas (transformadas, como el mármol).'],
    ['El ciclo del agua', 'Evaporación → condensación (nubes) → precipitación → el agua vuelve a ríos, mares y acuíferos.']
  ], {
    'Nuestro lugar en el universo': ['La Tierra y el universo.', [
      ['Nuestra galaxia', '¿Cómo se llama?', 'La Vía Láctea', ['Andrómeda', 'El sistema solar'], 'El sistema solar está dentro de ella.'],
      ['La estrella más cercana a la Tierra', '¿Cuál es?', 'El Sol', ['La Luna', 'Marte'], 'Nos da luz y calor.'],
      ['El satélite de la Tierra', '¿Cuál es?', 'La Luna', ['El Sol', 'Venus'], 'Gira alrededor de la Tierra.'],
      ['Grupos enormes de estrellas', '¿Cómo se llaman?', 'Galaxias', ['Satélites', 'Cometas'], 'Hay miles de millones.'],
      ['¿Qué lugar ocupa la Tierra desde el Sol?', 'Elige la respuesta.', 'El tercero', ['El primero', 'El quinto'], 'Mercurio, Venus, Tierra…'],
      ['El conjunto de todo lo que existe: galaxias, estrellas, planetas…', '¿Qué es?', 'El universo', ['La atmósfera', 'El continente'], 'Es inmenso.']
    ]],
    'Capas de la Tierra': ['Geosfera, hidrosfera y atmósfera.', [
      ['La capa de aire que rodea la Tierra', '¿Cómo se llama?', 'Atmósfera', ['Hidrosfera', 'Geosfera'], 'Nos protege y nos da oxígeno.'],
      ['Toda el agua de la Tierra: océanos, ríos, hielo…', '¿Cómo se llama?', 'Hidrosfera', ['Atmósfera', 'Corteza'], 'Hidro = agua.'],
      ['La parte sólida de la Tierra', '¿Cómo se llama?', 'Geosfera', ['Hidrosfera', 'Biosfera'], 'Formada por rocas y minerales.'],
      ['La capa más externa de la geosfera, donde vivimos', '¿Cuál es?', 'La corteza', ['El núcleo', 'El manto'], 'Es la más fina.'],
      ['La capa más interna y caliente', '¿Cuál es?', 'El núcleo', ['La corteza', 'La atmósfera'], 'Está en el centro de la Tierra.'],
      ['Donde hay seres vivos', '¿Cómo se llama?', 'Biosfera', ['Geosfera', 'Núcleo'], 'Incluye partes de las otras capas.']
    ]],
    'Rocas y agua': ['Clasifica rocas y recorre el ciclo del agua.', [
      ['El granito, formado al enfriarse el magma', '¿Qué tipo de roca es?', 'Magmática', ['Sedimentaria', 'Metamórfica'], 'Procede del magma.'],
      ['La caliza, formada por restos acumulados', '¿Qué tipo de roca es?', 'Sedimentaria', ['Magmática', 'Metamórfica'], 'Se forma por capas.'],
      ['El mármol, transformado por presión y calor', '¿Qué tipo de roca es?', 'Metamórfica', ['Magmática', 'Sedimentaria'], 'Viene de la caliza.'],
      ['El agua del mar se calienta y sube como vapor.', '¿Qué fase del ciclo es?', 'Evaporación', ['Precipitación', 'Condensación'], 'Primer paso del ciclo.'],
      ['El vapor se enfría y forma nubes.', '¿Qué fase del ciclo es?', 'Condensación', ['Evaporación', 'Infiltración'], 'Se forman gotitas.'],
      ['El agua cae en forma de lluvia o nieve.', '¿Qué fase del ciclo es?', 'Precipitación', ['Evaporación', 'Condensación'], 'Vuelve a la superficie.']
    ]]
  }),
  socialTopic(4, 2, 'La Tierra es noticia', 'El tiempo atmosférico y su predicción · Catástrofes naturales · El cambio climático.', [
    ['Tiempo atmosférico', 'Es el estado de la atmósfera en un lugar y momento: temperatura, precipitaciones, viento, nubosidad, humedad y presión.'],
    ['Instrumentos', 'Termómetro (temperatura), pluviómetro (lluvia), anemómetro (velocidad del viento), veleta (dirección del viento), barómetro (presión).'],
    ['Catástrofes naturales', 'Terremotos, erupciones volcánicas, inundaciones (como las DANA en Murcia), sequías, huracanes. La previsión ayuda a protegernos.'],
    ['Cambio climático', 'El calentamiento del planeta por la contaminación. Podemos frenarlo con energías limpias y consumo responsable.']
  ], {
    'Instrumentos del tiempo': ['Relaciona cada instrumento con lo que mide.', [
      ['Mide la cantidad de lluvia', '¿Qué instrumento es?', 'Pluviómetro', ['Termómetro', 'Veleta'], 'Se mide en litros por metro cuadrado.'],
      ['Indica la dirección del viento', '¿Qué instrumento es?', 'Veleta', ['Anemómetro', 'Barómetro'], 'Señala de dónde viene.'],
      ['Mide la velocidad del viento', '¿Qué instrumento es?', 'Anemómetro', ['Veleta', 'Pluviómetro'], 'Gira con el viento.'],
      ['Mide la temperatura del aire', '¿Qué instrumento es?', 'Termómetro', ['Barómetro', 'Veleta'], 'En grados Celsius.'],
      ['Mide la presión atmosférica', '¿Qué instrumento es?', 'Barómetro', ['Termómetro', 'Anemómetro'], 'Ayuda a predecir el tiempo.'],
      ['Lugar con muchos instrumentos para estudiar el tiempo', '¿Cómo se llama?', 'Estación meteorológica', ['Biblioteca', 'Observatorio de aves'], 'Recoge datos cada día.']
    ]],
    'El hombre del tiempo': ['Interpreta la previsión meteorológica.', [
      ['☀️ en el mapa', '¿Qué significa?', 'Despejado', ['Lluvia', 'Nieve'], 'Cielo sin nubes.'],
      ['🌧️ en el mapa', '¿Qué significa?', 'Lluvia', ['Sol', 'Viento'], 'Habrá precipitaciones.'],
      ['❄️ en el mapa', '¿Qué significa?', 'Nieve', ['Calor', 'Niebla'], 'Precipitación en forma de nieve.'],
      ['Mañana: máxima 32 °C, mínima 22 °C.', '¿Qué ropa llevas?', 'Ropa fresca de verano', ['Abrigo y bufanda', 'Botas de nieve'], 'Hará calor.'],
      ['Aviso rojo por lluvias intensas', '¿Qué haces?', 'Seguir las indicaciones de protección civil', ['Ir a ver el río de cerca', 'Ignorarlo'], 'Los avisos nos protegen.'],
      ['¿Dónde puedes consultar la previsión?', 'Elige la respuesta.', 'En la web de la AEMET o en el telediario', ['En un libro de cuentos', 'En un mapa antiguo'], 'La AEMET es la agencia de meteorología.']
    ]],
    'Catástrofes y clima': ['Catástrofes naturales y cambio climático.', [
      ['La tierra tiembla con fuerza.', '¿Qué catástrofe es?', 'Un terremoto', ['Una sequía', 'Una inundación'], 'Por movimientos de la corteza.'],
      ['Un volcán expulsa lava.', '¿Qué catástrofe es?', 'Una erupción volcánica', ['Un huracán', 'Una sequía'], 'Sale magma del interior.'],
      ['Llueve muchísimo en poco tiempo y se desbordan las ramblas.', '¿Qué catástrofe es?', 'Una inundación', ['Un terremoto', 'Una sequía'], 'Ocurre a veces en la Región de Murcia (DANA).'],
      ['Pasan meses sin llover.', '¿Qué catástrofe es?', 'Una sequía', ['Un huracán', 'Una inundación'], 'Falta agua.'],
      ['El aumento de la temperatura media del planeta', '¿Cómo se llama?', 'Cambio climático', ['Tiempo atmosférico', 'Estación'], 'Lo agrava la contaminación.'],
      ['¿Qué ayuda a frenar el cambio climático?', 'Elige la respuesta.', 'Usar energías renovables', ['Quemar más carbón', 'Talar bosques'], 'Menos emisiones.']
    ]]
  }),
  socialTopic(4, 3, 'Climas y personas y viceversa', 'Clima y tiempo · Climas y paisajes de España · Cómo influye el clima en las personas.', [
    ['Tiempo y clima', 'El tiempo es lo que ocurre un día concreto. El clima es el tiempo habitual de un lugar durante muchos años.'],
    ['Climas de España', 'Mediterráneo (veranos calurosos y secos, como Murcia), oceánico (lluvioso y suave, norte), continental (inviernos fríos y veranos calurosos, interior), de montaña y subtropical (Canarias).'],
    ['Clima y personas', 'El clima influye en las casas, la ropa, los cultivos y las actividades. A su vez, las personas modificamos el paisaje.']
  ], {
    '¿Tiempo o clima?': ['Distingue tiempo y clima.', [
      ['Hoy llueve en Cartagena.', '¿Hablamos de tiempo o de clima?', 'Tiempo', ['Clima', 'Ninguno'], 'Es un día concreto.'],
      ['En Murcia los veranos suelen ser muy calurosos.', '¿Tiempo o clima?', 'Clima', ['Tiempo', 'Ninguno'], 'Es lo habitual durante años.'],
      ['Mañana hará viento.', '¿Tiempo o clima?', 'Tiempo', ['Clima', 'Ninguno'], 'Es una previsión concreta.'],
      ['En Galicia llueve mucho durante todo el año.', '¿Tiempo o clima?', 'Clima', ['Tiempo', 'Ninguno'], 'Es su clima habitual.'],
      ['¿Cuántos años se necesitan para describir un clima?', 'Elige la respuesta.', 'Unos 30 años', ['Un día', 'Una semana'], 'Se estudian muchos años de datos.'],
      ['Gráfico que muestra temperaturas y precipitaciones de un año', '¿Cómo se llama?', 'Climograma', ['Plano', 'Árbol genealógico'], 'Representa el clima de un lugar.']
    ]],
    'Climas de España': ['Reconoce los climas españoles.', [
      ['Veranos calurosos y secos, inviernos suaves. Como en Cartagena.', '¿Qué clima es?', 'Mediterráneo', ['Oceánico', 'De montaña'], 'Típico de la costa mediterránea.'],
      ['Lluvias abundantes todo el año y temperaturas suaves. Norte de España.', '¿Qué clima es?', 'Oceánico', ['Mediterráneo', 'Subtropical'], 'Paisajes muy verdes.'],
      ['Inviernos muy fríos y veranos muy calurosos. Interior de la Península.', '¿Qué clima es?', 'Continental', ['Oceánico', 'Subtropical'], 'Grandes diferencias de temperatura.'],
      ['Temperaturas suaves todo el año. Islas Canarias.', '¿Qué clima es?', 'Subtropical', ['Continental', 'De montaña'], 'Primavera casi todo el año.'],
      ['Frío y nieve en invierno en las cumbres.', '¿Qué clima es?', 'De montaña', ['Mediterráneo', 'Subtropical'], 'La temperatura baja con la altura.'],
      ['Vegetación típica del clima mediterráneo', 'Elige la respuesta.', 'Encinas, pinos y matorrales', ['Selva tropical', 'Hielo y musgo'], 'Adaptada a la sequía de verano.']
    ]],
    'Clima y forma de vida': ['El clima influye en las personas y al revés.', [
      ['Casas con tejados muy inclinados', '¿En qué clima son útiles?', 'Donde nieva o llueve mucho', ['En el desierto', 'En la playa en verano'], 'Para que resbale la nieve y el agua.'],
      ['Casas encaladas de blanco', '¿Para qué sirven?', 'Para reflejar el sol y mantener frescas las casas', ['Para que hagan frío en invierno', 'Solo para adornar'], 'Típicas del clima mediterráneo.'],
      ['Los invernaderos del Campo de Cartagena', '¿Qué hacen las personas?', 'Modificar el paisaje para cultivar', ['Proteger la nieve', 'Pescar'], 'Las personas transforman el paisaje.'],
      ['Los olivos y los almendros', '¿Qué clima prefieren?', 'Mediterráneo', ['Polar', 'Oceánico muy lluvioso'], 'Resisten la sequía.'],
      ['Las estaciones de esquí', '¿Dónde están?', 'En la montaña', ['En la costa', 'En el desierto'], 'Necesitan nieve.'],
      ['Un fenómeno atmosférico es…', 'Elige la respuesta.', 'Lluvia, nieve, viento o granizo', ['Un terremoto', 'Un río'], 'Ocurren en la atmósfera.']
    ]]
  }),
  socialTopic(4, 4, 'Gente por aquí y por allí', 'La población: censo, crecimiento, pirámides y movimientos migratorios · Población de España y de Europa.', [
    ['La población', 'Es el conjunto de personas que viven en un lugar. Se cuenta con el censo y el padrón.'],
    ['Crecimiento natural', 'Nacimientos (natalidad) menos fallecimientos (mortalidad). La población también cambia por las migraciones.'],
    ['Migraciones', 'Emigrar es irse de un lugar; inmigrar es llegar a otro. Las personas migran por trabajo, estudios, guerras o mejores condiciones de vida.'],
    ['Retos', 'En España y Europa la población está envejeciendo y hay zonas rurales que se despueblan.']
  ], {
    'Contamos personas': ['Conceptos de población.', [
      ['Recuento oficial de toda la población de un país', '¿Cómo se llama?', 'Censo', ['Mapa', 'Climograma'], 'Se hace cada cierto tiempo.'],
      ['Registro de los vecinos de un municipio', '¿Cómo se llama?', 'Padrón', ['Censo mundial', 'Pasaporte'], 'Lo lleva el ayuntamiento.'],
      ['Número de nacimientos en un año', '¿Cómo se llama?', 'Natalidad', ['Mortalidad', 'Emigración'], 'Hace crecer la población.'],
      ['Número de fallecimientos en un año', '¿Cómo se llama?', 'Mortalidad', ['Natalidad', 'Inmigración'], 'Hace disminuir la población.'],
      ['Nacen 120 personas y fallecen 100.', '¿Cómo es el crecimiento natural?', 'Positivo: +20', ['Negativo: −20', 'Cero'], 'Natalidad − mortalidad.'],
      ['Gráfico de barras con la población por edad y sexo', '¿Cómo se llama?', 'Pirámide de población', ['Climograma', 'Mapa político'], 'Muestra si una población es joven o envejecida.']
    ]],
    'Migraciones': ['Emigración e inmigración.', [
      ['Una familia se va de su país a vivir a otro.', 'Para su país de origen, ¿qué son?', 'Emigrantes', ['Inmigrantes', 'Turistas'], 'Emigrar: salir.'],
      ['Una familia llega a España desde otro país.', 'Para España, ¿qué son?', 'Inmigrantes', ['Emigrantes', 'Turistas'], 'Inmigrar: llegar.'],
      ['¿Por qué migran muchas personas?', 'Elige la respuesta.', 'Para buscar trabajo y una vida mejor', ['Por aburrimiento', 'Para cambiar de nombre'], 'También por guerras o estudios.'],
      ['Personas que se van del campo a la ciudad', '¿Qué migración es?', 'Interior', ['Exterior', 'Turística'], 'Dentro del mismo país.'],
      ['Pueblos que se quedan con pocos habitantes', '¿Cómo se llama?', 'Despoblación', ['Superpoblación', 'Natalidad'], 'Es un reto de la España rural.'],
      ['¿Cómo debemos tratar a las personas que llegan de otros países?', 'Elige la respuesta.', 'Con respeto y acogida', ['Con desprecio', 'Ignorándolas'], 'La diversidad nos enriquece.']
    ]],
    'Población de España y Europa': ['Retos de la población.', [
      ['Cada vez hay más personas mayores y menos niños.', '¿Cómo se llama?', 'Envejecimiento de la población', ['Explosión demográfica', 'Natalidad alta'], 'Es un reto en España y Europa.'],
      ['¿Dónde vive más gente en España?', 'Elige la respuesta.', 'En las ciudades y la costa', ['En las montañas altas', 'En las islas deshabitadas'], 'El interior está menos poblado.'],
      ['Número de habitantes por kilómetro cuadrado', '¿Cómo se llama?', 'Densidad de población', ['Natalidad', 'Censo'], 'Indica si un lugar está muy poblado.'],
      ['La ciudad más poblada de España', '¿Cuál es?', 'Madrid', ['Cartagena', 'Toledo'], 'Es la capital.'],
      ['¿Qué ayuda a que no se despueblen los pueblos?', 'Elige la respuesta.', 'Que haya trabajo, internet y servicios', ['Cerrar el colegio', 'Quitar el médico'], 'Los servicios fijan la población.'],
      ['La esperanza de vida en España…', 'Elige la respuesta.', 'Es de las más altas del mundo', ['Es muy baja', 'No se mide'], 'Supera los 80 años.']
    ]]
  }),
  socialTopic(4, 5, 'Hace falta una tribu', 'La Prehistoria · Paleolítico, Neolítico y Edad de los Metales · Ejes cronológicos y fuentes.', [
    ['Paleolítico', 'Las personas eran nómadas: cazaban, pescaban y recolectaban. Vivían en cuevas, usaban herramientas de piedra tallada, descubrieron el fuego y pintaron en las cuevas.'],
    ['Neolítico', 'Aparecen la agricultura y la ganadería. Las personas se hacen sedentarias y viven en poblados. Piedra pulida, cerámica y tejidos.'],
    ['Edad de los Metales', 'Se trabajan el cobre, el bronce y el hierro. Crecen los poblados, aparece el comercio y se construyen monumentos megalíticos (dólmenes, menhires).'],
    ['Ejes cronológicos', 'Representan hechos ordenados en el tiempo sobre una línea.']
  ], {
    'Etapas de la Prehistoria': ['Sitúa cada hecho en su etapa.', [
      ['Vivían en cuevas y eran nómadas.', '¿Qué etapa es?', 'Paleolítico', ['Neolítico', 'Edad de los Metales'], 'Se desplazaban buscando alimento.'],
      ['Empezaron a cultivar trigo y a criar ovejas.', '¿Qué etapa es?', 'Neolítico', ['Paleolítico', 'Edad de los Metales'], 'Revolución neolítica.'],
      ['Fabricaron espadas de bronce.', '¿Qué etapa es?', 'Edad de los Metales', ['Paleolítico', 'Neolítico'], 'Mezcla de cobre y estaño.'],
      ['Pintaron bisontes en la cueva de Altamira.', '¿Qué etapa es?', 'Paleolítico', ['Edad de los Metales', 'Neolítico'], 'Arte rupestre.'],
      ['Construyeron los primeros poblados estables.', '¿Qué etapa es?', 'Neolítico', ['Paleolítico', 'Edad Media'], 'Se hicieron sedentarios.'],
      ['¿Cuál es el orden correcto?', 'Elige la respuesta.', 'Paleolítico, Neolítico, Edad de los Metales', ['Neolítico, Paleolítico, Edad de los Metales', 'Edad de los Metales, Neolítico, Paleolítico'], 'De más antiguo a más reciente.']
    ]],
    'Inventos que cambiaron todo': ['Valora los avances de la Prehistoria.', [
      ['Les daba calor, luz y les permitía cocinar.', '¿Qué descubrieron?', 'El fuego', ['La rueda', 'El hierro'], 'Fue en el Paleolítico.'],
      ['Recipientes de barro cocido', '¿Cómo se llaman?', 'Cerámica', ['Bronce', 'Piedra tallada'], 'Neolítico.'],
      ['Gran piedra vertical clavada en el suelo', '¿Qué es?', 'Un menhir', ['Un dolmen', 'Una cueva'], 'Monumento megalítico.'],
      ['Grandes piedras que forman una cámara funeraria', '¿Qué es?', 'Un dolmen', ['Un menhir', 'Una cabaña'], 'Edad de los Metales.'],
      ['Las personas pasan de nómadas a sedentarias gracias a…', 'Elige la respuesta.', 'La agricultura', ['El fuego', 'La pintura'], 'Ya no necesitaban desplazarse.'],
      ['La rueda y el arado', '¿Para qué sirvieron?', 'Para transportar y trabajar la tierra mejor', ['Para pintar cuevas', 'Para cazar mamuts'], 'Grandes avances técnicos.']
    ]],
    'Detectives del pasado': ['Fuentes y ejes cronológicos.', [
      ['Un hacha de piedra encontrada en una excavación', '¿Qué tipo de fuente es?', 'Material', ['Escrita', 'Oral'], 'En la Prehistoria no había escritura.'],
      ['¿Por qué no hay fuentes escritas de la Prehistoria?', 'Elige la respuesta.', 'Porque aún no existía la escritura', ['Porque se perdieron todas', 'Porque eran secretas'], 'La escritura marca el fin de la Prehistoria.'],
      ['Persona que estudia el pasado excavando restos', '¿Cómo se llama?', 'Arqueóloga', ['Astronauta', 'Meteoróloga'], 'Estudia los restos materiales.'],
      ['Línea donde se ordenan hechos en el tiempo', '¿Cómo se llama?', 'Eje cronológico', ['Mapa', 'Pirámide de población'], 'También llamado línea del tiempo.'],
      ['Un hecho del año 3000 a. C. y otro del 1000 a. C.', '¿Cuál es más antiguo?', 'El del 3000 a. C.', ['El del 1000 a. C.', 'Son iguales'], 'Antes de Cristo, cuanto mayor el número, más antiguo.'],
      ['¿Qué significa «a. C.»?', 'Elige la respuesta.', 'Antes de Cristo', ['Año de construcción', 'Después de Cristo'], 'Años anteriores al nacimiento de Cristo.']
    ]]
  }),
  socialTopic(4, 6, 'Ese día se hizo historia', 'La Edad Antigua · Primeras civilizaciones y la escritura · Roma e Hispania romana.', [
    ['Primeras civilizaciones', 'Mesopotamia y Egipto, junto a grandes ríos. Allí se inventó la escritura hacia el año 3000 a. C.'],
    ['Pueblos de la península', 'Íberos, celtas, fenicios, griegos y cartagineses. Los cartagineses fundaron Qart Hadasht, la actual Cartagena.'],
    ['Hispania romana', 'Los romanos conquistaron la península (Hispania). Trajeron el latín, el derecho, calzadas, acueductos, teatros y ciudades como Carthago Nova.']
  ], {
    'Primeras civilizaciones': ['Mesopotamia, Egipto y la escritura.', [
      ['Gran invento que marca el inicio de la Historia', '¿Cuál es?', 'La escritura', ['El fuego', 'La cerámica'], 'Hacia el 3000 a. C.'],
      ['Civilización junto al río Nilo con pirámides y faraones', '¿Cuál es?', 'Egipto', ['Roma', 'Mesopotamia'], 'Los faraones gobernaban Egipto.'],
      ['Civilización entre los ríos Tigris y Éufrates', '¿Cuál es?', 'Mesopotamia', ['Egipto', 'Grecia'], 'Significa «entre ríos».'],
      ['Escritura con dibujos de los egipcios', '¿Cómo se llama?', 'Jeroglíficos', ['Alfabeto latino', 'Braille'], 'Se tallaban en piedra y papiro.'],
      ['¿Por qué surgieron junto a grandes ríos?', 'Elige la respuesta.', 'Por el agua para cultivar', ['Para navegar en invierno', 'Por casualidad'], 'Tierras fértiles.'],
      ['Material egipcio para escribir hecho con una planta', '¿Cuál es?', 'El papiro', ['El plástico', 'El papel de periódico'], 'Precedente del papel.']
    ]],
    'Pueblos de la península': ['Pueblos prerromanos y colonizadores.', [
      ['Fundaron Qart Hadasht, la actual Cartagena.', '¿Quiénes fueron?', 'Los cartagineses', ['Los romanos', 'Los celtas'], 'Hacia el año 227 a. C.'],
      ['Vivían en el este y sur de la península y escribían en su propia lengua.', '¿Quiénes eran?', 'Los íberos', ['Los vikingos', 'Los egipcios'], 'Como la Dama de Elche.'],
      ['Llegaron del centro de Europa al norte y oeste peninsular.', '¿Quiénes eran?', 'Los celtas', ['Los íberos', 'Los fenicios'], 'Vivían en castros.'],
      ['Pueblo de comerciantes del Mediterráneo oriental que fundó Gadir (Cádiz).', '¿Quiénes eran?', 'Los fenicios', ['Los celtas', 'Los romanos'], 'Difundieron el alfabeto.'],
      ['Las fiestas de Carthagineses y Romanos recuerdan…', 'Elige la respuesta.', 'Las guerras púnicas entre Cartago y Roma', ['La llegada de Colón', 'La Edad Media'], 'Se celebran en Cartagena en septiembre.'],
      ['¿Qué nombre dieron los romanos a Cartagena?', 'Elige la respuesta.', 'Carthago Nova', ['Hispalis', 'Emerita Augusta'], 'Cartago Nueva.']
    ]],
    'La vida en Roma': ['La civilización romana e Hispania.', [
      ['Lengua de los romanos, origen del castellano', '¿Cuál es?', 'El latín', ['El griego', 'El íbero'], 'El castellano viene del latín.'],
      ['Construcción para llevar agua a las ciudades', '¿Qué es?', 'Un acueducto', ['Un anfiteatro', 'Una calzada'], 'Como el de Segovia.'],
      ['Caminos de piedra que unían las ciudades', '¿Cómo se llaman?', 'Calzadas', ['Murallas', 'Termas'], 'Facilitaban el comercio y el ejército.'],
      ['Edificio para representar obras, como el de Cartagena', '¿Cuál es?', 'El teatro', ['El circo', 'El foro'], 'El Teatro Romano de Cartagena es del siglo I a. C.'],
      ['Baños públicos romanos', '¿Cómo se llaman?', 'Termas', ['Foros', 'Acueductos'], 'Eran lugares de encuentro.'],
      ['Plaza principal de una ciudad romana', '¿Cómo se llama?', 'Foro', ['Circo', 'Calzada'], 'Centro de la vida pública.']
    ]]
  })
]

courses[5] = [
  socialTopic(5, 1, 'Como aquí, pero allí', 'El relieve, los ríos, los climas y los paisajes de España y de Europa.', [
    ['Relieve de España', 'La Meseta Central ocupa el centro. Sistemas montañosos: Pirineos, Cordillera Cantábrica, Sistema Central, Sistemas Béticos (en Murcia), Sistema Ibérico. El pico más alto es el Teide.'],
    ['Ríos de España', 'Vertiente atlántica (Duero, Tajo, Guadiana, Guadalquivir), mediterránea (Ebro, Segura, Júcar) y cantábrica (ríos cortos y caudalosos).'],
    ['Europa', 'Montañas: Alpes, Pirineos, Urales. Ríos: Volga, Danubio, Rin. Climas: mediterráneo, oceánico, continental y polar.']
  ], {
    'Relieve de España': ['Localiza montañas y llanuras.', [
      ['La gran llanura elevada del centro de la península', '¿Cómo se llama?', 'La Meseta Central', ['Los Pirineos', 'La Depresión del Ebro'], 'Ocupa casi la mitad de la península.'],
      ['Montañas que separan España de Francia', '¿Cuáles son?', 'Los Pirineos', ['Los Alpes', 'Sierra Nevada'], 'Al norte de la península.'],
      ['El pico más alto de España, en Tenerife', '¿Cuál es?', 'El Teide', ['El Mulhacén', 'El Aneto'], 'Es un volcán de 3715 m.'],
      ['El pico más alto de la península, en Sierra Nevada', '¿Cuál es?', 'El Mulhacén', ['El Teide', 'El Veleta de Murcia'], 'Sistemas Béticos.'],
      ['Las sierras de la Región de Murcia pertenecen a…', 'Elige la respuesta.', 'Los Sistemas Béticos', ['Los Pirineos', 'La Cordillera Cantábrica'], 'Al sureste de la península.'],
      ['El cabo de Palos está en…', 'Elige la respuesta.', 'La costa de Murcia', ['La costa gallega', 'Los Pirineos'], 'Muy cerca de Cartagena.']
    ]],
    'Ríos de España': ['Vertientes y ríos.', [
      ['El río que atraviesa Murcia', '¿Cuál es?', 'El Segura', ['El Ebro', 'El Duero'], 'Desemboca en Guardamar (Alicante).'],
      ['El río más caudaloso de España', '¿Cuál es?', 'El Ebro', ['El Segura', 'El Tajo'], 'Desemboca en el Mediterráneo.'],
      ['El río más largo de la península', '¿Cuál es?', 'El Tajo', ['El Segura', 'El Júcar'], 'Desemboca en Lisboa.'],
      ['El Guadalquivir desemboca en…', 'Elige la vertiente.', 'Atlántica', ['Mediterránea', 'Cantábrica'], 'Pasa por Córdoba y Sevilla.'],
      ['Los ríos cantábricos son…', 'Elige la respuesta.', 'Cortos y caudalosos', ['Largos y secos', 'Subterráneos'], 'Las montañas están muy cerca del mar.'],
      ['Los ríos mediterráneos suelen…', 'Elige la respuesta.', 'Llevar poca agua en verano', ['Tener hielo todo el año', 'Ser los más largos'], 'Por el clima seco.']
    ]],
    'Paisajes de Europa': ['El medio físico europeo.', [
      ['La cordillera más alta de Europa occidental, con el Mont Blanc', '¿Cuál es?', 'Los Alpes', ['Los Urales', 'Los Pirineos'], 'Entre Francia, Italia y Suiza.'],
      ['Montañas que separan Europa de Asia', '¿Cuáles son?', 'Los Urales', ['Los Alpes', 'Los Cárpatos'], 'En Rusia.'],
      ['El río más largo de Europa', '¿Cuál es?', 'El Volga', ['El Danubio', 'El Sena'], 'Está en Rusia.'],
      ['Río que atraviesa muchos países y pasa por Viena y Budapest', '¿Cuál es?', 'El Danubio', ['El Volga', 'El Támesis'], 'Desemboca en el mar Negro.'],
      ['Clima del norte de Europa, muy frío todo el año', '¿Cuál es?', 'Polar', ['Mediterráneo', 'Subtropical'], 'Cerca del Polo Norte.'],
      ['Mar que baña el sur de Europa y la costa de Cartagena', '¿Cuál es?', 'El Mediterráneo', ['El Báltico', 'El Mar del Norte'], 'Separa Europa de África.']
    ]]
  }),
  socialTopic(5, 2, 'Un voto de confianza', 'La democracia y la Constitución · Organización del Estado · Comunidades autónomas · La Unión Europea.', [
    ['La Constitución', 'La Constitución española de 1978 es la ley más importante. Reconoce derechos y deberes y establece que España es una monarquía parlamentaria.'],
    ['Los poderes', 'Legislativo (las Cortes Generales: Congreso y Senado, hacen las leyes), ejecutivo (el Gobierno, las aplica) y judicial (jueces y tribunales, juzgan).'],
    ['Territorio', 'España se organiza en municipios (ayuntamientos), provincias y 17 comunidades autónomas y 2 ciudades autónomas. La Región de Murcia tiene una Asamblea Regional en Cartagena.'],
    ['La Unión Europea', '27 países que cooperan. Muchos usan el euro. Instituciones: Parlamento Europeo, Comisión y Consejo.']
  ], {
    'Democracia y Constitución': ['Derechos, deberes y democracia.', [
      ['¿En qué año se aprobó la Constitución española?', 'Elige la respuesta.', '1978', ['1492', '2000'], 'Se celebra el 6 de diciembre.'],
      ['¿Quién elige a los representantes en democracia?', 'Elige la respuesta.', 'La ciudadanía votando', ['Un solo rey', 'Nadie'], 'Votan las personas mayores de edad.'],
      ['¿Qué forma de gobierno tiene España?', 'Elige la respuesta.', 'Monarquía parlamentaria', ['República presidencialista', 'Dictadura'], 'El rey es el jefe del Estado.'],
      ['¿A partir de qué edad se puede votar en España?', 'Elige la respuesta.', '18 años', ['12 años', '30 años'], 'Mayoría de edad.'],
      ['Ir al colegio es para los niños…', 'Elige la respuesta.', 'Un derecho y un deber', ['Solo un castigo', 'Algo opcional'], 'La educación es obligatoria y un derecho.'],
      ['Respetar las opiniones de los demás', '¿Qué valor democrático es?', 'Tolerancia', ['Egoísmo', 'Imposición'], 'Base de la convivencia.']
    ]],
    'Los poderes del Estado': ['Legislativo, ejecutivo y judicial.', [
      ['Elaboran y aprueban las leyes', '¿Qué poder es?', 'Legislativo', ['Ejecutivo', 'Judicial'], 'Las Cortes Generales.'],
      ['Gobierna y hace cumplir las leyes', '¿Qué poder es?', 'Ejecutivo', ['Legislativo', 'Judicial'], 'El Gobierno, con su presidente.'],
      ['Juzgan si se cumplen las leyes', '¿Qué poder es?', 'Judicial', ['Ejecutivo', 'Legislativo'], 'Jueces y tribunales.'],
      ['Las dos cámaras de las Cortes Generales', '¿Cuáles son?', 'Congreso y Senado', ['Ayuntamiento y Diputación', 'Parlamento Europeo y Comisión'], 'Están en Madrid.'],
      ['¿Por qué se separan los poderes?', 'Elige la respuesta.', 'Para que nadie tenga todo el poder', ['Para trabajar menos', 'No se separan'], 'Es una garantía democrática.'],
      ['El jefe del Estado en España', '¿Quién es?', 'El rey', ['El alcalde', 'El presidente de la comunidad'], 'Representa al Estado.']
    ]],
    'De mi ayuntamiento a Europa': ['Organización territorial y la UE.', [
      ['Gobierna un municipio', '¿Qué institución es?', 'El ayuntamiento', ['El Senado', 'La Comisión Europea'], 'Lo preside el alcalde o la alcaldesa.'],
      ['¿Cuántas comunidades autónomas tiene España?', 'Elige la respuesta.', '17', ['10', '50'], 'Además de Ceuta y Melilla.'],
      ['¿Dónde tiene su sede la Asamblea Regional de Murcia?', 'Elige la respuesta.', 'En Cartagena', ['En Lorca', 'En Madrid'], 'Es el parlamento de la Región.'],
      ['Moneda de muchos países de la Unión Europea', '¿Cuál es?', 'El euro', ['La peseta', 'El dólar'], 'España la usa desde 2002.'],
      ['¿Cuántos países forman la Unión Europea?', 'Elige la respuesta.', '27', ['12', '50'], 'Tras la salida del Reino Unido.'],
      ['La Región de Murcia tiene…', 'Elige la respuesta.', 'Una sola provincia', ['Tres provincias', 'Ninguna provincia'], 'Es una comunidad uniprovincial.']
    ]]
  }),
  socialTopic(5, 3, 'Nuestro sitio en el mundo', 'La población de España y Europa · El campo y la ciudad · Relaciones con el entorno.', [
    ['Población de España', 'Más de 48 millones de habitantes. Se concentra en las ciudades y en la costa; el interior está menos poblado.'],
    ['Campo y ciudad', 'En el medio rural hay poca población y predomina el sector primario. En el medio urbano hay mucha población, servicios e industria.'],
    ['Problemas urbanos', 'Tráfico, contaminación, ruido y precio de la vivienda. En el campo: despoblación y falta de servicios.']
  ], {
    '¿Campo o ciudad?': ['Distingue el medio rural y el urbano.', [
      ['Pocas personas, casas bajas y campos de cultivo', '¿Qué medio es?', 'Rural', ['Urbano', 'Industrial'], 'Es el campo.'],
      ['Edificios altos, mucho tráfico y comercios', '¿Qué medio es?', 'Urbano', ['Rural', 'Natural'], 'Es la ciudad.'],
      ['En él predomina el sector primario.', '¿Qué medio es?', 'Rural', ['Urbano', 'Ninguno'], 'Agricultura y ganadería.'],
      ['Hay hospitales, universidades y centros comerciales.', '¿Qué medio es?', 'Urbano', ['Rural', 'Natural'], 'Concentra servicios.'],
      ['Un problema típico de las ciudades', '¿Cuál es?', 'La contaminación y el ruido', ['La despoblación', 'La falta de tráfico'], 'Por el tráfico y la industria.'],
      ['Un problema de muchos pueblos', '¿Cuál es?', 'La despoblación', ['Los atascos', 'El exceso de rascacielos'], 'Los jóvenes se van a la ciudad.']
    ]],
    'Población de España': ['Datos y distribución de la población.', [
      ['¿Cuántos habitantes tiene aproximadamente España?', 'Elige la respuesta.', 'Más de 48 millones', ['5 millones', '500 millones'], 'Según el INE.'],
      ['¿Dónde se concentra la población española?', 'Elige la respuesta.', 'En las ciudades y la costa', ['En las montañas', 'En el interior despoblado'], 'Por el trabajo y los servicios.'],
      ['Organismo que elabora las estadísticas de población', '¿Cuál es?', 'El INE', ['La AEMET', 'La ONU'], 'Instituto Nacional de Estadística.'],
      ['Cartagena es una ciudad de unos…', 'Elige la respuesta.', '220 000 habitantes', ['2000 habitantes', '5 millones de habitantes'], 'Segundo municipio de la Región.'],
      ['La comunidad más poblada de España', '¿Cuál es?', 'Andalucía', ['La Rioja', 'Cantabria'], 'Supera los 8 millones.'],
      ['Personas de distintos países conviviendo en una ciudad', '¿Qué muestra?', 'Diversidad cultural', ['Despoblación', 'Envejecimiento'], 'Nos enriquece.']
    ]],
    'Conectados con el entorno': ['Relaciones entre las personas y el territorio.', [
      ['Un mapa conceptual sirve para…', 'Elige la respuesta.', 'Organizar ideas y relacionarlas', ['Medir distancias', 'Pintar paisajes'], 'Una herramienta de estudio.'],
      ['Las personas transforman el paisaje con…', 'Elige la respuesta.', 'Carreteras, cultivos y edificios', ['Nubes', 'Terremotos'], 'Paisaje humanizado.'],
      ['El área metropolitana es…', 'Elige la respuesta.', 'Una ciudad grande con los pueblos que la rodean', ['Un pueblo aislado', 'Un parque natural'], 'Muy conectados entre sí.'],
      ['¿Qué mejora la vida en la ciudad?', 'Elige la respuesta.', 'Más zonas verdes y carriles bici', ['Más atascos', 'Menos transporte público'], 'Ciudades sostenibles.'],
      ['¿Qué ayuda a la vida en el campo?', 'Elige la respuesta.', 'Buena conexión a internet y transporte', ['Cerrar el consultorio', 'Quitar la escuela'], 'Servicios para fijar población.'],
      ['Personas que viven en un pueblo y trabajan en la ciudad', '¿Qué hacen cada día?', 'Desplazamientos pendulares', ['Emigrar al extranjero', 'Turismo'], 'Van y vuelven cada día.']
    ]]
  }),
  socialTopic(5, 4, '¿A qué te dedicas?', 'La economía: agentes económicos, sectores, la economía española y el consumo responsable.', [
    ['Agentes económicos', 'Familias (consumen y trabajan), empresas (producen bienes y servicios) y administraciones públicas (recaudan impuestos y ofrecen servicios públicos).'],
    ['Sectores en España', 'El sector terciario (comercio, turismo) es el que más empleo da. La Región de Murcia destaca en agricultura y en industria (refinería, astilleros de Cartagena).'],
    ['Consumo responsable', 'Comprar lo necesario, comparar precios, elegir productos sostenibles y de comercio justo.']
  ], {
    'Agentes económicos': ['Familias, empresas y administraciones.', [
      ['Compran alimentos y trabajan para ganar un sueldo.', '¿Qué agente económico son?', 'Las familias', ['Las empresas', 'Las administraciones'], 'Consumen y aportan trabajo.'],
      ['Fabrica coches y los vende.', '¿Qué agente económico es?', 'Una empresa', ['Una familia', 'El ayuntamiento'], 'Produce bienes.'],
      ['Recauda impuestos y paga hospitales y colegios públicos.', '¿Qué agente económico es?', 'La administración pública', ['Una empresa', 'Una familia'], 'Ofrece servicios públicos.'],
      ['El dinero que pagamos para sostener los servicios públicos', '¿Cómo se llama?', 'Impuestos', ['Ahorros', 'Regalos'], 'Como el IVA.'],
      ['Objetos que se pueden tocar, como una mesa', '¿Qué son?', 'Bienes', ['Servicios', 'Impuestos'], 'Los servicios no se tocan, como una clase.'],
      ['Una clase de natación', '¿Qué es?', 'Un servicio', ['Un bien', 'Un impuesto'], 'Es una actividad.']
    ]],
    'Economía de España y Murcia': ['Sectores y actividades.', [
      ['El sector que más empleo da en España', '¿Cuál es?', 'Terciario', ['Primario', 'Secundario'], 'Comercio, turismo, sanidad…'],
      ['La huerta y los invernaderos de Murcia son famosos por…', 'Elige la respuesta.', 'Frutas y hortalizas', ['Minas de oro', 'Coches'], 'Murcia es la «huerta de Europa».'],
      ['Los astilleros de Cartagena construyen…', 'Elige la respuesta.', 'Barcos y submarinos', ['Aviones', 'Tractores'], 'Industria naval: sector secundario.'],
      ['El turismo de sol y playa en La Manga', '¿A qué sector pertenece?', 'Terciario', ['Primario', 'Secundario'], 'Es un servicio.'],
      ['La refinería del Valle de Escombreras transforma petróleo.', '¿A qué sector pertenece?', 'Secundario', ['Primario', 'Terciario'], 'Industria.'],
      ['Las minas de La Unión fueron importantes por…', 'Elige la respuesta.', 'El plomo y la plata', ['El petróleo', 'El carbón'], 'Minería: sector primario.']
    ]],
    'Consumo responsable': ['Compra de forma inteligente.', [
      ['Antes de comprar algo…', '¿Qué debes pensar?', 'Si de verdad lo necesito', ['Si es lo más caro', 'Nada'], 'Evitamos el consumismo.'],
      ['Comercio que paga un precio justo a los productores', '¿Cómo se llama?', 'Comercio justo', ['Contrabando', 'Monopolio'], 'Mejora la vida de los productores.'],
      ['Comparar precios en varias tiendas', '¿Por qué es útil?', 'Para ahorrar', ['Para gastar más', 'No sirve'], 'Consumo inteligente.'],
      ['Un anuncio dice: «¡Compra ya, solo hoy!»', '¿Qué hace la publicidad?', 'Intentar convencerte para comprar', ['Darte dinero', 'Regalarte cosas'], 'Hay que leerla con espíritu crítico.'],
      ['Reparar un objeto en vez de tirarlo', '¿Qué es?', 'Consumo responsable', ['Consumismo', 'Desperdicio'], 'Alarga la vida de las cosas.'],
      ['Ahorrar una parte del dinero', '¿Para qué sirve?', 'Para imprevistos y proyectos futuros', ['Para nada', 'Para perderlo'], 'Educación financiera.']
    ]]
  }),
  socialTopic(5, 5, 'El planeta en mi consulta', 'Los problemas ambientales: explotación de recursos, contaminación y soluciones sostenibles.', [
    ['Recursos naturales', 'Renovables (agua, sol, viento, bosques si se cuidan) y no renovables (petróleo, carbón, minerales).'],
    ['Problemas ambientales', 'Contaminación del aire, del agua y del suelo, sobreexplotación de acuíferos, deforestación, pérdida de biodiversidad y cambio climático.'],
    ['Soluciones', 'Desarrollo sostenible: satisfacer nuestras necesidades sin comprometer las de las generaciones futuras. Energías limpias, reciclaje, transporte público y espacios protegidos.']
  ], {
    'Diagnóstico ambiental': ['Identifica los problemas ambientales.', [
      ['El Mar Menor sufrió por la llegada de nitratos de la agricultura.', '¿Qué problema es?', 'Contaminación del agua', ['Contaminación acústica', 'Erosión eólica'], 'Provocó la pérdida de peces y algas.'],
      ['Sacar más agua de los acuíferos de la que se recupera', '¿Cómo se llama?', 'Sobreexplotación', ['Reciclaje', 'Reforestación'], 'Agota el agua subterránea.'],
      ['Humo de coches y fábricas en la ciudad', '¿Qué problema es?', 'Contaminación atmosférica', ['Despoblación', 'Sequía'], 'Afecta a la salud.'],
      ['Ruido constante del tráfico', '¿Qué problema es?', 'Contaminación acústica', ['Contaminación del agua', 'Deforestación'], 'También daña la salud.'],
      ['Desaparecen especies de un territorio.', '¿Qué problema es?', 'Pérdida de biodiversidad', ['Aumento de natalidad', 'Reciclaje'], 'Por destrucción de hábitats.'],
      ['El petróleo es un recurso…', 'Elige la respuesta.', 'No renovable', ['Renovable', 'Infinito'], 'Se agota.']
    ]],
    'Receta para el planeta': ['Propón soluciones.', [
      ['Desarrollo sostenible significa…', 'Elige la respuesta.', 'Cubrir nuestras necesidades sin perjudicar a las generaciones futuras', ['Gastar todo hoy', 'No usar ningún recurso'], 'Pensar en el futuro.'],
      ['Contra la contaminación del aire', '¿Qué propones?', 'Transporte público y bicicleta', ['Más coches', 'Quemar basura'], 'Menos emisiones.'],
      ['Contra la falta de agua', '¿Qué propones?', 'Riego por goteo y ahorro', ['Regar a manta en verano', 'Llenar piscinas cada día'], 'Uso eficiente del agua.'],
      ['Para proteger la biodiversidad', '¿Qué propones?', 'Crear espacios naturales protegidos', ['Construir en todas las playas', 'Cazar sin control'], 'Como el Parque Regional de Calblanque.'],
      ['Para reducir residuos', '¿Qué propones?', 'Reducir, reutilizar y reciclar', ['Usar más plástico', 'Tirarlo todo'], 'Las 3 erres.'],
      ['Las placas solares en los tejados…', '¿Qué aportan?', 'Energía limpia', ['Más contaminación', 'Más ruido'], 'Energía renovable.']
    ]],
    'Recursos naturales': ['Renovables y no renovables.', [
      ['El viento', '¿Qué tipo de recurso es?', 'Renovable', ['No renovable', 'Artificial'], 'No se agota.'],
      ['El carbón', '¿Qué tipo de recurso es?', 'No renovable', ['Renovable', 'Inagotable'], 'Combustible fósil.'],
      ['La madera de los bosques', '¿Cuándo es renovable?', 'Si se repuebla y se gestiona bien', ['Nunca', 'Siempre, aunque se tale todo'], 'Hay que replantar.'],
      ['Los minerales de una mina', '¿Qué tipo de recurso son?', 'No renovables', ['Renovables', 'Inagotables'], 'Tardan millones de años en formarse.'],
      ['El agua dulce', '¿Por qué hay que cuidarla?', 'Porque es escasa', ['Porque es infinita', 'No hay que cuidarla'], 'Solo un pequeño porcentaje es dulce y accesible.'],
      ['El sol', '¿Qué tipo de recurso es?', 'Renovable', ['No renovable', 'Fósil'], 'Energía inagotable.']
    ]]
  }),
  socialTopic(5, 6, 'Caminando entre castillos', 'La Edad Media en la península · Visigodos, al-Ándalus y reinos cristianos · Arte y cultura medievales.', [
    ['Los visigodos', 'Tras la caída de Roma (476), los visigodos crearon un reino con capital en Toledo.'],
    ['Al-Ándalus', 'En el 711 llegaron los musulmanes. Al-Ándalus destacó en ciencia, agricultura (acequias, norias) y arte (mezquita de Córdoba, Alhambra de Granada). Murcia fue una importante ciudad andalusí.'],
    ['Reinos cristianos', 'Desde el norte avanzaron hacia el sur (Reconquista). Arte románico (iglesias robustas) y gótico (catedrales altas con vidrieras). En 1492 terminó con la toma de Granada.'],
    ['La sociedad', 'Estamental: nobleza, clero y campesinado. Vida en castillos, monasterios, aldeas y ciudades amuralladas.']
  ], {
    'Pueblos de la Edad Media': ['Visigodos, al-Ándalus y reinos cristianos.', [
      ['Capital del reino visigodo', '¿Cuál era?', 'Toledo', ['Córdoba', 'Cartagena'], 'Tras la caída del Imperio romano.'],
      ['Año de la llegada de los musulmanes a la península', '¿Cuál es?', '711', ['1492', '476'], 'Comienza al-Ándalus.'],
      ['Territorio musulmán de la península', '¿Cómo se llamaba?', 'Al-Ándalus', ['Hispania', 'Castilla'], 'Duró casi ocho siglos.'],
      ['Año en que los Reyes Católicos tomaron Granada', '¿Cuál es?', '1492', ['711', '1978'], 'Fin de la Edad Media en España.'],
      ['Las norias y acequias de la huerta de Murcia', '¿De qué época proceden?', 'Andalusí', ['Romana', 'Contemporánea'], 'Mejoraron el regadío.'],
      ['Los grupos de la sociedad medieval: nobleza, clero y campesinado', '¿Cómo se llamaba esta sociedad?', 'Estamental', ['Democrática', 'Industrial'], 'Cada grupo tenía derechos distintos.']
    ]],
    'Arte medieval': ['Reconoce los estilos artísticos.', [
      ['Iglesias de muros gruesos, arcos de medio punto y pocas ventanas', '¿Qué estilo es?', 'Románico', ['Gótico', 'Andalusí'], 'Sólido y oscuro.'],
      ['Catedrales altas, arcos apuntados y grandes vidrieras', '¿Qué estilo es?', 'Gótico', ['Románico', 'Romano'], 'Buscaban la luz.'],
      ['Arcos de herradura y decoración con yeserías', '¿Qué estilo es?', 'Andalusí', ['Gótico', 'Románico'], 'Como la mezquita de Córdoba.'],
      ['La Alhambra de Granada', '¿Qué estilo es?', 'Andalusí', ['Románico', 'Barroco'], 'Palacio nazarí.'],
      ['La catedral de León con sus vidrieras', '¿Qué estilo es?', 'Gótico', ['Andalusí', 'Románico'], 'Famosa por su luz.'],
      ['Monasterios donde los monjes copiaban libros a mano', '¿Cómo se llamaban esos copistas?', 'Monjes copistas', ['Juglares', 'Caballeros'], 'Conservaron la cultura.']
    ]],
    'Vida en el castillo': ['La vida cotidiana medieval.', [
      ['Construcción defensiva de los nobles', '¿Qué era?', 'El castillo', ['El foro', 'El acueducto'], 'Con murallas y torres.'],
      ['Torre principal del castillo', '¿Cómo se llama?', 'Torre del homenaje', ['Minarete', 'Faro'], 'Era la más fuerte.'],
      ['Foso, muralla y almenas servían para…', 'Elige la respuesta.', 'Defenderse de los ataques', ['Decorar', 'Cultivar'], 'Elementos defensivos.'],
      ['Artistas que recitaban poemas y cantaban por los pueblos', '¿Quiénes eran?', 'Juglares', ['Monjes', 'Siervos'], 'Difundían historias como el Cantar de mio Cid.'],
      ['Mercados que se celebraban en las ciudades', '¿Cómo se llamaban?', 'Ferias', ['Termas', 'Foros'], 'Lugares de comercio.'],
      ['El Castillo de la Concepción de Cartagena', '¿Qué es?', 'Un castillo de origen medieval', ['Un teatro romano', 'Un rascacielos'], 'Domina la ciudad desde un cerro.']
    ]]
  })
]

courses[6] = [
  socialTopic(6, 1, 'De viaje por el Sol', 'El sistema solar, los movimientos de la Tierra y sus capas.', [
    ['El sistema solar', 'El Sol y los ocho planetas: Mercurio, Venus, Tierra, Marte (rocosos), Júpiter, Saturno, Urano y Neptuno (gaseosos). También satélites, asteroides y cometas.'],
    ['Movimientos de la Tierra', 'Rotación: gira sobre sí misma en 24 horas (día y noche). Traslación: gira alrededor del Sol en 365 días y 6 horas (año y estaciones, por la inclinación del eje).'],
    ['Capas de la Tierra', 'Geosfera (corteza, manto, núcleo), hidrosfera (97 % agua salada) y atmósfera (troposfera, estratosfera con la capa de ozono…).']
  ], {
    'Los planetas': ['Explora el sistema solar.', [
      ['El planeta más cercano al Sol', '¿Cuál es?', 'Mercurio', ['Venus', 'Marte'], 'Es el más pequeño.'],
      ['El planeta más grande del sistema solar', '¿Cuál es?', 'Júpiter', ['Saturno', 'Neptuno'], 'Es gaseoso.'],
      ['El planeta rojo', '¿Cuál es?', 'Marte', ['Venus', 'Júpiter'], 'Por el óxido de hierro.'],
      ['Planeta famoso por sus grandes anillos', '¿Cuál es?', 'Saturno', ['Mercurio', 'Marte'], 'Formados por hielo y rocas.'],
      ['¿Cuántos planetas tiene el sistema solar?', 'Elige la respuesta.', 'Ocho', ['Nueve', 'Doce'], 'Plutón es un planeta enano.'],
      ['El planeta más lejano del Sol', '¿Cuál es?', 'Neptuno', ['Urano', 'Saturno'], 'Es azul y muy frío.']
    ]],
    'Rotación y traslación': ['Los movimientos de la Tierra.', [
      ['La Tierra gira sobre sí misma.', '¿Qué movimiento es?', 'Rotación', ['Traslación', 'Erosión'], 'Dura unas 24 horas.'],
      ['La Tierra gira alrededor del Sol.', '¿Qué movimiento es?', 'Traslación', ['Rotación', 'Condensación'], 'Dura 365 días y 6 horas.'],
      ['¿Qué provoca el día y la noche?', 'Elige la respuesta.', 'La rotación', ['La traslación', 'La Luna'], 'Una mitad está iluminada.'],
      ['¿Qué provoca las estaciones?', 'Elige la respuesta.', 'La traslación y la inclinación del eje', ['La rotación', 'Las nubes'], 'Los rayos llegan con distinta inclinación.'],
      ['¿Por qué existe el año bisiesto?', 'Elige la respuesta.', 'Por las 6 horas que sobran cada año', ['Por un error del calendario', 'Por la Luna llena'], 'Cada cuatro años se suma un día.'],
      ['Cuando en España es verano, en Argentina es…', 'Elige la respuesta.', 'Invierno', ['Verano', 'Primavera'], 'Hemisferios opuestos.']
    ]],
    'La Tierra por dentro y por fuera': ['Geosfera, hidrosfera y atmósfera.', [
      ['Capa de la atmósfera que nos protege de los rayos ultravioleta', '¿Cuál es?', 'La capa de ozono', ['La troposfera', 'El núcleo'], 'Está en la estratosfera.'],
      ['Capa de la atmósfera donde se forman las nubes y vivimos', '¿Cuál es?', 'La troposfera', ['La estratosfera', 'La exosfera'], 'Es la más baja.'],
      ['¿Qué porcentaje del agua de la Tierra es salada?', 'Elige la respuesta.', 'Alrededor del 97 %', ['El 50 %', 'El 3 %'], 'Solo un 3 % es dulce.'],
      ['Capa intermedia de la geosfera, con rocas fundidas', '¿Cuál es?', 'El manto', ['La corteza', 'La atmósfera'], 'Entre la corteza y el núcleo.'],
      ['Grandes piezas en que se divide la corteza terrestre', '¿Cómo se llaman?', 'Placas tectónicas', ['Satélites', 'Galaxias'], 'Su movimiento causa terremotos.'],
      ['¿Qué gas abunda más en la atmósfera?', 'Elige la respuesta.', 'Nitrógeno', ['Oxígeno', 'Dióxido de carbono'], 'Alrededor del 78 %.']
    ]]
  }),
  socialTopic(6, 2, 'Aquí me quedo', 'Clima y tiempo en el mundo · Países y ciudades · Mapas y problemas urbanos.', [
    ['Climas del mundo', 'Zonas cálidas (ecuatorial, tropical, desértico), templadas (mediterráneo, oceánico, continental) y frías (polar, de alta montaña).'],
    ['Continentes', 'Europa, Asia, África, América, Oceanía y la Antártida. Los océanos: Pacífico, Atlántico, Índico, Ártico y Antártico.'],
    ['Las ciudades', 'Concentran población y servicios. Problemas: contaminación, tráfico, vivienda cara, desigualdad. Soluciones: transporte público, zonas verdes, ciudades sostenibles.']
  ], {
    'Climas del mundo': ['Relaciona climas y paisajes.', [
      ['Calor y lluvia todo el año, con selvas', '¿Qué clima es?', 'Ecuatorial', ['Polar', 'Mediterráneo'], 'Como en el Amazonas.'],
      ['Casi no llueve y hay grandes diferencias entre el día y la noche', '¿Qué clima es?', 'Desértico', ['Oceánico', 'Ecuatorial'], 'Como en el Sáhara.'],
      ['Frío extremo todo el año, con hielo', '¿Qué clima es?', 'Polar', ['Tropical', 'Mediterráneo'], 'En la Antártida y el Ártico.'],
      ['Veranos secos y calurosos, inviernos suaves', '¿Qué clima es?', 'Mediterráneo', ['Polar', 'Ecuatorial'], 'Como en Cartagena.'],
      ['Una estación seca y otra lluviosa, con sabanas', '¿Qué clima es?', 'Tropical', ['Polar', 'Oceánico'], 'Típico de África central.'],
      ['¿En qué zona climática está España?', 'Elige la respuesta.', 'Templada', ['Cálida', 'Fría'], 'Entre el trópico y el círculo polar.']
    ]],
    'Atlas del mundo': ['Continentes, océanos y países.', [
      ['El continente más grande', '¿Cuál es?', 'Asia', ['Europa', 'Oceanía'], 'También el más poblado.'],
      ['El océano más grande', '¿Cuál es?', 'El Pacífico', ['El Atlántico', 'El Índico'], 'Cubre casi un tercio de la Tierra.'],
      ['El océano que separa Europa de América', '¿Cuál es?', 'El Atlántico', ['El Pacífico', 'El Índico'], 'Colón lo cruzó en 1492.'],
      ['El país más poblado del mundo', '¿Cuál es?', 'La India', ['Francia', 'Brasil'], 'Supera a China desde 2023.'],
      ['El continente helado del polo sur', '¿Cuál es?', 'La Antártida', ['Oceanía', 'Groenlandia'], 'No tiene población permanente.'],
      ['Mapa que muestra países y fronteras', '¿Qué tipo de mapa es?', 'Político', ['Físico', 'Del tiempo'], 'El físico muestra relieve y ríos.']
    ]],
    'Ciudades del mundo': ['Problemas urbanos y soluciones.', [
      ['Millones de personas en una ciudad muy grande', '¿Cómo se llama?', 'Megalópolis o megaciudad', ['Aldea', 'Pueblo'], 'Como Tokio o Ciudad de México.'],
      ['Barrios sin servicios básicos en las afueras de algunas ciudades', '¿Qué problema muestran?', 'Desigualdad', ['Exceso de parques', 'Despoblación'], 'Un reto social.'],
      ['Un atasco diario en la entrada a la ciudad', '¿Qué solución propones?', 'Mejor transporte público', ['Más coches', 'Cerrar el metro'], 'Movilidad sostenible.'],
      ['Ciudad que cuida el medio ambiente y a las personas', '¿Cómo se llama?', 'Ciudad sostenible', ['Ciudad fantasma', 'Ciudad industrial'], 'ODS 11.'],
      ['Las zonas verdes en las ciudades…', '¿Qué aportan?', 'Aire más limpio y espacios para todos', ['Más ruido', 'Más contaminación'], 'Mejoran la calidad de vida.'],
      ['Un atlas es…', 'Elige la respuesta.', 'Un libro de mapas', ['Un diccionario', 'Un libro de recetas'], 'Útil para conocer el mundo.']
    ]]
  }),
  socialTopic(6, 3, 'Cuida tu huella', 'El medio natural y sus alteraciones · La huella ecológica · Las 5 R · Ecoauditorías.', [
    ['Alteraciones del medio', 'Contaminación, deforestación, desertificación, sobreexplotación y cambio climático.'],
    ['Huella ecológica', 'Es la superficie de tierra y agua que necesitamos para producir lo que consumimos y absorber nuestros residuos. Cuanto más consumimos, mayor es.'],
    ['Las 5 R', 'Reducir, reutilizar, reciclar, reparar y rechazar (decir no a lo innecesario, como plásticos de un solo uso).'],
    ['Ecoauditoría', 'Revisión del consumo de agua, energía y residuos de un lugar (por ejemplo, el colegio) para proponer mejoras.']
  ], {
    'Las 5 R': ['Identifica cada R.', [
      ['Decir no a la pajita de plástico en el bar', '¿Qué R es?', 'Rechazar', ['Reciclar', 'Reparar'], 'Evitar lo innecesario.'],
      ['Arreglar la cremallera de la mochila', '¿Qué R es?', 'Reparar', ['Reducir', 'Rechazar'], 'Alarga la vida de las cosas.'],
      ['Usar menos el coche', '¿Qué R es?', 'Reducir', ['Reutilizar', 'Reparar'], 'Consumir menos.'],
      ['Usar los botes de cristal como recipientes', '¿Qué R es?', 'Reutilizar', ['Reciclar', 'Rechazar'], 'Darles otro uso.'],
      ['Separar los envases en el contenedor amarillo', '¿Qué R es?', 'Reciclar', ['Reducir', 'Reparar'], 'Se fabrican nuevos productos.'],
      ['¿Cuál es la más importante de las R?', 'Elige la respuesta.', 'Reducir', ['Reciclar', 'Ninguna'], 'El mejor residuo es el que no se produce.']
    ]],
    'Mi huella ecológica': ['Comprende la huella ecológica.', [
      ['La huella ecológica mide…', 'Elige la respuesta.', 'El impacto de nuestro consumo en el planeta', ['El tamaño de nuestros pies', 'Los kilómetros que andamos'], 'Superficie necesaria para nuestro modo de vida.'],
      ['¿Qué la hace más grande?', 'Elige la respuesta.', 'Comprar mucho y viajar en avión a menudo', ['Ir en bici', 'Comer productos locales'], 'Más consumo, más huella.'],
      ['¿Qué la reduce?', 'Elige la respuesta.', 'Comer productos de temporada y cercanos', ['Comprar fruta de otro continente', 'Usar plásticos de un solo uso'], 'Menos transporte.'],
      ['Si todos viviéramos como los países más ricos…', '¿Qué pasaría?', 'Necesitaríamos más de un planeta', ['Sobrarían recursos', 'No cambiaría nada'], 'Consumo insostenible.'],
      ['Dejar el cargador enchufado sin usar', '¿Qué hace?', 'Gasta energía innecesaria', ['Ahorra energía', 'No gasta nada'], 'Consumo fantasma.'],
      ['Ducharte 5 minutos en vez de 15', '¿Qué efecto tiene?', 'Reduce tu huella', ['La aumenta', 'No cambia'], 'Ahorras agua y energía.']
    ]],
    'Ecoauditoría escolar': ['Revisa y mejora tu colegio.', [
      ['Una ecoauditoría en el colegio sirve para…', 'Elige la respuesta.', 'Revisar el consumo y proponer mejoras', ['Poner notas', 'Organizar excursiones'], 'Agua, energía y residuos.'],
      ['Las luces del aula encendidas en el recreo', '¿Qué propones?', 'Apagarlas al salir', ['Dejarlas siempre', 'Encender más'], 'Ahorro energético.'],
      ['Mucho papel en la papelera normal', '¿Qué propones?', 'Poner papeleras de reciclaje', ['Tirar más papel', 'Quemarlo'], 'Separar residuos.'],
      ['Un grifo que gotea en el baño', '¿Qué propones?', 'Avisar para repararlo', ['Ignorarlo', 'Abrirlo más'], 'Una gota constante desperdicia muchos litros.'],
      ['Desertificación es…', 'Elige la respuesta.', 'La pérdida de fertilidad del suelo, que se vuelve desierto', ['El aumento de bosques', 'Un tipo de lluvia'], 'Riesgo en el sureste español.'],
      ['¿Quién debe participar en la ecoauditoría?', 'Elige la respuesta.', 'Toda la comunidad educativa', ['Solo el director', 'Nadie'], 'Alumnado, profesorado y familias.']
    ]]
  }),
  socialTopic(6, 4, 'La moda moderna', 'La Edad Moderna · Descubrimientos, monarquía hispánica, Renacimiento y Barroco · Sucesión y simultaneidad.', [
    ['La Edad Moderna', 'Desde 1492 (llegada de Colón a América) hasta 1789 (Revolución francesa).'],
    ['Monarquía hispánica', 'Reyes Católicos, los Austrias (Carlos I, Felipe II) y los Borbones (desde 1700, Felipe V). Gran imperio con territorios en América y Europa.'],
    ['Arte', 'Renacimiento (inspirado en Grecia y Roma; Leonardo da Vinci, Miguel Ángel) y Barroco (movimiento y contrastes; Velázquez, Las Meninas).'],
    ['Sucesión y simultaneidad', 'Sucesión: hechos que ocurren uno después de otro. Simultaneidad: hechos que ocurren a la vez.']
  ], {
    'Grandes momentos': ['Hechos de la Edad Moderna.', [
      ['Año en que Colón llegó a América', '¿Cuál es?', '1492', ['1789', '711'], 'Inicio de la Edad Moderna.'],
      ['Primera vuelta al mundo (1519-1522)', '¿Quiénes la completaron?', 'Magallanes y Elcano', ['Colón y Pinzón', 'Velázquez y Goya'], 'Elcano la terminó.'],
      ['Reyes que unieron Castilla y Aragón', '¿Quiénes fueron?', 'Los Reyes Católicos', ['Carlos I y Felipe II', 'Los Borbones'], 'Isabel y Fernando.'],
      ['Rey en cuyo imperio «nunca se ponía el sol»', '¿Quién fue?', 'Felipe II', ['Felipe V', 'Alfonso X'], 'Por sus territorios en todos los continentes.'],
      ['Dinastía que reina en España desde 1700', '¿Cuál es?', 'Los Borbones', ['Los Austrias', 'Los Trastámara'], 'Comenzó con Felipe V.'],
      ['Acontecimiento que cierra la Edad Moderna en 1789', '¿Cuál es?', 'La Revolución francesa', ['La llegada a la Luna', 'La toma de Granada'], 'Empieza la Edad Contemporánea.']
    ]],
    'Renacimiento y Barroco': ['Reconoce el arte de la Edad Moderna.', [
      ['Pintor de Las Meninas', '¿Quién fue?', 'Diego Velázquez', ['Picasso', 'Miguel Ángel'], 'Pintor barroco sevillano.'],
      ['Pintó la Mona Lisa (La Gioconda)', '¿Quién fue?', 'Leonardo da Vinci', ['Velázquez', 'Goya'], 'Artista e inventor del Renacimiento.'],
      ['Pintó el techo de la Capilla Sixtina', '¿Quién fue?', 'Miguel Ángel', ['Leonardo da Vinci', 'El Greco'], 'Renacimiento italiano.'],
      ['Estilo inspirado en Grecia y Roma, con equilibrio y armonía', '¿Cuál es?', 'Renacimiento', ['Barroco', 'Gótico'], 'Siglos XV y XVI.'],
      ['Estilo con movimiento, contrastes de luz y mucha decoración', '¿Cuál es?', 'Barroco', ['Renacimiento', 'Románico'], 'Siglo XVII.'],
      ['Autor de Don Quijote de la Mancha', '¿Quién fue?', 'Miguel de Cervantes', ['Lope de Vega', 'Velázquez'], 'Siglo de Oro.']
    ]],
    'Línea del tiempo': ['Sucesión, simultaneidad y árbol genealógico.', [
      ['Desayunas y luego vas al colegio.', '¿Sucesión o simultaneidad?', 'Sucesión', ['Simultaneidad', 'Ninguna'], 'Uno después de otro.'],
      ['Mientras tú estudias, tu hermano juega.', '¿Sucesión o simultaneidad?', 'Simultaneidad', ['Sucesión', 'Ninguna'], 'Ocurren a la vez.'],
      ['Ordena: 1492, 1519, 1700', 'Elige el orden.', 'Llegada a América, vuelta al mundo, llegada de los Borbones', ['Borbones, América, vuelta al mundo', 'Vuelta al mundo, Borbones, América'], 'De más antiguo a más reciente.'],
      ['El siglo XVI abarca los años…', 'Elige la respuesta.', '1501 a 1600', ['1600 a 1700', '1401 a 1500'], 'Siglo XVI = 1501-1600.'],
      ['En un árbol genealógico, los padres de tus abuelos son…', 'Elige la respuesta.', 'Tus bisabuelos', ['Tus tíos', 'Tus primos'], 'Tercera generación hacia arriba.'],
      ['El legado de la Edad Moderna incluye…', 'Elige la respuesta.', 'El castellano en América y grandes obras de arte', ['Los dinosaurios', 'Internet'], 'Valoramos la herencia del pasado.']
    ]]
  }),
  socialTopic(6, 5, 'Ayer ya es historia', 'La Edad Contemporánea en España · Siglo XIX, siglo XX, Guerra Civil, dictadura y democracia.', [
    ['Siglo XIX', 'Guerra de la Independencia contra Napoleón (1808-1814), Constitución de Cádiz de 1812 («La Pepa»), Revolución industrial: ferrocarril, fábricas y minas.'],
    ['Siglo XX', 'Reinado de Alfonso XIII, Segunda República (1931), Guerra Civil (1936-1939) y dictadura de Franco (1939-1975).'],
    ['La democracia', 'Tras la muerte de Franco llegó la Transición: la Constitución de 1978. En 1986 España entró en la Comunidad Europea.'],
    ['Diversidad', 'España es un país diverso en lenguas, culturas y tradiciones, y en ella conviven personas de muchos orígenes.']
  ], {
    'El siglo XIX': ['Hechos del siglo XIX.', [
      ['Guerra contra las tropas de Napoleón (1808-1814)', '¿Cuál fue?', 'La Guerra de la Independencia', ['La Guerra Civil', 'Las guerras púnicas'], 'El pueblo se levantó el 2 de mayo de 1808.'],
      ['Primera Constitución española, de 1812', '¿Cómo se la conoce?', 'La Pepa', ['La Carta Magna', 'El Fuero Juzgo'], 'Se aprobó en Cádiz.'],
      ['Cambio que llevó máquinas y fábricas a la producción', '¿Cómo se llama?', 'Revolución industrial', ['Revolución neolítica', 'Reconquista'], 'Comenzó en Inglaterra.'],
      ['Medio de transporte que se extendió en el siglo XIX', '¿Cuál es?', 'El ferrocarril', ['El avión', 'El coche eléctrico'], 'El primero en España: Barcelona-Mataró, 1848.'],
      ['Las minas de la sierra de Cartagena-La Unión vivieron un gran auge en…', 'Elige la respuesta.', 'El siglo XIX', ['La Prehistoria', 'El siglo XXI'], 'Minería del plomo y la plata.'],
      ['El 2 de mayo de 1808 está pintado por…', 'Elige la respuesta.', 'Francisco de Goya', ['Velázquez', 'Picasso'], 'Pintó también Los fusilamientos del 3 de mayo.']
    ]],
    'El siglo XX': ['República, guerra, dictadura y democracia.', [
      ['Régimen proclamado en España en 1931', '¿Cuál fue?', 'La Segunda República', ['La monarquía absoluta', 'El Imperio romano'], 'Aprobó el voto de la mujer.'],
      ['Guerra entre españoles de 1936 a 1939', '¿Cuál fue?', 'La Guerra Civil', ['La Guerra de la Independencia', 'La Primera Guerra Mundial'], 'Causó mucho sufrimiento.'],
      ['Gobierno sin libertades de 1939 a 1975', '¿Qué fue?', 'La dictadura de Franco', ['La Segunda República', 'La Transición'], 'No había elecciones libres.'],
      ['Paso de la dictadura a la democracia', '¿Cómo se llama?', 'La Transición', ['La Reconquista', 'La Ilustración'], 'Culminó con la Constitución de 1978.'],
      ['Año de entrada de España en la Comunidad Europea', '¿Cuál es?', '1986', ['1492', '1931'], 'Hoy Unión Europea.'],
      ['¿Por qué es valiosa la democracia?', 'Elige la respuesta.', 'Garantiza libertades y derechos', ['Porque manda una sola persona', 'No es valiosa'], 'Debemos cuidarla.']
    ]],
    'España diversa': ['Valora la diversidad cultural.', [
      ['Lenguas cooficiales de España', '¿Cuáles son algunas?', 'Catalán, gallego y euskera', ['Inglés y francés', 'Latín y griego'], 'Conviven con el castellano.'],
      ['Personas de distintos orígenes viven en tu barrio.', '¿Qué demuestra?', 'Diversidad cultural', ['Despoblación', 'Aislamiento'], 'Nos enriquece.'],
      ['Las fiestas tradicionales de cada lugar', '¿Qué son?', 'Patrimonio cultural', ['Recursos naturales', 'Impuestos'], 'Como el Bando de la Huerta en Murcia.'],
      ['¿Cómo convivimos en una sociedad diversa?', 'Elige la respuesta.', 'Con respeto y diálogo', ['Imponiendo una sola costumbre', 'Excluyendo a los demás'], 'Valores democráticos.'],
      ['El voto femenino en España se aprobó en…', 'Elige la respuesta.', '1931', ['1812', '2000'], 'Gracias a Clara Campoamor.'],
      ['La Constitución de 1978 reconoce…', 'Elige la respuesta.', 'La igualdad de todos ante la ley', ['Privilegios para unos pocos', 'La esclavitud'], 'Artículo 14.']
    ]]
  }),
  socialTopic(6, 6, '¿Qué queda por hacer?', 'Los ODS, las desigualdades sociales, la paz y la justicia.', [
    ['Los ODS', 'Los 17 Objetivos de Desarrollo Sostenible de la ONU para 2030: fin de la pobreza, hambre cero, salud, educación, igualdad, agua limpia, energía, clima, paz…'],
    ['Desigualdades', 'Diferencias injustas entre personas y países en riqueza, acceso a la educación, sanidad o derechos. También hay discriminación por origen, género o discapacidad.'],
    ['Paz y justicia', 'Organizaciones como la ONU, Cruz Roja o UNICEF trabajan por la paz y los derechos. Cada persona puede contribuir con su actitud y su voluntariado.']
  ], {
    'Los ODS': ['Conoce los Objetivos de Desarrollo Sostenible.', [
      ['ODS 1', '¿De qué trata?', 'Fin de la pobreza', ['Vida submarina', 'Energía limpia'], 'Erradicar la pobreza extrema.'],
      ['ODS 2', '¿De qué trata?', 'Hambre cero', ['Igualdad de género', 'Acción por el clima'], 'Que nadie pase hambre.'],
      ['ODS 4', '¿De qué trata?', 'Educación de calidad', ['Agua limpia', 'Paz y justicia'], 'Todos los niños en la escuela.'],
      ['ODS 5', '¿De qué trata?', 'Igualdad de género', ['Hambre cero', 'Vida terrestre'], 'Mismos derechos para mujeres y hombres.'],
      ['ODS 16', '¿De qué trata?', 'Paz, justicia e instituciones sólidas', ['Energía asequible', 'Fin de la pobreza'], 'Sociedades pacíficas.'],
      ['¿Para qué año se plantearon los ODS?', 'Elige la respuesta.', '2030', ['2000', '2100'], 'Agenda 2030.']
    ]],
    'Detecta la injusticia': ['Identifica situaciones de desigualdad o discriminación.', [
      ['A una niña no la dejan jugar al fútbol por ser niña.', '¿Qué es?', 'Discriminación por género', ['Una regla justa', 'Un juego normal'], 'Todos podemos jugar.'],
      ['Niños que trabajan en lugar de ir a la escuela', '¿Qué problema es?', 'Trabajo infantil', ['Educación de calidad', 'Ocio'], 'Vulnera los derechos de la infancia.'],
      ['Un edificio sin rampa para sillas de ruedas', '¿Qué problema es?', 'Falta de accesibilidad', ['Buena arquitectura', 'Ahorro'], 'Las personas con discapacidad tienen derecho a acceder.'],
      ['Burlarse de un compañero por su acento', '¿Qué es?', 'Discriminación', ['Una broma inocente', 'Respeto'], 'Respetamos la diversidad.'],
      ['Países donde mucha gente no tiene agua potable', '¿Qué muestra?', 'Desigualdad entre países', ['Igualdad', 'Abundancia'], 'ODS 6: agua limpia.'],
      ['Documento que protege los derechos de niños y niñas', '¿Cuál es?', 'La Convención sobre los Derechos del Niño', ['El Código de circulación', 'Un menú escolar'], 'Aprobada por la ONU en 1989.']
    ]],
    'Constructores de paz': ['Paz, solidaridad y organizaciones.', [
      ['Organización de la ONU para la infancia', '¿Cuál es?', 'UNICEF', ['La FIFA', 'La NASA'], 'Defiende los derechos de los niños.'],
      ['Ayuda en emergencias y conflictos con una cruz roja como símbolo', '¿Qué organización es?', 'Cruz Roja', ['UNESCO', 'OTAN'], 'Ayuda humanitaria.'],
      ['Ayudar a otras personas sin recibir dinero', '¿Cómo se llama?', 'Voluntariado', ['Comercio', 'Impuesto'], 'Un gesto solidario.'],
      ['Ante un conflicto en el patio…', '¿Qué es lo mejor?', 'Dialogar y buscar una solución', ['Pegar', 'Insultar'], 'Mediación y diálogo.'],
      ['El día escolar de la No Violencia y la Paz se celebra el…', 'Elige la respuesta.', '30 de enero', ['25 de diciembre', '1 de mayo'], 'Aniversario de la muerte de Gandhi.'],
      ['San Vicente de Paúl dedicó su vida a…', 'Elige la respuesta.', 'Ayudar a las personas pobres', ['Conquistar territorios', 'Construir castillos'], 'Un ejemplo de solidaridad para nuestro colegio.']
    ]]
  })
]
