const englishVocabulary = {
  1: [
    ['Animals', [
      ['Parrot', 'loro', 0], ['Snake', 'serpiente', 1], ['Butterfly', 'mariposa', 2],
      ['Frog', 'rana', 3], ['Dolphin', 'delfín', 4]
    ]],
    ['Adjectives', [
      ['Colourful', 'colorido', 2], ['Scary', 'que da miedo', 1],
      ['Slimy', 'viscoso', 3], ['Friendly', 'amigable', 4]
    ]]
  ],
  2: [
    ['Bedroom objects', [
      ['Bed', 'cama', 5], ['Guitar', 'guitarra', 6], ['Alarm clock', 'despertador', 7],
      ['Rug', 'alfombra', 8], ['Speaker', 'altavoz', 9], ['Lights', 'luces', 10], ['Photos', 'fotos', 11]
    ]],
    ['Prepositions', [
      ['In', 'dentro de', 'in'], ['On', 'encima de', 'on'], ['Under', 'debajo de', 'under'],
      ['Next to', 'al lado de', 'next-to'], ['Between', 'entre', 'between']
    ]]
  ]
}

function renderEnglishVocabulary(unit, course, ownGroups) {
  const section = document.getElementById('vocabulario')
  const body = document.getElementById('vocabulary-cards')
  const status = document.getElementById('vocabulary-status')
  const groups = ownGroups ?? (course === 3 ? englishVocabulary[unit] : undefined)
  const gameLink = document.getElementById('game-vocabulary')
  section.hidden = gameLink.hidden = !groups
  section.open = false
  body.replaceChildren()
  status.textContent = ''
  if (!groups) return

  const url = new URL(location.pathname, location.origin)
  url.search = new URLSearchParams({curso: course, unidad: unit, vocabulario: '1'})
  url.hash = section.id
  gameLink.href = url.href

  document.getElementById('vocabulary-count').textContent =
    groups.reduce((sum, [, cards]) => sum + cards.length, 0) + ' tarjetas'
  for (const [category, cards] of groups) {
    const heading = document.createElement('h3')
    heading.lang = 'en-GB'
    heading.textContent = category
    const list = document.createElement('ul')
    list.className = 'vocabulary-grid'
    for (const [word, translation, art] of cards) {
      const item = document.createElement('li')
      const card = document.createElement('button')
      card.type = 'button'
      card.className = 'vocabulary-card'
      card.setAttribute('aria-label', 'Escuchar ' + word)
      const visual = document.createElement('span')
      visual.className = 'vocabulary-picture'
      visual.setAttribute('aria-hidden', 'true')
      if (typeof art === 'number') {
        const tile = document.createElement('span')
        tile.className = 'vocabulary-tile'
        tile.style.setProperty('--col', (art % 4) * 100 / 3 + '%')
        tile.style.setProperty('--row', Math.floor(art / 4) * 50 + '%')
        visual.append(tile)
      } else if (!['in', 'on', 'under', 'next-to', 'between'].includes(art)) {
        visual.classList.add('vocabulary-emoji')
        visual.textContent = art ?? '🔤'
      } else {
        visual.classList.add('vocabulary-position')
        visual.dataset.position = art
        for (const name of ['box', 'ball']) {
          const shape = document.createElement('span')
          shape.className = 'vocabulary-' + name
          visual.append(shape)
        }
      }
      const english = document.createElement('strong')
      english.lang = 'en-GB'
      english.textContent = word
      const spanish = document.createElement('small')
      spanish.textContent = translation
      const listen = document.createElement('span')
      listen.className = 'vocabulary-listen'
      listen.setAttribute('aria-hidden', 'true')
      listen.textContent = '▶ Escuchar'
      card.append(visual, english, spanish, listen)
      card.addEventListener('click', async () => {
        if (!soundOn) {
          status.textContent = 'Activa Sonido para oír la pronunciación.'
          return
        }
        status.textContent = ''
        try {
          await playEnglishAudio(word.toUpperCase())
        } catch {
          status.textContent = 'No se pudo reproducir el audio. Prueba de nuevo.'
        }
      })
      item.append(card)
      list.append(item)
    }
    body.append(heading, list)
  }
}
