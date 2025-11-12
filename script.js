let speech = new SpeechSynthesisUtterance();
let voices = [];

let voicesSelect = document.querySelector("select");

window.speechSynthesis.onvoiceschanged = () => {
  voices = window.speechSynthesis.getVoices();
  speech.voice = voices[0];

voices.forEach((voice, i) => (voicesSelect.options[i] = new Option(voice.name, i)));



};


voicesSelect.addEventListener("change", () => {
  speech.voice = voices[voicesSelect.value];
});





document.querySelector("button").addEventListener("click", () => {
  let text = document.querySelector("textarea").value;
  speech.text = text;
  speech.volume = 1;
  speech.rate = 1;
  speech.pitch = 1;
  window.speechSynthesis.speak(speech);
});
