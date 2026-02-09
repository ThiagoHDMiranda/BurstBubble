import {
  hideUnhideScreens,
  hideGameName,
  hideUnhideButtons,
  hideResultGameScreen,
  unhideResultGameScreen,
} from "./menu.js";
import {
  gameOverSound,
  difficulty,
  clockSound,
  explosionSound,
} from "./options.js";
import { SetInterval } from "./setInterval.js";
import { Bubble } from "./bubble.js";

// const body = document.getElementById("body");
// const divScreen = document.getElementById("screen");
// const divMenu = document.getElementById("menu");
const divGame = document.getElementById("game");
const menuScreen = document.getElementById("menu-screen");
const optionsScreen = document.getElementById("options-screen");
const howToPlayScreen = document.getElementById("how-to-play-screen");
const resultGame = document.getElementById("result-game");

// const gameName = document.getElementById("game-name");
// const newGameBtn = document.getElementById("new-game-btn");
const continueBtn = document.getElementById("continue-btn");
// const optionsBtn = document.getElementById("options-btn");
// const backFromEndGameBtn = document.getElementById("back-from-end-game-btn");
// const menuBtn = document.getElementById("menu-btn");
// const howToPlayBtn = document.getElementById("how-to-play-btn");
// const backFromOptionsBtn = document.getElementById("back-from-options-btn");
// const backFromHowToPlayBtn = document.getElementById(
//   "back-from-how-to-play-btn"
// );
const pauseGameBtn = document.getElementById("pause-game-btn");
// const divBubblesFall = document.getElementById("bubbles-fall");

// const soundsRange = document.getElementById("sounds-range");
// const soundsPoint = document.getElementById("sounds-point");
// const soundsLabel = document.getElementById("sounds-label");
// const increaseSoundVolume = document.getElementById("increase-sound-volume");
// const decreaseSoundVolume = document.getElementById("decrease-sound-volume");

// const musicRange = document.getElementById("music-range");
// const musicPoint = document.getElementById("music-point");
// const musicLabel = document.getElementById("music-label");
// const increaseMusicVolume = document.getElementById("increase-music-volume");
// const decreaseMusicVolume = document.getElementById("decrease-music-volume");

// const gameDifficulty = document.getElementById("game-difficulty");
// const difficulties = document.querySelectorAll("#difficulty-options > span");
// const difficultyChosen = document.querySelector("#difficulty-chosen > div");

// const screenHeight = window.innerHeight * 0.7;
// const screenWidth = window.innerWidth * 0.7;

// const startScreenHeight = window.innerHeight * 0.15;
// const endScreenHeight = window.innerHeight * 0.7;
// const startScreenWidth = window.innerWidth * 0.15;
// const endScreenWidth = window.innerWidth * 0.7;

let arraySetInterval = [];
let arraySetTimeOut = [];

// soundsPoint.style.left = soundsRange.clientWidth * 0.8 + "px";
// musicPoint.style.left = musicRange.clientWidth * 0.8 + "px";

// difficultyChosen.style.width =
//   difficulties[1].clientWidth + difficulties[1].clientLeft + "px";
// difficultyChosen.style.left =
//   difficulties[0].clientWidth + difficulties[0].clientLeft + 1 + "px";

// const outOfScreen = window.innerHeight * 0.85;

// optionsScreen.style.top = "101%";

// divScreen.style.height = screenHeight + "px";
// divScreen.style.width = screenWidth + "px";

// divMenu.style.height = screenHeight;
// divMenu.style.width = screenWidth;
// divGame.style.height = screenHeight;
// divGame.style.width = screenWidth;
// divBubblesFall.style.height = screenWidth;
// divBubblesFall.style.width = screenWidth;

const globalVariables = {
  gameOver: true,
  nBubble: 0,
  gamePaused: false,
  frozenBubbles: false,
  playerPoints: 0,
  bubbles: [],
};
// let playerPoints;
// let gamePaused = false;
// let frozenBubbles = false;
// let gameOver = true;

// let bubbles = [];
// let nBubble;

window.onload = () => {
  optionsScreen.style.display = "none";
  howToPlayScreen.style.display = "none";

  // gameSong.play().catch((err) => {
  //   console.log("Autoplay bloqueado: " + err);
  // });
};

let normalBubblesInfo = [
  {
    size: 80,
    points: 10,
    velocity: 3,
    color: "rgb(255,255,255,0.5)",
    specialBubble: false,
  },
  {
    size: 70,
    points: 20,
    velocity: 3.8,
    color: "rgb(255,0,0,0.5)",
    specialBubble: false,
  },
  {
    size: 60,
    points: 30,
    velocity: 4.6,
    color: "rgb(0,255,0,0.5)",
    specialBubble: false,
  },
  {
    size: 50,
    points: 40,
    velocity: 5.2,
    color: "rgb(0,0,255,0.5)",
    specialBubble: false,
  },
  {
    size: 40,
    points: 50,
    velocity: 6,
    color: "rgb(0,255,255,0.5)",
    specialBubble: false,
  },
];

let specialBubblesInfo = [
  {
    size: 30,
    points: 0,
    velocity: 1.5,
    color: "rgb(255,255,0,0.5)",
    specialBubble: true,
  },
  {
    size: 100,
    points: 0,
    velocity: 2,
    color: "rgb(0,0,0,0.5)",
    specialBubble: true,
  },
  {
    size: 50,
    points: 0,
    velocity: 3.5,
    color: "rgb(255,0,255,0.5)",
    specialBubble: true,
  },
];

