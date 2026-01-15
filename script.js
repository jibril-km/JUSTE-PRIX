const range = document.getElementById("range");
const valEl = document.getElementById("val");
const triesEl = document.getElementById("tries");
const bestEl = document.getElementById("best");
const newBtn = document.getElementById("new");
const guessBtn = document.getElementById("guess");
const msgEl = document.getElementById("msg");
const histEl = document.getElementById("hist");
const heat = document.getElementById("heat");

let secret = 0;
let tries = 0;
let over = false;

function loadBest(){
  const b = localStorage.getItem("jpBest");
  bestEl.textContent = b ? `${b} essais` : "—";
}
function saveBest(){
  const b = localStorage.getItem("jpBest");
  if (!b || tries < Number(b)) localStorage.setItem("jpBest", String(tries));
  loadBest();
}

function reset(){
  secret = Math.floor(Math.random()*100) + 1;
  tries = 0;
  over = false;
  triesEl.textContent = "0";
  msgEl.textContent = "Choisis une valeur et clique Deviner 🙂";
  histEl.innerHTML = "";
  heat.style.width = "0%";
  range.value = "50";
  valEl.textContent = "50";
  guessBtn.disabled = false;
}
function addHist(n, hint){
  const t = document.createElement("div");
  t.className = "tag";
  t.textContent = `${n} → ${hint}`;
  histEl.prepend(t);
}
function updateHeat(dist){
  // dist 0..99 => pourcentage "chaud"
  const pct = Math.max(0, 100 - (dist * 100 / 99));
  heat.style.width = `${pct.toFixed(0)}%`;
}

range.addEventListener("input", ()=> valEl.textContent = range.value);

guessBtn.addEventListener("click", ()=>{
  if (over) return;
  const n = Number(range.value);
  tries++;
  triesEl.textContent = String(tries);

  const dist = Math.abs(secret - n);
  updateHeat(dist);

  if (n === secret){
    msgEl.textContent = `🎉 Gagné ! C’était ${secret}.`;
    addHist(n, "✅ EXACT");
    over = true;
    guessBtn.disabled = true;
    saveBest();
    return;
  }

  const hint = n < secret ? "⬆️ plus" : "⬇️ moins";
  msgEl.textContent = `Indice : ${hint} (distance ~ ${dist})`;
  addHist(n, hint);
});

newBtn.addEventListener("click", reset);
loadBest();
reset();
