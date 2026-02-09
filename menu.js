import {
  globalVariables,
  clearScreen,
  clearCounters,
  startGame,
  arraySetInterval,
  arraySetTimeOut,
} from "./index.js";

import {
  menu1Sound,
  menu2Sound,
  menu3Sound,
  clockSound,
  shakingBubbleSound,
  explosionSound,
} from "./options.js";

const divGame = document.getElementById("game");
const menuScreen = document.getElementById("menu-screen");
const optionsScreen = document.getElementById("options-screen");
const howToPlayScreen = document.getElementById("how-to-play-screen");
const gameName = document.getElementById("game-name");
const resultGameScreen = document.getElementById("result-game-screen");

const newGameBtn = document.getElementById("new-game-btn");
const continueBtn = document.getElementById("continue-btn");
const optionsBtn = document.getElementById("options-btn");
const backFromEndGameBtn = document.getElementById("back-from-end-game-btn");
const howToPlayBtn = document.getElementById("how-to-play-btn");
const backFromOptionsBtn = document.getElementById("back-from-options-btn");
const backFromHowToPlayBtn = document.getElementById(
  "back-from-how-to-play-btn"
);
const pauseGameBtn = document.getElementById("pause-game-btn");
const gameDifficulty = document.getElementById("game-difficulty");

// function openOptions() {
//   if (gameOver == false) {
//     console.log("gameOver == false");
//     gameDifficulty.style.display = "none";
//   } else {
//     gameDifficulty.style.display = "flex";
//   }

//   menuScreen.classList.remove("appear");
//   menuScreen.classList.add("disappear");
//   setTimeout(() => {
//     optionsScreen.classList.remove("disappear");
//     optionsScreen.classList.add("appear");
//   }, 900);
// }

// function openMenu(hideScreen) {
//   if (hideScreen) {
//     hideScreen.classList.remove("appear");
//     hideScreen.classList.add("disappear");
//   }
//   setTimeout(() => {
//     menuScreen.classList.remove("disappear");
//     menuScreen.classList.add("appear");
//   }, 900);
// }

// function openHowToPlay() {
//   menuScreen.classList.remove("appear");
//   menuScreen.classList.add("disappear");
//   setTimeout(() => {
//     howToPlayScreen.classList.remove("disappear");
//     howToPlayScreen.classList.add("appear");
//   }, 900);
// }

function hideUnhideScreens(hideScreen, unhideScreen) {
  if (hideScreen != 0) {
    hideScreen.classList.remove("appear");
    hideScreen.classList.add("disappear");

    setTimeout(() => {
      hideScreen.style.display = "none";
    }, 750);

    if (unhideScreen != 0) {
      setTimeout(() => {
        unhideScreen.style.display = "flex";
        setTimeout(() => {
          unhideScreen.classList.remove("disappear");
          unhideScreen.classList.add("appear");
        }, 100);
      }, 800);
    }
  } else {
    unhideScreen.style.display = "flex";
    setTimeout(() => {
      unhideScreen.classList.remove("disappear");
      unhideScreen.classList.add("appear");
    }, 100);
  }
}

function hideGameName() {
  gameName.classList.remove("appear-top");
  gameName.classList.add("disappear-top");

  setTimeout(() => {
    gameName.style.display = "none";
  }, 800);
}

function unhideGameName() {
  gameName.style.display = "flex";

  setTimeout(() => {
    gameName.classList.remove("disappear-top");
    gameName.classList.add("appear-top");
  }, 100);
}

function hideUnhideButtons(hideButtons, time) {
  setTimeout(() => {
    document.querySelectorAll(".hide").forEach((button) => {
      button.classList.remove("hide");
    });

    if (hideButtons.length > 0) {
      hideButtons.forEach((button) => {
        button.parentNode.classList.add("hide");
        // button.classList.add("hide");
      });
    }
  }, time || 0);
}

function hideResultGameScreen() {
  resultGameScreen.classList.remove("appear-top");
  resultGameScreen.classList.add("disappear-top");

  setTimeout(() => {
    resultGameScreen.style.display = "none";
  }, 800);
}

function unhideResultGameScreen() {
  resultGameScreen.style.display = "flex";

  setTimeout(() => {
    resultGameScreen.classList.remove("disappear-top");
    resultGameScreen.classList.add("appear-top");
  }, 100);
}

function pauseUnpauseElements() {
  const littleBubbleCenter = document.querySelectorAll(".little-bubble-center");
  const littleBubbleLeft = document.querySelectorAll(".little-bubble-left");
  const littleBubbleRight = document.querySelectorAll(".little-bubble-right");
  const countTime = document.querySelectorAll(".count-time");
  const countTimeLeftBubble = document.querySelectorAll(
    ".count-time-left-bubble"
  );
  const countTimeCenterBubble = document.querySelectorAll(
    ".count-time-center-bubble"
  );
  const countTimeRightBubble = document.querySelectorAll(
    ".count-time-right-bubble"
  );
  const wheelerOneLap = document.querySelectorAll(".wheeler-one-lap");
  const wheelerTwoLaps = document.querySelectorAll(".wheeler-two-laps");
  const beforeExplosion = document.querySelectorAll(".before-explosion");
  const yellowExplosion = document.querySelectorAll(".yellow-explosion");

  const animationsCss = [
    littleBubbleCenter,
    littleBubbleLeft,
    littleBubbleRight,
    countTime,
    countTimeLeftBubble,
    countTimeCenterBubble,
    countTimeRightBubble,
    wheelerOneLap,
    wheelerTwoLaps,
    beforeExplosion,
    yellowExplosion,
  ];

  if (globalVariables.gamePaused == true) {
    pauseElements(animationsCss);
  } else {
    unpauseElements(animationsCss);
  }
}