// let newNormalBubbleInterval;
// let newSpecialBubbleInterval;

function newNormalBubble(time) {
  let newNormalBubbleInterval = () => {
    const infos =
      normalBubblesInfo[Math.floor(Math.random() * normalBubblesInfo.length)];
    const newBubble = new Bubble(
      infos.size,
      infos.points,
      infos.velocity,
      infos.color,
      infos.specialBubble
    );
    globalVariables.bubbles.push(newBubble);
    globalVariables.nBubble++;
  };

  const setIntervalNormalBubble = new SetInterval(
    time,
    newNormalBubbleInterval
  );
  // setIntervalNormalBubble.startTimer();
  arraySetInterval.push(setIntervalNormalBubble);
  setIntervalNormalBubble.resumeGame();

  // newNormalBubbleInterval = setInterval(() => {
  //   if (!gamePaused) {
  //     const infos =
  //       normalBubblesInfo[Math.floor(Math.random() * normalBubblesInfo.length)];
  //     const newBubble = new Bubble(
  //       infos.size,
  //       infos.points,
  //       infos.velocity,
  //       infos.color,
  //       infos.specialBubble
  //     );
  //     bubbles.push(newBubble);
  //     nBubble++;
  //   }
  // }, time);
}

function newSpecialBubble() {
  let newSpecialBubbleInterval = () => {
    // const infos = specialBubblesInfo[0];
    const infos =
      specialBubblesInfo[Math.floor(Math.random() * specialBubblesInfo.length)];
    const newBubble = new Bubble(
      infos.size,
      infos.points,
      infos.velocity,
      infos.color,
      infos.specialBubble
    );
    globalVariables.bubbles.push(newBubble);
    globalVariables.nBubble++;
  };

  const setIntervalSpecialBubble = new SetInterval(
    15000,
    newSpecialBubbleInterval
  );
  // setIntervalNormalBubble.startTimer();
  arraySetInterval.push(setIntervalSpecialBubble);
  setIntervalSpecialBubble.resumeGame();
  // setIntervalSpecialBubble.timerController();

  // newSpecialBubbleInterval = setInterval(() => {
  //   if (!gamePaused) {
  //     const infos = specialBubblesInfo[2];
  //     // specialBubblesInfo[
  //     //   Math.floor(Math.random() * specialBubblesInfo.length)
  //     // ];
  //     const newBubble = new Bubble(
  //       infos.size,
  //       infos.points,
  //       infos.velocity,
  //       infos.color,
  //       infos.specialBubble
  //     );
  //     bubbles.push(newBubble);
  //     nBubble++;
  //   }
  // }, 15000);
}

function clearScreen() {
  globalVariables.bubbles.forEach((item) => {
    // item.clicked = true;
    item.bubble.isBurst = true;
    item.newBubble.remove();
  });

  const littleBubbles = document.querySelectorAll(".little-bubble");
  const clockBubbles = document.querySelectorAll(".clock");

  littleBubbles.forEach((el) => {
    el.remove();
  });

  clockBubbles.forEach((el) => {
    el.remove();
  });

  globalVariables.bubbles = [];
  globalVariables.nBubble = 0;
}

function startGame() {
  console.log("Novo jogo");
  clockSound.currentTime = 0;
  explosionSound.currentTime = 0;
  hideUnhideScreens(menuScreen, 0);
  hideResultGameScreen();
  hideGameName();

  divGame.style.zIndex = 3;

  // console.log("Bubbles:");
  // console.log(globalVariables.bubbles);
  globalVariables.gameOver = false;
  // clearCounters();
  // clearScreen();
  globalVariables.gamePaused = false;
  globalVariables.frozenBubbles = false;
  globalVariables.playerPoints = 0;

  newNormalBubble(difficulty);
  newSpecialBubble();
  pauseGameBtn.style.display = "flex";
}

function clearCounters() {
  arraySetInterval.forEach((setIntervalElement) => {
    setIntervalElement.pauseGame();
  });
  arraySetTimeOut.forEach((setTimeOutElement) => {
    setTimeOutElement.pauseGame();
  });
  arraySetInterval = [];
  arraySetTimeOut = [];
}

function calculatePoints() {
  resultGame.innerHTML = `Your points: ${globalVariables.playerPoints}`;
}

function endGame() {
  gameOverSound.play();
  calculatePoints();
  console.log("playerPoints:");
  console.log(globalVariables.playerPoints);
  // console.log("arraySetTimeOut:");
  // console.log(arraySetTimeOut);
  clearCounters();
  divGame.style.zIndex = 1;
  let hideButtons = [continueBtn];
  hideUnhideButtons(hideButtons);

  hideUnhideScreens(0, menuScreen);
  unhideResultGameScreen();

  console.log(divGame.children);
  globalVariables.gameOver = true;
  // clearInterval(newNormalBubbleInterval);
  // clearInterval(newSpecialBubbleInterval);
  // bubbles.forEach((item) => {
  //   clearInterval(item.dropBubble);
  //   clearInterval(item.bubble.grenadeMove);
  //   clearInterval(item.bubble.stopBubble);
  // });
  pauseGameBtn.style.display = "none";
  console.log("Acabou");
}

export {
  globalVariables,
  clearScreen,
  clearCounters,
  startGame,
  endGame,
  arraySetTimeOut,
  arraySetInterval,
};
