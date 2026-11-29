const gameCatalog = {
  '¿Qué invertebrado es?': ['grupos', 4, 'Clasifica animales en sus seis grupos.', 3],
  'Partes del cuerpo': ['cuerpo', 6, 'Reconoce antenas, patas, conchas y otras estructuras.', 5],
  '¿Cómo viven?': ['vida', 7, 'Descubre cómo se alimentan, se desplazan y se reproducen.', 4],
  'Detective de invertebrados': ['detective', 3, 'Identifica un grupo a partir de sus características.', 1],
  'Ordena el ciclo': ['ciclo', 8, 'Ordena las etapas de desarrollo de varios invertebrados.', 2],
  'Teoría': [null, 9, 'Repasa los seis grupos con ejemplos.', 0]
}

const courses = {
  3: [
    { title: '1. Se hace camino al mirar' },
    {
      title: '2. Estás para una foto',
      description: 'Los animales invertebrados · Descubre sus grupos, sus partes y sus funciones vitales.',
      activities: {
        '¿Qué invertebrado es?': [
          ['La lombriz de tierra', '¿A qué grupo pertenece?', ['Anélidos', 'Moluscos', 'Artrópodos'], 'Su cuerpo alargado está dividido en anillos.'],
          ['El pulpo', '¿A qué grupo pertenece?', ['Moluscos', 'Cnidarios', 'Equinodermos'], 'Es un molusco de cuerpo blando.'],
          ['La medusa', '¿A qué grupo pertenece?', ['Cnidarios', 'Poríferos', 'Anélidos'], 'Las medusas y las anémonas son cnidarios.'],
          ['La esponja marina', '¿A qué grupo pertenece?', ['Poríferos', 'Cnidarios', 'Moluscos'], 'Una esponja tiene muchos poros por donde circula el agua.'],
          ['El erizo de mar', '¿A qué grupo pertenece?', ['Equinodermos', 'Artrópodos', 'Moluscos'], 'El erizo de mar y la estrella de mar son equinodermos.'],
          ['La hormiga', '¿A qué grupo pertenece?', ['Artrópodos', 'Anélidos', 'Poríferos'], 'Es un insecto. Todos los insectos son artrópodos.']
        ],
        'Partes del cuerpo': [
          ['La hormiga tiene cabeza, tórax y abdomen.', '¿En qué parte se unen sus patas?', ['Tórax', 'Cabeza', 'Abdomen'], 'Las seis patas de los insectos se unen al tórax.'],
          ['La cabeza de la hormiga', '¿Qué estructuras le ayudan a detectar olores?', ['Antenas', 'Alas', 'Patas'], 'Las antenas ayudan a las hormigas a detectar olores y orientarse.'],
          ['Un caracol terrestre', '¿Qué estructura protege su cuerpo?', ['Concha', 'Plumas', 'Caparazón articulado'], 'La concha protege el cuerpo blando del caracol.'],
          ['Una araña', '¿Cuántas patas tiene?', ['Ocho', 'Seis', 'Diez'], 'Las arañas son arácnidos y tienen ocho patas.'],
          ['Los artrópodos', '¿Cómo se llama su cubierta externa rígida?', ['Exoesqueleto', 'Columna vertebral', 'Piel de plumas'], 'El exoesqueleto protege y sostiene el cuerpo por fuera.']
        ],
        '¿Cómo viven?': [
          ['Una oruga come hojas.', '¿Cómo es su alimentación?', ['Herbívora', 'Carnívora', 'Omnívora'], 'Un animal herbívoro se alimenta de plantas.'],
          ['Una araña se alimenta de insectos.', '¿Cómo es su alimentación?', ['Carnívora', 'Herbívora', 'Omnívora'], 'Un animal carnívoro se alimenta de otros animales.'],
          ['Un cangrejo come algas y pequeños animales.', '¿Cómo es su alimentación?', ['Omnívora', 'Solo herbívora', 'Solo carnívora'], 'Un animal omnívoro se alimenta tanto de vegetales como de animales.'],
          ['Una esponja marina vive fija a una roca.', '¿Cómo consigue alimento?', ['Filtra partículas del agua', 'Persigue peces', 'Muerde hojas'], 'El agua pasa por sus poros y la esponja retiene partículas de alimento.'],
          ['Reproducción asexual', '¿Cuántos individuos intervienen para producir la descendencia?', ['Uno', 'Dos', 'Tres'], 'En la reproducción asexual interviene un único progenitor.'],
          ['Un caracol se desplaza por el suelo.', '¿Qué parte utiliza para deslizarse?', ['Un pie musculoso', 'Seis patas', 'Dos alas'], 'Su pie musculoso le permite deslizarse.']
        ],
        'Detective de invertebrados': [
          ['Pista: vivo en el mar y el agua circula por los poros de mi cuerpo.', '¿Qué grupo soy?', ['Poríferos', 'Moluscos', 'Anélidos'], 'Las esponjas son poríferos.', 'Poríferos'],
          ['Pista: tengo patas articuladas y un esqueleto externo.', '¿Qué grupo soy?', ['Artrópodos', 'Cnidarios', 'Anélidos'], 'Los artrópodos tienen apéndices articulados.', 'Artrópodos'],
          ['Pista: mi cuerpo alargado está dividido en anillos, como el de una lombriz.', '¿Qué grupo soy?', ['Anélidos', 'Equinodermos', 'Moluscos'], 'La lombriz es un ejemplo de anélido.', 'Anélidos'],
          ['Pista: mi cuerpo es blando. El pulpo y el caracol son de mi grupo.', '¿Qué grupo soy?', ['Moluscos', 'Poríferos', 'Cnidarios'], 'Algunos moluscos tienen concha y otros, como el pulpo, carecen de concha externa.', 'Moluscos'],
          ['Pista: en mi grupo están las medusas y las anémonas.', '¿Qué grupo soy?', ['Cnidarios', 'Anélidos', 'Artrópodos'], 'Los cnidarios tienen células urticantes.', 'Cnidarios'],
          ['Pista: vivo en el mar. En mi grupo también están las estrellas y los erizos de mar.', '¿Qué grupo soy?', ['Equinodermos', 'Poríferos', 'Artrópodos'], 'Todos los equinodermos son marinos.', 'Equinodermos']
        ],
        'Ordena el ciclo': [
          ['Ordena la metamorfosis de una mariposa desde el huevo.', ['Huevo', 'Oruga', 'Crisálida', 'Mariposa adulta']],
          ['Ordena las fases de una hormiga desde que la reina pone un huevo.', ['Huevo', 'Larva', 'Pupa', 'Hormiga adulta']],
          ['Ordena el desarrollo de una libélula desde el huevo.', ['Huevo', 'Ninfa acuática', 'Libélula adulta']]
        ],
        'Teoría': []
      }
    }
  ]
}

const theory = [
  ['Poríferos', 'Tienen poros por los que circula el agua. La filtran para alimentarse.', 'esponjas marinas'],
  ['Cnidarios', 'Poseen células urticantes con las que se defienden o capturan alimento.', 'medusas y anémonas'],
  ['Anélidos', 'Su cuerpo alargado está dividido en segmentos parecidos a anillos.', 'lombrices y sanguijuelas'],
  ['Equinodermos', 'Viven en el mar y tienen placas duras bajo la piel.', 'estrellas y erizos de mar'],
  ['Moluscos', 'Tienen el cuerpo blando. Algunos poseen una concha protectora.', 'caracoles, mejillones y pulpos'],
  ['Artrópodos', 'Tienen patas articuladas y un esqueleto externo.', 'hormigas, arañas, cangrejos y ciempiés']
]
