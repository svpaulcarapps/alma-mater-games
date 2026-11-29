const englishWordTools = (() => {
  const alphabet = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  const wordBanks = {
    1: [
      ['PARROT', 'A colourful bird that can copy sounds.'],
      ['SNAKE', 'A long animal with no legs.'],
      ['ZEBRA', 'An animal with black and white stripes.'],
      ['TIGER', 'A big cat with orange fur and dark stripes.'],
      ['ELEPHANT', 'A large animal with a trunk.'],
      ['TURTLE', 'An animal with a hard shell.'],
      ['MONKEY', 'An animal that often climbs trees.'],
      ['PENGUIN', 'A bird that swims and cannot fly.']
    ],
    2: [
      ['BED', 'You sleep on it.'],
      ['RUG', 'It is on the floor and feels soft.'],
      ['GUITAR', 'You play music on its strings.'],
      ['CLOCK', 'It tells you the time.'],
      ['PILLOW', 'You rest your head on it.'],
      ['LAMP', 'You turn it on when it is dark.'],
      ['SPEAKER', 'You can hear music coming from it.'],
      ['WARDROBE', 'You hang your clothes inside it.']
    ]
  };
  const lastWord = new Map();
  const modes = [['explore', 'Listen'], ['order', 'Put in order'], ['missing', 'Missing letter']];

  function element(tag, text, className) {
    const item = document.createElement(tag);
    if (text) item.textContent = text;
    if (className) item.className = className;
    return item;
  }
  function control(label, action, className) {
    const item = element('button', label, className);
    item.type = 'button';
    item.addEventListener('click', action);
    return item;
  }
  function shuffled(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function say(text, status) {
    if (typeof soundOn !== 'undefined' && !soundOn) {
      status.textContent = 'Activa Sonido para escuchar.';
      return;
    }
    if (!('speechSynthesis' in window)) {
      status.textContent = 'Audio is unavailable in this browser.';
      return;
    }
    speechSynthesis.cancel();
    const message = new SpeechSynthesisUtterance(text);
    message.lang = 'en-GB';
    message.rate = 0.82;
    speechSynthesis.speak(message);
  }
  function tile(letter, action) {
    const item = control(letter, action, 'english-letter');
    item.dataset.colour = String(alphabet.indexOf(letter) % 5);
    return item;
  }
  function liveStatus() {
    const status = element('p', '', 'english-word-status');
    status.setAttribute('role', 'status');
    return status;
  }

  function hangman(host, unit = 1) {
    const bank = wordBanks[unit] ?? wordBanks[1];
    function play() {
      const [word, clue] = shuffled(bank.filter(([candidate]) => candidate !== lastWord.get(unit)))[0];
      lastWord.set(unit, word);
      const guesses = new Set();
      const tiles = element('div', '', 'english-word-display');
      const keys = element('div', '', 'english-letter-grid');
      const petals = element('div', '', 'english-petals');
      petals.setAttribute('aria-hidden', 'true');
      const status = liveStatus();
      let misses = 0;
      let won = false;

      function update() {
        const finished = won || misses === 6;
        const visible = [...word].map(letter => finished || guesses.has(letter) ? letter : '＿');
        tiles.textContent = visible.join(' ');
        tiles.setAttribute('aria-label', visible.map(letter => letter === '＿' ? 'blank' : letter).join(', '));
        petals.textContent = Array.from({length:6}, (_, index) => index < misses ? '·' : '✿').join(' ');
        if (finished) {
          status.textContent = won ? 'Well done! The word is ' + word + '.' : 'The word is ' + word + '. Try another one!';
          for (const key of keys.children) key.disabled = true;
          const hear = control('Hear the word', () => say(word, status));
          board.append(hear, control('Play again', play));
          hear.focus();
        } else {
          status.textContent = (6 - misses) + ' guesses left.';
        }
      }
      const board = element('div', '', 'english-word-tools');
      board.lang = 'en-GB';
      for (const letter of alphabet) {
        const button = tile(letter, () => {
          guesses.add(letter);
          button.disabled = true;
          if (!word.includes(letter)) misses++;
          won = [...word].every(character => guesses.has(character));
          update();
        });
        keys.append(button);
      }
      board.append(element('p', 'Guess the word. Every wrong letter costs one petal.'), element('p', 'Clue · ' + clue),
        petals, tiles, keys, status);
      host.replaceChildren(board);
      update();
    }
    play();
  }

  function alphabetTiles(host) {
    const board = element('div', '', 'english-word-tools');
    board.lang = 'en-GB';
    const toolbar = element('div', '', 'english-tools-menu');
    const content = element('div');
    board.append(toolbar, content);
    host.replaceChildren(board);
    let previousStart = -1;

    function render(mode) {
      for (const choice of toolbar.children) choice.setAttribute('aria-pressed', String(choice.dataset.mode === mode));
      const keys = element('div', '', 'english-letter-grid');
      const status = liveStatus();
      if (mode === 'explore') {
        for (const letter of alphabet) keys.append(tile(letter, () => say(letter, status)));
        content.replaceChildren(element('p', 'Tap a tile to hear its English letter name.'), keys, status);
        return;
      }

      const start = shuffled(alphabet.slice(0, -3).map((_, i) => i).filter(i => i !== previousStart))[0];
      previousStart = start;
      const sequence = alphabet.slice(start, start + 4);
      const slots = element('div', '', 'english-word-display');
      const again = control('New challenge', () => render(mode));
      if (mode === 'missing') {
        const index = Math.floor(Math.random() * sequence.length);
        const missing = sequence[index];
        slots.textContent = sequence.map((letter, i) => i === index ? '＿' : letter).join(' ');
        const options = shuffled([missing, ...shuffled(alphabet.filter(letter => !sequence.includes(letter))).slice(0, 2)]);
        for (const letter of options) keys.append(tile(letter, () => {
          if (letter !== missing) {
            status.textContent = 'Try another letter.';
            return;
          }
          slots.textContent = sequence.join(' ');
          status.textContent = 'Correct! The missing letter was ' + letter + '.';
          for (const key of keys.children) key.disabled = true;
          say(letter, status);
        }));
        content.replaceChildren(element('p', 'Which letter is missing?'), slots, keys, status, again);
        return;
      }
      let next = 0;
      slots.textContent = '＿ ＿ ＿ ＿';
      for (const letter of shuffled(sequence)) {
        const button = tile(letter, () => {
          if (letter !== sequence[next]) {
            status.textContent = 'Try the letter that comes next.';
            return;
          }
          next++;
          button.disabled = true;
          slots.textContent = sequence.map((character, i) => i < next ? character : '＿').join(' ');
          status.textContent = next === sequence.length ? 'Well done! Your tiles are in order.' : 'Correct. Choose the next letter.';
          say(letter, status);
        });
        keys.append(button);
      }
      content.replaceChildren(element('p', 'Tap these four tiles in alphabetical order.'), slots, keys, status, again);
    }

    for (const [key, label] of modes) {
      const button = control(label, () => render(key));
      button.dataset.mode = key;
      toolbar.append(button);
    }
    render('explore');
  }
  return {hangman, alphabetTiles};
})();
