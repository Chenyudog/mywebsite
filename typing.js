const output = document.querySelector("#typed");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const words = ["强化学习", "VLA", "具身智能", "人形机器人"];

let timer;
let wordIndex = 0;
let length = 0;
let deleting = false;

function tick() {
  const word = words[wordIndex];
  length += deleting ? -1 : 1;
  output.textContent = word.slice(0, length);

  let delay = deleting ? 95 : 175;
  if (length === word.length) {
    deleting = true;
    delay = 1450;
  } else if (length === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    delay = 430;
  }

  timer = window.setTimeout(tick, delay);
}

function resetTyping() {
  window.clearTimeout(timer);
  wordIndex = 0;
  length = 0;
  deleting = false;
  output.textContent = reducedMotion.matches ? words[0] : "";

  if (!reducedMotion.matches) {
    timer = window.setTimeout(tick, 600);
  }
}

reducedMotion.addEventListener("change", resetTyping);
resetTyping();