function pauseElements(animationsCss) {
  clockSound.pause();
  shakingBubbleSound.pause();
  explosionSound.pause();
  animationsCss.forEach((el) => {
    if (el) {
      el.forEach((animation) => {
        if (animation) {
          animation.style.animationPlayState = "paused";
        }
      });
    }
  });
  console.log(arraySetInterval);
  arraySetInterval.forEach((setIntervalElement) => {
    setIntervalElement.pauseGame();
  });

  console.log(arraySetTimeOut);
  arraySetTimeOut.forEach((setTimeOutElement) => {
    setTimeOutElement.pauseGame();
  });
}

function unpauseElements(animationsCss) {
  if (
    (clockSound.currentTime > 0) &
    (clockSound.currentTime < clockSound.duration)
  ) {
    clockSound.play();
  }
  if (
    (shakingBubbleSound.currentTime > 0) &
    (shakingBubbleSound.currentTime < shakingBubbleSound.duration)
  ) {
    shakingBubbleSound.play();
  }
  if (
    (explosionSound.currentTime > 0) &
    (explosionSound.currentTime < explosionSound.duration)
  ) {
    explosionSound.play();
  }

  animationsCss.forEach((el) => {
    if (el) {
      el.forEach((animation) => {
        if (animation) {
          animation.style.animationPlayState = "running";
        }
      });
    }
  });

  arraySetInterval.forEach((setIntervalElement) => {
    setIntervalElement.resumeGame();
  });

  arraySetTimeOut.forEach((setTimeOutElement) => {
    setTimeOutElement.resumeGame();
  });
}

function pauseGame() {
  menu2Sound.play();
  globalVariables.gamePaused = true;
  pauseUnpauseElements();

  divGame.style.zIndex = 1;
  pauseGameBtn.style.display = "none";
  let hideButtons = [];
  hideUnhideButtons(hideButtons);

  menuScreen.style.display = "flex";
  setTimeout(() => {
    if (globalVariables.gamePaused) {
      menuScreen.classList.remove("disappear");
      menuScreen.classList.add("appear");
    }
  }, 100);
}

function unpauseGame() {
  menu2Sound.play();
  globalVariables.gamePaused = false;
  pauseUnpauseElements();

  divGame.style.zIndex = 3;
  pauseGameBtn.style.display = "flex";

  menuScreen.classList.remove("appear");
  menuScreen.classList.add("disappear");
  setTimeout(() => {
    if (!globalVariables.gamePaused && !globalVariables.gameOver) {
      menuScreen.style.display = "none";
    }
  }, 800);
}

function disableEscapeKey() {
  document.removeEventListener("keydown", escapeKey);
}

function activateEscapeKey() {
  document.removeEventListener("keydown", escapeKey);
  document.addEventListener("keydown", escapeKey);
}

newGameBtn.addEventListener("click", () => {
  clearScreen();
  clearCounters();
  globalVariables.gameOver = true;
  menu1Sound.play();
  startGame();
});
// optionsBtn.addEventListener("click", openOptions);
// howToPlayBtn.addEventListener("click", openHowToPlay);
// backFromOptionsBtn.addEventListener("click", () => {
//   openMenu(optionsScreen);
// });
// backFromHowToPlayBtn.addEventListener("click", () => {
//   openMenu(howToPlayScreen);
// });

continueBtn.addEventListener("click", () => {
  unpauseGame();
});

optionsBtn.addEventListener("click", () => {
  menu2Sound.play();
  disableEscapeKey();
  if (globalVariables.gameOver == false) {
    console.log("gameOver == false");
    gameDifficulty.style.display = "none";
  } else {
    gameDifficulty.style.display = "flex";
  }
  hideUnhideScreens(menuScreen, optionsScreen);
});

backFromEndGameBtn.addEventListener("click", () => {
  menu3Sound.play();
  clearScreen();

  let hideButtons = [continueBtn, backFromEndGameBtn];
  hideUnhideButtons(hideButtons, 800);
  globalVariables.gameOver = true;
  hideUnhideScreens(menuScreen, menuScreen);
  hideResultGameScreen();
  setTimeout(() => {
    unhideGameName();
  }, 800);
});
// menuBtn.addEventListener("click");
howToPlayBtn.addEventListener("click", () => {
  menu2Sound.play();
  disableEscapeKey();
  hideUnhideScreens(menuScreen, howToPlayScreen);
});

backFromOptionsBtn.addEventListener("click", () => {
  menu3Sound.play();
  activateEscapeKey();
  hideUnhideScreens(optionsScreen, menuScreen);
});
backFromHowToPlayBtn.addEventListener("click", () => {
  menu3Sound.play();
  activateEscapeKey();
  hideUnhideScreens(howToPlayScreen, menuScreen);
});
pauseGameBtn.addEventListener("click", () => {
  pauseGame();
});

function escapeKey(ev) {
  if (globalVariables.gameOver == false) {
    if (ev.key == "Escape") {
      if (globalVariables.gamePaused == false) {
        pauseGame();
      } else {
        unpauseGame();
      }

      console.log(globalVariables.gamePaused);
    }
  }
}

document.addEventListener("keydown", escapeKey);

export {
  hideUnhideScreens,
  hideGameName,
  unhideGameName,
  hideUnhideButtons,
  hideResultGameScreen,
  unhideResultGameScreen,
};
