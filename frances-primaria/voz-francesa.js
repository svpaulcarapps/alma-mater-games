// Voz francesa del navegador. Mantiene los nombres que usa el motor común de Alma Mater Games.
function stopEnglishAudio() {
  window.speechSynthesis?.cancel();
}
function playEnglishAudio(text) {
  const synth = window.speechSynthesis;
  if (!synth) return Promise.reject(new Error('Voz no disponible'));
  stopEnglishAudio();
  return new Promise((resolve, reject) => {
    const utterance = new SpeechSynthesisUtterance(text.length > 2 && text === text.toUpperCase() ? text.toLowerCase() : text);
    utterance.lang = 'fr-FR';
    utterance.rate = 0.9;
    const voices = synth.getVoices();
    const voice = voices.find(v => v.lang === 'fr-FR') ?? voices.find(v => v.lang.startsWith('fr'));
    if (voice) utterance.voice = voice;
    utterance.onend = resolve;
    utterance.onerror = event => event.error === 'interrupted' || event.error === 'canceled' ? resolve() : reject(new Error(event.error));
    synth.speak(utterance);
  });
}
