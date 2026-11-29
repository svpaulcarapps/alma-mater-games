const gameCatalog = {
  '¿Qué invertebrado es?': ['grupos', 4, 'Clasifica animales en sus seis grupos.', 3, 6],
  'Partes del cuerpo': ['cuerpo', 6, 'Reconoce antenas, patas, conchas y otras estructuras.', 5, 5],
  '¿Cómo viven?': ['vida', 7, 'Descubre cómo se alimentan, se desplazan y se reproducen.', 4, 6],
  'Detective de invertebrados': ['detective', 3, 'Identifica un grupo a partir de sus características.', 1, 6],
  'Ordena el ciclo': ['ciclo', 8, 'Ordena las etapas de desarrollo de varios invertebrados.', 2, 3],
  'Teoría': [null, 9, 'Repasa los seis grupos con ejemplos.', 0]
}

const courses = {
  3: [
    { title: '1. Se hace camino al mirar' },
    {
      title: '2. Estás para una foto',
      description: 'Los animales invertebrados · Descubre sus grupos, sus partes y sus funciones vitales.',
      activities: {
        'Teoría': [],
        '¿Qué invertebrado es?': [
          ['Una lapa tiene una concha de una pieza y se desplaza con un pie musculoso.', '¿Qué tipo de molusco es?', ['Gasterópodo', 'Bivalvo', 'Cefalópodo'], 'La lapa es un gasterópodo, como el caracol.'],
          ['El mejillón tiene una concha formada por dos piezas que se cierran.', '¿Qué tipo de molusco es?', ['Bivalvo', 'Gasterópodo', 'Cefalópodo'], 'Cada pieza se llama valva. Los bivalvos tienen dos.'],
          ['Una sepia nada y tiene brazos alrededor de la boca.', '¿Qué tipo de molusco es?', ['Cefalópodo', 'Bivalvo', 'Gasterópodo'], 'La sepia y el pulpo son cefalópodos. Sus brazos rodean la boca.'],
          ['La lombriz de tierra', '¿A qué grupo pertenece?', ['Anélidos', 'Moluscos', 'Artrópodos'], 'Su cuerpo alargado está dividido en anillos.'],
          ['El pulpo', '¿A qué grupo pertenece?', ['Moluscos', 'Cnidarios', 'Equinodermos'], 'Es un molusco de cuerpo blando.'],
          ['La medusa', '¿A qué grupo pertenece?', ['Cnidarios', 'Poríferos', 'Anélidos'], 'Las medusas y las anémonas son cnidarios.'],
          ['La esponja marina', '¿A qué grupo pertenece?', ['Poríferos', 'Cnidarios', 'Moluscos'], 'Una esponja tiene muchos poros por donde circula el agua.'],
          ['El erizo de mar', '¿A qué grupo pertenece?', ['Equinodermos', 'Artrópodos', 'Moluscos'], 'El erizo de mar y la estrella de mar son equinodermos.'],
          ['La hormiga', '¿A qué grupo pertenece?', ['Artrópodos', 'Anélidos', 'Poríferos'], 'Es un insecto. Todos los insectos son artrópodos.'],
          ['Bajo una piedra húmeda ves un animal alargado con muchos anillos.', '¿En qué grupo anotarías el hallazgo?', ['Anélidos', 'Poríferos', 'Cnidarios'], 'La lombriz es un anélido. Sus anillos son segmentos del cuerpo.', null, 2],
          ['Mejillón, pulpo y caracol', '¿Qué grupo escribirías en la etiqueta de la colección?', ['Moluscos', 'Anélidos', 'Artrópodos'], 'Los tres tienen el cuerpo blando, aunque su aspecto sea muy distinto.', null, 4],
          ['Estrella de mar, erizo de mar y medusa', '¿Cuál es el intruso?', ['La medusa', 'La estrella de mar', 'El erizo de mar'], 'La medusa es un cnidario. La estrella y el erizo son equinodermos.'],
          ['Una mariposa tiene seis patas y una araña tiene ocho.', '¿Pueden pertenecer al mismo grupo de invertebrados?', ['Sí, ambas son artrópodos', 'Sí, ambas son insectos', 'No, sus grupos de invertebrados son distintos'], 'Los insectos y los arácnidos son dos grupos dentro de los artrópodos.']
        ],
        'Partes del cuerpo': [
          ['En uno de los extremos del cuerpo de una hormiga ves dos antenas.', '¿Cómo se llama esa región?', ['Cabeza', 'Tórax', 'Abdomen'], 'Las antenas están en la cabeza. Las patas se unen al tórax.', null, 5],
          ['Un erizo de mar tiene espinas que salen de placas rígidas.', '¿Dónde se encuentran esas placas?', ['Bajo la piel', 'En las antenas', 'En una concha de dos valvas'], 'Los equinodermos tienen un esqueleto interno formado por placas.'],
          ['La hormiga tiene cabeza, tórax y abdomen.', '¿En qué parte se unen sus patas?', ['Tórax', 'Cabeza', 'Abdomen'], 'Las seis patas de los insectos se unen al tórax.'],
          ['La cabeza de la hormiga', '¿Qué estructuras le ayudan a detectar olores?', ['Antenas', 'Alas', 'Patas'], 'Las antenas ayudan a las hormigas a detectar olores y orientarse.'],
          ['Un caracol terrestre', '¿Qué estructura protege su cuerpo?', ['Concha', 'Plumas', 'Caparazón articulado'], 'La concha protege el cuerpo blando del caracol.'],
          ['Una araña', '¿Cuántas patas tiene?', ['Ocho', 'Seis', 'Diez'], 'Las arañas son arácnidos y tienen ocho patas.'],
          ['Los artrópodos', '¿Cómo se llama su cubierta externa rígida?', ['Exoesqueleto', 'Columna vertebral', 'Piel de plumas'], 'El exoesqueleto protege y sostiene el cuerpo por fuera.'],
          ['La hormiga de la ilustración es un insecto.', '¿Qué regiones tiene su cuerpo?', ['Cabeza, tórax y abdomen', 'Cabeza y pie musculoso', 'Cabeza y ocho brazos'], 'Los insectos tienen tres regiones principales: cabeza, tórax y abdomen.', null, 5],
          ['Observa la esponja. El agua entra por muchos orificios pequeños.', '¿Cómo se llaman esos orificios?', ['Poros', 'Antenas', 'Tentáculos'], 'Los poros permiten que el agua circule por el cuerpo de la esponja.', null, 0],
          ['Una hormiga y una lombriz', '¿Qué rasgo permite distinguirlas sin contar los segmentos?', ['La hormiga tiene patas articuladas y la lombriz carece de patas', 'La lombriz tiene seis patas', 'Las dos se desplazan con alas'], 'La lombriz se desplaza contrayendo su cuerpo. La hormiga usa sus patas.'],
          ['La medusa tiene apéndices largos que cuelgan de su cuerpo.', '¿Cómo se llaman?', ['Tentáculos', 'Antenas', 'Patas articuladas'], 'Los tentáculos de una medusa pueden ayudarle a capturar alimento.', null, 1]
        ],
        '¿Cómo viven?': [
          ['Una estrella de mar puede originarse a partir de un fragmento de otra, en algunas especies.', '¿Qué tipo de reproducción se describe?', ['Asexual', 'Sexual', 'Ninguna: es alimentación'], 'Si un fragmento origina un individuo nuevo, se trata de reproducción asexual.'],
          ['Una oruga come hojas.', '¿Cómo es su alimentación?', ['Herbívora', 'Carnívora', 'Omnívora'], 'Un animal herbívoro se alimenta de plantas.'],
          ['Una araña se alimenta de insectos.', '¿Cómo es su alimentación?', ['Carnívora', 'Herbívora', 'Omnívora'], 'Un animal carnívoro se alimenta de otros animales.'],
          ['Un cangrejo come algas y pequeños animales.', '¿Cómo es su alimentación?', ['Omnívora', 'Solo herbívora', 'Solo carnívora'], 'Un animal omnívoro se alimenta tanto de vegetales como de animales.'],
          ['Una esponja marina vive fija a una roca.', '¿Cómo consigue alimento?', ['Filtra partículas del agua', 'Persigue peces', 'Muerde hojas'], 'El agua pasa por sus poros y la esponja retiene partículas de alimento.'],
          ['Reproducción asexual', '¿Cuántos individuos intervienen para producir la descendencia?', ['Uno', 'Dos', 'Tres'], 'En la reproducción asexual interviene un único progenitor.'],
          ['Un caracol se desplaza por el suelo.', '¿Qué parte utiliza para deslizarse?', ['Un pie musculoso', 'Seis patas', 'Dos alas'], 'Su pie musculoso le permite deslizarse.'],
          ['Verdadero o falso: todos los animales invertebrados pueden desplazarse.', '', ['Falso', 'Verdadero'], 'Algunos, como las esponjas marinas adultas, viven fijos a una superficie.', null, 0],
          ['Verdadero o falso: un animal que se alimenta de plantas y de otros animales es omnívoro.', '', ['Verdadero', 'Falso'], 'Un omnívoro come alimentos de origen vegetal y animal.'],
          ['Una hormiga nota el olor de un alimento con las antenas.', '¿Qué función vital realiza al detectar el olor?', ['Relación', 'Nutrición', 'Reproducción'], 'Detectar lo que ocurre alrededor forma parte de la función de relación.', null, 5],
          ['Primero la oruga come hojas. Después, la mariposa adulta pone huevos.', '¿Qué funciones aparecen, en ese orden?', ['Nutrición y reproducción', 'Relación y nutrición', 'Reproducción y relación'], 'Al comer obtiene nutrientes. Al poner huevos participa en la reproducción.'],
          ['Un caracol se desliza y una mariposa vuela.', '¿Qué tienen en común esas dos acciones?', ['Son formas de desplazamiento', 'Son formas de alimentarse', 'Son formas de reproducirse'], 'El desplazamiento es el movimiento de un lugar a otro.']
        ],
        'Detective de invertebrados': [
          ['Pista: vivo en el mar y el agua circula por los poros de mi cuerpo.', '¿Qué grupo soy?', ['Poríferos', 'Moluscos', 'Anélidos'], 'Las esponjas son poríferos.', 'Poríferos'],
          ['Pista: tengo patas articuladas y un esqueleto externo.', '¿Qué grupo soy?', ['Artrópodos', 'Cnidarios', 'Anélidos'], 'Los artrópodos tienen apéndices articulados.', 'Artrópodos'],
          ['Pista: mi cuerpo alargado está dividido en anillos, como el de una lombriz.', '¿Qué grupo soy?', ['Anélidos', 'Equinodermos', 'Moluscos'], 'La lombriz es un ejemplo de anélido.', 'Anélidos'],
          ['Pista: mi cuerpo es blando. El pulpo y el caracol son de mi grupo.', '¿Qué grupo soy?', ['Moluscos', 'Poríferos', 'Cnidarios'], 'Algunos moluscos tienen concha y otros, como el pulpo, carecen de concha externa.', 'Moluscos'],
          ['Pista: en mi grupo están las medusas y las anémonas.', '¿Qué grupo soy?', ['Cnidarios', 'Anélidos', 'Artrópodos'], 'Los cnidarios tienen células urticantes.', 'Cnidarios'],
          ['Pista: vivo en el mar. En mi grupo también están las estrellas y los erizos de mar.', '¿Qué grupo soy?', ['Equinodermos', 'Poríferos', 'Artrópodos'], 'Todos los equinodermos son marinos.', 'Equinodermos'],
          ['En la ficha pone «sanguijuela»: cuerpo blando dividido en anillos y sin patas articuladas.', '¿Qué grupo falta en la ficha?', ['Anélidos', 'Artrópodos', 'Cnidarios'], 'La sanguijuela, como la lombriz, es un anélido.', 'Anélidos'],
          ['Un animal vive en una roca y atrapa pequeñas presas con tentáculos urticantes. Es una anémona.', '¿Qué grupo corresponde?', ['Cnidarios', 'Poríferos', 'Equinodermos'], 'La anémona y las medusas pertenecen a los cnidarios.', 'Cnidarios'],
          ['En la playa encuentras una concha formada por dos valvas. Es de un mejillón.', '¿A qué grupo pertenece el animal?', ['Moluscos', 'Equinodermos', 'Artrópodos'], 'El mejillón es un molusco bivalvo: tiene una concha de dos piezas.', 'Moluscos'],
          ['Un erizo de mar y una estrella de mar tienen placas duras bajo la piel.', '¿Qué grupo comparten?', ['Equinodermos', 'Cnidarios', 'Poríferos'], 'La cubierta del erizo y las placas de la estrella forman parte del esqueleto de los equinodermos.', 'Equinodermos']
        ],
        'Ordena el ciclo': [
          ['Ordena la metamorfosis de una mariposa desde el huevo.', ['Huevo', 'Oruga', 'Crisálida', 'Mariposa adulta']],
          ['Ordena las fases de una hormiga desde que la reina pone un huevo.', ['Huevo', 'Larva', 'Pupa', 'Hormiga adulta']],
          ['Ordena el desarrollo de una libélula desde el huevo.', ['Huevo', 'Ninfa acuática', 'Libélula adulta']],
          ['Ordena cómo cambia una mariquita desde el huevo.', ['Huevo', 'Larva', 'Pupa', 'Mariquita adulta']],
          ['Ordena la vida de un mosquito desde el huevo.', ['Huevo', 'Larva acuática', 'Pupa acuática', 'Mosquito adulto']],
          ['Ordena el desarrollo de un saltamontes desde el huevo.', ['Huevo', 'Ninfa sin alas desarrolladas', 'Saltamontes adulto']]
        ]
      }
    }
  ]
}

const theory = [
  ['Poríferos', 'Tienen poros por los que circula el agua. La filtran para alimentarse.', 'esponjas marinas'],
  ['Cnidarios', 'Poseen células urticantes con las que se defienden o capturan alimento.', 'medusas y anémonas'],
  ['Anélidos', 'Su cuerpo alargado está dividido en segmentos parecidos a anillos.', 'lombrices y sanguijuelas'],
  ['Equinodermos', 'Viven en el mar y tienen placas duras bajo la piel.', 'estrellas y erizos de mar'],
  ['Moluscos', 'Tienen el cuerpo blando. Se pueden agrupar en gasterópodos como la lapa, bivalvos como el mejillón y cefalópodos como la sepia.', 'caracoles, mejillones y pulpos'],
  ['Artrópodos', 'Tienen patas articuladas y un esqueleto externo.', 'hormigas, arañas, cangrejos y ciempiés']
]
