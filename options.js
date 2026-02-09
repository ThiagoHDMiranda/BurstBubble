const soundsRange = document.getElementById("sounds-range");
const soundsPoint = document.getElementById("sounds-point");
const soundsLabel = document.getElementById("sounds-label");
const increaseSoundVolume = document.getElementById("increase-sound-volume");
const decreaseSoundVolume = document.getElementById("decrease-sound-volume");

const musicRange = document.getElementById("music-range");
const musicPoint = document.getElementById("music-point");
const musicLabel = document.getElementById("music-label");
const increaseMusicVolume = document.getElementById("increase-music-volume");
const decreaseMusicVolume = document.getElementById("decrease-music-volume");

// const gameDifficulty = document.getElementById("game-difficulty");
const difficulties = document.querySelectorAll("#difficulty-options > span");
const difficultyChosen = document.querySelector("#difficulty-chosen > div");

soundsPoint.style.left = soundsRange.clientWidth * 0.8 + "px";
musicPoint.style.left = musicRange.clientWidth * 0.8 + "px";

difficultyChosen.style.width =
  difficulties[1].clientWidth + difficulties[1].clientLeft + "px";
difficultyChosen.style.left =
  difficulties[0].clientWidth + difficulties[0].clientLeft + 1 + "px";

let gameSong = new Audio("./Audio/gameSong.mp3");
let burstSound = new Audio("./Audio/burst.mp3");
let burstBlackBubbleSound = new Audio("./Audio/burstBlackBubble.mp3");
let menu1Sound = new Audio("./Audio/menu1.mp3");
let menu2Sound = new Audio("./Audio/menu2.mp3");
let menu3Sound = new Audio("./Audio/menu3.mp3");
let clockSound = new Audio("./Audio/clock.mp3");
let shakingBubbleSound = new Audio("./Audio/shakingBubble.mp3");
let explosionSound = new Audio("./Audio/explosion.mp3");
let changeDifficultySound = new Audio("./Audio/changeDifficulty.mp3");
let gameOverSound = new Audio("./Audio/gameOver.mp3");

const gameDifficulties = [4000, 3000, 1000, 500];
let difficulty = 3000;

function applyVolume(label, volume) {
  if (label.id == "sounds-label") {
    burstSound.volume = volume;
    burstBlackBubbleSound.volume = volume;
    menu1Sound.volume = volume;
    menu2Sound.volume = volume;
    menu3Sound.volume = volume;
    clockSound.volume = volume;
    shakingBubbleSound.volume = volume;
    explosionSound.volume = volume;
    changeDifficultySound.volume = volume;
    gameOverSound.volume = volume;
  } else {
    gameSong.volume = volume;
  }
  changeDifficultySound.play();
}

function changeVolume(evOffsetX, rangeWidth, label, point) {
  const labelTxt = Math.round((evOffsetX / rangeWidth) * 10);
  const currentSound = (rangeWidth / 10) * labelTxt;

  label.textContent = labelTxt;
  point.style.left = currentSound + "px";

  let volume = labelTxt / 10;

  applyVolume(label, volume);
}

function changeSoundsVolume(ev) {
  if (ev.target.id == "sounds-range") {
    changeVolume(ev.offsetX, soundsRange.clientWidth, soundsLabel, soundsPoint);
  }
}

function changeMusicVolume(ev) {
  if (ev.target.id == "music-range") {
    changeVolume(ev.offsetX, musicRange.clientWidth, musicLabel, musicPoint);
  }
}

function increaseVolumeCount(range, label, point) {
  let volumeValue = Number(label.textContent);

  if (!(volumeValue >= 10)) {
    volumeValue++;
    label.textContent = volumeValue;
    point.style.left = (range.clientWidth / 10) * volumeValue + "px";
  }
  let volume = volumeValue / 10;
  applyVolume(label, volume);
}

function increaseSoundVolumeCount() {
  increaseVolumeCount(soundsRange, soundsLabel, soundsPoint);
}

function increaseMusicVolumeCount() {
  increaseVolumeCount(musicRange, musicLabel, musicPoint);
}

function decreaseVolumeCount(range, label, point) {
  let volumeValue = Number(label.textContent);

  if (!(volumeValue <= 0)) {
    volumeValue--;
    label.textContent = volumeValue;
    point.style.left = (range.clientWidth / 10) * volumeValue + "px";
  }

  let volume = volumeValue / 10;
  applyVolume(label, volume);
}

function decreaseSoundVolumeCount() {
  decreaseVolumeCount(soundsRange, soundsLabel, soundsPoint);
}

function decreaseMusicVolumeCount() {
  decreaseVolumeCount(musicRange, musicLabel, musicPoint);
}
const tst = document.getElementById("tst");
// let qtd = 0;
function chooseDifficulty(ev, index) {
  // qtd += 1;

  let difficultyChosenLeft = 1;

  for (let i = 0; i < index; i++) {
    difficultyChosenLeft +=
      difficulties[i].clientWidth + difficulties[i].clientLeft;
  }

  difficultyChosen.style.width =
    ev.target.clientWidth + ev.target.clientLeft + "px";
  difficultyChosen.style.left = difficultyChosenLeft + "px";

  difficulty = gameDifficulties[index];
  tst.innerHTML = difficultyChosen.style.left;
}

soundsRange.addEventListener("mousedown", changeSoundsVolume);
musicRange.addEventListener("mousedown", changeMusicVolume);
increaseSoundVolume.addEventListener("mousedown", increaseSoundVolumeCount);
decreaseSoundVolume.addEventListener("mousedown", decreaseSoundVolumeCount);
increaseMusicVolume.addEventListener("mousedown", increaseMusicVolumeCount);
decreaseMusicVolume.addEventListener("mousedown", decreaseMusicVolumeCount);
difficulties.forEach((element, index) => {
  element.addEventListener("mousedown", (ev) => {
    changeDifficultySound.play();
    chooseDifficulty(ev, index);
  });
});

export {
  gameSong,
  menu1Sound,
  menu2Sound,
  menu3Sound,
  burstSound,
  burstBlackBubbleSound,
  clockSound,
  shakingBubbleSound,
  explosionSound,
  gameOverSound,
  difficulty,
};
