// JARVIS iPhone PWA
// Set this to your own HTTPS backend URL when you have one.
// The backend should accept POST { "message": "..." } and return { "reply": "..." }.
const AI_ENDPOINT = "";
const responseEl = document.getElementById("response");
const logEl = document.getElementById("log");
const micBtn = document.getElementById("mic");
const micState = document.getElementById("micstate");
const wave = document.getElementById("wave");
let lastReply = "Good day. I'm ready when you are.";
let recognition = null;

function addLog(who, text) {
  const row = document.createElement("div"); row.className = "msg";
  const b = document.createElement("b"); b.textContent = who + ": ";
  row.append(b, document.createTextNode(text)); logEl.append(row); logEl.scrollTop = logEl.scrollHeight;
}
function say(text) {
  lastReply = text; responseEl.textContent = text;
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-GB"; utterance.rate = 0.96; utterance.pitch = 0.88;
  const voices = speechSynthesis.getVoices();
  const male = voices.find(v => /male|daniel|alex|fred|lee|oliver/i.test(v.name));
  if (male) utterance.voice = male;
  speechSynthesis.speak(utterance);
}
async function ask(message) {
  const clean = message.trim(); if (!clean) return;
  addLog("YOU", clean); responseEl.textContent = "Processing your request…";
  if (!AI_ENDPOINT) {
    const reply = "I'm listening. My voice interface is working, but my AI brain has not been connected yet. Add a secure AI backend URL to app.js to enable intelligent answers.";
    addLog("JARVIS", reply); say(reply); return;
  }
  try {
    const res = await fetch(AI_ENDPOINT, {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:clean})});
    if (!res.ok) throw new Error("Request failed");
    const data = await res.json(); const reply = data.reply || "I couldn't interpret the response.";
    addLog("JARVIS", reply); say(reply);
  } catch(e) {
    const reply = "I couldn't reach my AI service. Please check your connection or backend setup.";
    addLog("JARVIS", reply); say(reply);
  }
}
document.getElementById("chat").addEventListener("submit", e => {
  e.preventDefault(); const input = document.getElementById("prompt"); ask(input.value); input.value = "";
});
document.getElementById("speak").addEventListener("click", () => say(lastReply));
document.getElementById("clear").addEventListener("click", () => { logEl.textContent = ""; say("Conversation cleared. I'm ready."); });
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  recognition = new SpeechRecognition(); recognition.lang = "en-US"; recognition.interimResults = false; recognition.maxAlternatives = 1;
  recognition.onstart = () => {micState.textContent = "Listening…"; wave.classList.add("active"); micBtn.textContent = "⏺";};
  recognition.onend = () => {micState.textContent = "Tap microphone to speak"; wave.classList.remove("active"); micBtn.textContent = "🎙";};
  recognition.onerror = () => {micState.textContent = "Voice input unavailable — type your message below";};
  recognition.onresult = e => ask(e.results[0][0].transcript);
  micBtn.addEventListener("click", () => { try { recognition.start(); } catch(e) { recognition.stop(); } });
} else {
  micBtn.addEventListener("click", () => {micState.textContent = "This Safari version doesn't expose speech recognition. Use iPhone keyboard dictation, then tap Send."; document.getElementById("prompt").focus();});
}
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
