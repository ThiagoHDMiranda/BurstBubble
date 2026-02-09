import { globalVariables, arraySetTimeOut, arraySetInterval } from "./index.js";
import { SetTimeOut } from "./setTimeOut.js";
import { SetInterval } from "./setInterval.js";
import { Bubble } from "./bubble.js";
import {
  burstSound,
  burstBlackBubbleSound,
  clockSound,
  shakingBubbleSound,
  explosionSound,
} from "./options.js";

const divGame = document.getElementById("game");
const body = document.getElementById("body");
const screenWidth = window.innerWidth * 0.7;
const startScreenHeight = window.innerHeight * 0.15;
const startScreenWidth = window.innerWidth * 0.15;
const endScreenWidth = window.innerWidth * 0.7;

export class CreateBubble {
  constructor(size, points, color, specialBubble) {
    this.size = size;
    this.points = points;
    this.color = color;
    this.bubblePosition = -this.size * 1.5;
    this.specialBubble = specialBubble;
    this.grenadeMove;
    this.stopBubble;
    this.littleBubbleTime = 0;

    this.isBurst = false;
    this.isFrozen = false;

    // this.littleBubbleFloating;

    this.littleBubblePositionTopSide;
    this.littleBubblePositionTopCenter;
    this.littleBubblePositionLeft;
    this.littleBubblePositionRight;

    this.left = Math.random() * (endScreenWidth - this.size);
    this.arrayBorderRadius = [
      Math.random() * 20 + 40 + "% ",
      Math.random() * 20 + 40 + "% ",
      Math.random() * 20 + 40 + "% ",
      Math.random() * 20 + 40 + "%",
    ];

    this.borderRadius =
      this.arrayBorderRadius[0] +
      this.arrayBorderRadius[1] +
      this.arrayBorderRadius[2] +
      this.arrayBorderRadius[3];

    this.littleBubbleLeft = document.createElement("span");

    this.addInfosLittleBubble(this.littleBubbleLeft, "left");

    this.littleBubbleCenter = document.createElement("span");
    this.littleBubbleCenter = document.createElement("span");
    this.addInfosLittleBubble(this.littleBubbleCenter, "center");

    this.littleBubbleRight = document.createElement("span");
    this.addInfosLittleBubble(this.littleBubbleRight, "right");
  }

  addInfosLittleBubble(littleBubble, position) {
    littleBubble.classList.add("little-bubble");
    littleBubble.style.borderRadius = this.borderRadius;
    if (position == "center") {
      littleBubble.style.backgroundColor = this.color.replace(0.5, 0.3);
      littleBubble.textContent = this.points;
      littleBubble.classList.add("little-bubble-center");
    } else {
      littleBubble.style.backgroundColor = this.color;
      littleBubble.style.width = this.size / 5 + "px";
      littleBubble.style.height = this.size / 5 + "px";
      if (position == "left") {
        littleBubble.classList.add("little-bubble-left");
      } else {
        littleBubble.classList.add("little-bubble-right");
      }
    }
  }

  burstBubble(bubble) {
    const bubbleInfoPosition = bubble.getBoundingClientRect();

    this.littleBubblePositionTopSide =
      bubbleInfoPosition.y + bubbleInfoPosition.width * 0.3;
    this.littleBubblePositionTopCenter = bubbleInfoPosition.y;
    this.littleBubblePositionLeft = bubbleInfoPosition.x - this.size / 5;
    this.littleBubblePositionRight =
      bubbleInfoPosition.x + bubbleInfoPosition.width;

    this.littleBubbleLeft.style.top = this.littleBubblePositionTopSide + "px";
    this.littleBubbleLeft.style.left = this.littleBubblePositionLeft + "px";

    this.littleBubbleCenter.style.top =
      this.littleBubblePositionTopCenter + "px";
    this.littleBubbleCenter.style.left =
      bubbleInfoPosition.x + bubbleInfoPosition.width / 2 - 15 + "px";

    this.littleBubbleRight.style.top = this.littleBubblePositionTopSide + "px";
    this.littleBubbleRight.style.left = this.littleBubblePositionRight + "px";

    // this.littleBubbleRight;

    body.appendChild(this.littleBubbleLeft);
    body.appendChild(this.littleBubbleCenter);
    body.appendChild(this.littleBubbleRight);

    const removeLittleBubbles = () => {
      this.littleBubbleLeft.remove();
      this.littleBubbleCenter.remove();
      this.littleBubbleRight.remove();
      const indexRemoveLittleBubbles = arraySetTimeOut.indexOf(
        setTimeOutRemoveLittleBubbles
      );
      if (indexRemoveLittleBubbles !== -1) {
        arraySetTimeOut.splice(indexRemoveLittleBubbles, 1);
      }
    };

    const setTimeOutRemoveLittleBubbles = new SetTimeOut(
      1000,
      removeLittleBubbles
    );
    arraySetTimeOut.push(setTimeOutRemoveLittleBubbles);
    setTimeOutRemoveLittleBubbles.resumeGame();

    // removeLittleBubbles.timerController();

    // let playLittleBubbleInstructions = () => {
    //   this.littleBubbleLeft
    //   this.littleBubbleCenter
    //   this.littleBubbleRight.
    // };

    // let pauseLittleBubbleInstructions = () => {};

    // let playPauseLittleBubbles = new PlayPause(
    //   playLittleBubbleInstructions,
    //   pauseLittleBubbleInstructions
    // );

    // playPauseLittleBubbles.playPauseController();

    // setTimeout(() => {
    //   this.littleBubbleLeft.remove();
    //   this.littleBubbleCenter.remove();
    //   this.littleBubbleRight.remove();
    // }, 1000);
    // burstSound.play();
  }

  // burstBubble(bubble) {
  //   const bubbleInfoPosition = bubble.getBoundingClientRect();

  //   this.littleBubblePositionTopSide =
  //     bubbleInfoPosition.y + bubbleInfoPosition.width * 0.3;
  //   this.littleBubblePositionTopCenter = bubbleInfoPosition.y;
  //   this.littleBubblePositionLeft = bubbleInfoPosition.x - this.size / 5;
  //   this.littleBubblePositionRight =
  //     bubbleInfoPosition.x + bubbleInfoPosition.width;

  //   this.littleBubbleLeft.style.top = this.littleBubblePositionTopSide + "px";
  //   this.littleBubbleLeft.style.left = this.littleBubblePositionLeft + "px";

  //   this.littleBubbleCenter.style.top =
  //     this.littleBubblePositionTopCenter + "px";
  //   this.littleBubbleCenter.style.left =
  //     bubbleInfoPosition.x + bubbleInfoPosition.width / 2 - 15 + "px";

  //   this.littleBubbleRight.style.top = this.littleBubblePositionTopSide + "px";
  //   this.littleBubbleRight.style.left = this.littleBubblePositionRight + "px";

  //   body.appendChild(this.littleBubbleLeft);
  //   body.appendChild(this.littleBubbleCenter);
  //   body.appendChild(this.littleBubbleRight);

  //   this.littleBubblesAnimation(
  //     this.littleBubbleLeft,
  //     this.littleBubbleCenter,
  //     this.littleBubbleRight,
  //     "burst"
  //   );
  // }

  yellowBubble(bubble) {
    let direction;
    let velocityBubble = 8;
    if (Math.random() > 0.5) {
      direction = "right";
    } else {
      direction = "left";
    }

    this.grenadeMove = setInterval(() => {
      if (globalVariables.gameOver) {
        clearInterval(this.grenadeMove);
        return;
      }
      if (!globalVariables.gamePaused && !globalVariables.frozenBubbles) {
        if (direction == "left") {
          this.left -= velocityBubble;

          if (this.left <= screenWidth * 0.05) {
            this.left = screenWidth * 0.05;
            direction = "right";
          }
        } else {
          this.left += velocityBubble;
          if (this.left >= endScreenWidth - this.size - screenWidth * 0.05) {
            this.left = endScreenWidth - this.size - screenWidth * 0.05;
            direction = "left";
          }
        }

        if (
          this.left < screenWidth * 0.15 ||
          this.left > endScreenWidth - this.size - screenWidth * 0.15
        ) {
          velocityBubble = 5;
        } else {
          velocityBubble = 7;
        }

        bubble.style.left = this.left + "px";

        // if (gameOver) {
        //   clearInterval(this.grenadeMove);
        // }
      }
    }, 40);

    bubble.addEventListener("mousedown", function ev() {
      shakingBubbleSound.play();
      this.removeEventListener("mousedown", ev);
      console.log("Clicou");

      // if (gamePaused) {
      //   let gamePausedTrue = setInterval(() => {
      //     gamePaused = true;
      //   }, 20);
      //   setTimeout(() => {
      //     clearInterval(gamePausedTrue);
      //   }, 1000);
      // }

      if (globalVariables.frozenBubbles) {
        const frozenBubblesTrue = () => {
          globalVariables.frozenBubbles = true;
        };
        const setIntFrozenBubblesTrue = new SetInterval(20, frozenBubblesTrue);
        arraySetInterval.push(setIntFrozenBubblesTrue);
        setIntFrozenBubblesTrue.resumeGame();

        const clearIntFrozenBubbles = () => {
          const indexFrozenBubblesTrue = arraySetInterval.indexOf(
            setIntFrozenBubblesTrue
          );
          if (indexFrozenBubblesTrue !== -1) {
            arraySetInterval.splice(indexFrozenBubblesTrue, 1);
          }
          setIntFrozenBubblesTrue.clearTimers();
          const indexClearIntFrozenBubbles = arraySetTimeOut.indexOf(
            setTimeOutClearIntFrozenBubbles
          );
          if (indexClearIntFrozenBubbles !== -1) {
            arraySetTimeOut.splice(indexClearIntFrozenBubbles, 1);
          }
          console.log(arraySetInterval);
        };
        const setTimeOutClearIntFrozenBubbles = new SetTimeOut(
          1000,
          clearIntFrozenBubbles
        );
        arraySetTimeOut.push(setTimeOutClearIntFrozenBubbles);
        setTimeOutClearIntFrozenBubbles.resumeGame();
      }

      // if (globalVariables.frozenBubbles) {
      //   let frozenBubblesTrue = setInterval(() => {
      //     globalVariables.frozenBubbles = true;
      //   }, 20);
      //   setTimeout(() => {
      //     clearInterval(frozenBubblesTrue);
      //   }, 1000);
      // }

      globalVariables.frozenBubbles = true;
      clearInterval(this.grenadeMove);

      bubble.classList.add("before-explosion");

      const explodeBubble = () => {
        const indexExplodeBubble = arraySetTimeOut.indexOf(
          setTimeOutExplodeBubble
        );
        if (indexExplodeBubble !== -1) {
          arraySetTimeOut.splice(indexExplodeBubble, 1);
        }
        explosionSound.play();
        const yellowExplosion = document.createElement("div");
        yellowExplosion.id = "yellow-explosion";
        yellowExplosion.classList.add("yellow-explosion");
        bubble.appendChild(yellowExplosion);

        const countPoints = () => {
          const indexCountPoints = arraySetTimeOut.indexOf(
            setTimeOutCountPoints
          );
          if (indexCountPoints !== -1) {
            arraySetTimeOut.splice(indexCountPoints, 1);
          }
          globalVariables.bubbles.forEach((item) => {
            globalVariables.playerPoints += item.points;
            item.bubble.isBurst = true;
            item.newBubble.remove();
          });
          globalVariables.bubbles = [];
        };
        const setTimeOutCountPoints = new SetTimeOut(500, countPoints);
        arraySetTimeOut.push(setTimeOutCountPoints);
        setTimeOutCountPoints.resumeGame();

        const frozenBubblesFalse = () => {
          const indexFrozenBubblesFalse = arraySetTimeOut.indexOf(
            setTimeOutFrozenBubblesFalse
          );
          if (indexFrozenBubblesFalse !== -1) {
            arraySetTimeOut.splice(indexFrozenBubblesFalse, 1);
          }
          globalVariables.frozenBubbles = false;
        };
        const setTimeOutFrozenBubblesFalse = new SetTimeOut(
          1000,
          frozenBubblesFalse
        );
        arraySetTimeOut.push(setTimeOutFrozenBubblesFalse);
        setTimeOutFrozenBubblesFalse.resumeGame();
      };
      const setTimeOutExplodeBubble = new SetTimeOut(1000, explodeBubble);
      arraySetTimeOut.push(setTimeOutExplodeBubble);
      setTimeOutExplodeBubble.resumeGame();

      // setTimeout(() => {
      //   const yellowExplosion = document.createElement("div");
      //   yellowExplosion.id = "yellow-explosion";
      //   yellowExplosion.classList.add("yellow-explosion");
      //   bubble.appendChild(yellowExplosion);

      //   setTimeout(() => {
      //     globalVariables.bubbles.forEach((item) => {
      //       globalVariables.playerPoints += item.points;
      //       item.bubble.isBurst = true;
      //       item.newBubble.remove();
      //     });
      //     globalVariables.bubbles = [];
      //   }, 500);

      //   setTimeout(() => {
      //     // yellowExplosion.remove();
      //     // this.isBurst = true;
      //     // bubble.remove();
      //     globalVariables.frozenBubbles = false;
      //     // gamePaused = false;
      //   }, 1000);
      // }, 1000);
    });
  }

  blackBubbleChild() {
    let bubbleChild = new Bubble(30, 60, 4.5, "rgb(0,0,0,0.5)", false);
    bubbleChild.bubble.isFrozen = true;
    globalVariables.bubbles.push(bubbleChild);
    globalVariables.nBubble++;

    return bubbleChild;
  }

  blackBubble(bubble) {
    bubble.addEventListener("mousedown", () => {
      burstBlackBubbleSound.play();
      const bubbleInfoPosition = bubble.getBoundingClientRect();

      this.littleBubblePositionTopSide =
        bubbleInfoPosition.y -
        startScreenHeight +
        bubbleInfoPosition.width * 0.3;

      this.littleBubblePositionTopCenter =
        bubbleInfoPosition.y - startScreenHeight;

      this.littleBubblePositionLeft =
        bubbleInfoPosition.x - startScreenWidth - 30;

      this.littleBubblePositionRight =
        bubbleInfoPosition.x - startScreenWidth + bubbleInfoPosition.width;

      let bubbleChildLeft = this.blackBubbleChild();
      let bubbleChildCenter = this.blackBubbleChild();
      let bubbleChildRight = this.blackBubbleChild();

      bubbleChildCenter.newBubble.classList.add(
        "black-central-bubble-floating"
      );

      bubbleChildLeft.bubble.bubblePosition = this.littleBubblePositionTopSide;
      bubbleChildLeft.newBubble.style.top =
        this.littleBubblePositionTopSide + "px";
      if (this.littleBubblePositionLeft < 0) {
        this.littleBubblePositionLeft = 0;
      }
      bubbleChildLeft.newBubble.style.left =
        this.littleBubblePositionLeft + "px";

      bubbleChildCenter.bubble.bubblePosition =
        this.littleBubblePositionTopCenter;
      bubbleChildCenter.newBubble.style.top =
        this.littleBubblePositionTopCenter + "px";
      bubbleChildCenter.newBubble.style.left =
        bubbleInfoPosition.x -
        startScreenWidth +
        bubbleInfoPosition.width / 2 -
        15 +
        "px";

      bubbleChildRight.bubble.bubblePosition = this.littleBubblePositionTopSide;
      bubbleChildRight.newBubble.style.top =
        this.littleBubblePositionTopSide + "px";
      if (this.littleBubblePositionRight > endScreenWidth - 30) {
        this.littleBubblePositionRight = endScreenWidth - 30;
      }
      bubbleChildRight.newBubble.style.left =
        this.littleBubblePositionRight + "px";

      let minPositionX;
      if (this.littleBubblePositionLeft - 30 < 0) {
        minPositionX = -this.littleBubblePositionLeft;
      } else {
        minPositionX = -30;
      }
      let maxPositionX;
      if (this.littleBubblePositionRight + 30 > endScreenWidth - 30) {
        maxPositionX = endScreenWidth - 30 - this.littleBubblePositionRight;
      } else {
        maxPositionX = 30;
      }

      this.isBurst = true;
      bubble.remove();

      let bubbleFloatingLeft = [
        { transform: `translate(0, 0)` },
        { transform: `translate(${minPositionX}px,-30px)` },
      ];
      let bubbleFloatingRight = [
        { transform: `translate(0, 0)` },
        { transform: `translate(${maxPositionX}px,-30px)` },
      ];
      let bubbleFloatingTime = {
        duration: 1000,
        iterations: 1,
        fill: "both",
      };

      bubbleChildLeft.newBubble.animate(bubbleFloatingLeft, bubbleFloatingTime);

      bubbleChildRight.newBubble.animate(
        bubbleFloatingRight,
        bubbleFloatingTime
      );

      // setTimeout(() => {
      //   bubbleChildLeft.bubble.isFrozen = false;
      //   bubbleChildCenter.bubble.isFrozen = false;
      //   bubbleChildRight.bubble.isFrozen = false;
      // }, 1000);

      const defrostBubble = () => {
        const indexDefrostBubble = arraySetTimeOut.indexOf(
          setTimeOutDefrostBubble
        );
        if (indexDefrostBubble !== -1) {
          arraySetTimeOut.splice(indexDefrostBubble, 1);
        }
        bubbleChildLeft.bubble.isFrozen = false;
        bubbleChildCenter.bubble.isFrozen = false;
        bubbleChildRight.bubble.isFrozen = false;
      };
      const setTimeOutDefrostBubble = new SetTimeOut(1000, defrostBubble);
      arraySetTimeOut.push(setTimeOutDefrostBubble);
      setTimeOutDefrostBubble.resumeGame();

      // const setIntDefrostBubble = new SetInterval(1500, defrostBubble);
      // arraySetInterval.push(setIntDefrostBubble);
      // setIntDefrostBubble.resumeGame();
    });
  }

  createTimer(littleBubble) {
    const markers = document.createElement("div");
    const topMarker = document.createElement("div");
    const leftMarker = document.createElement("div");
    const rightMarker = document.createElement("div");
    const bottomMarker = document.createElement("div");
    const dot = document.createElement("div");
    const wheeler = document.createElement("div");
    const pointer = document.createElement("div");

    littleBubble.classList.add("clock");
    markers.id = "markers";
    topMarker.id = "top-marker";
    leftMarker.id = "left-marker";
    rightMarker.id = "right-marker";
    bottomMarker.id = "bottom-marker";
    topMarker.classList.add("marker");
    leftMarker.classList.add("marker");
    rightMarker.classList.add("marker");
    bottomMarker.classList.add("marker");
    dot.id = "dot";
    wheeler.id = "wheeler";
    pointer.id = "pointer";

    markers.append(topMarker, leftMarker, dot, rightMarker, bottomMarker);
    wheeler.appendChild(pointer);

    littleBubble.append(markers, wheeler);

    return wheeler;
  }

  pinkBubble(bubble) {
    const isFrozenPinkBubbleController = () => {
      this.isFrozen = false;
      setTimeOutFrozenPinkBubble.pauseTimer();
      const indexFrozenPinkBubble = arraySetTimeOut.indexOf(
        setTimeOutFrozenPinkBubble
      );
      if (indexFrozenPinkBubble !== -1) {
        arraySetTimeOut.splice(indexFrozenPinkBubble, 1);
      }
    };
    const setTimeOutFrozenPinkBubble = new SetTimeOut(
      1100,
      isFrozenPinkBubbleController
    );

    this.stopBubble = () => {
      if (
        // !gameOver &&
        // !gamePaused &&
        globalVariables.frozenBubbles &&
        this.isBurst
      ) {
        return;
      }
      this.isFrozen = true;
      arraySetTimeOut.push(setTimeOutFrozenPinkBubble);
      setTimeOutFrozenPinkBubble.resumeGame();
    };

    const setIntStopBubble = new SetInterval(3500, this.stopBubble);
    arraySetInterval.push(setIntStopBubble);
    setIntStopBubble.resumeGame();

    bubble.addEventListener("mousedown", () => {
      clockSound.play();
      const bubbleInfoPosition = bubble.getBoundingClientRect();
      const divGameInfoPosition = divGame.getBoundingClientRect();

      this.littleBubblePositionTopSide =
        bubbleInfoPosition.y -
        divGameInfoPosition.y +
        bubbleInfoPosition.width * 0.3;
      this.littleBubblePositionTopCenter =
        bubbleInfoPosition.y - divGameInfoPosition.y;
      this.littleBubblePositionLeft =
        bubbleInfoPosition.x - divGameInfoPosition.x - 30;
      this.littleBubblePositionRight =
        bubbleInfoPosition.x - divGameInfoPosition.x + bubbleInfoPosition.width;

      this.littleBubbleLeft.style.top = this.littleBubblePositionTopSide + "px";
      this.littleBubbleLeft.style.left = this.littleBubblePositionLeft + "px";

      this.littleBubbleCenter.style.top =
        this.littleBubblePositionTopCenter + "px";
      this.littleBubbleCenter.style.left =
        bubbleInfoPosition.x -
        divGameInfoPosition.x +
        bubbleInfoPosition.width / 2 -
        20 +
        "px";
      this.littleBubbleCenter.textContent = "";

      this.littleBubbleRight.style.top =
        this.littleBubblePositionTopSide + "px";
      this.littleBubbleRight.style.left = this.littleBubblePositionRight + "px";

      this.littleBubbleLeft.style.width = "30px";
      this.littleBubbleLeft.style.height = "30px";
      this.littleBubbleCenter.style.width = "40px";
      this.littleBubbleCenter.style.height = "40px";
      this.littleBubbleRight.style.width = "30px";
      this.littleBubbleRight.style.height = "30px";

      this.littleBubbleLeft.className = "count-time-left-bubble";
      this.littleBubbleCenter.className = "count-time-center-bubble";
      this.littleBubbleRight.className = "count-time-right-bubble";

      const wheelerLeft = this.createTimer(this.littleBubbleLeft);
      const wheelerCenter = this.createTimer(this.littleBubbleCenter);
      const wheelerRight = this.createTimer(this.littleBubbleRight);

      // body.appendChild(this.littleBubbleLeft);
      // body.appendChild(this.littleBubbleCenter);
      // body.appendChild(this.littleBubbleRight);
      divGame.appendChild(this.littleBubbleLeft);
      divGame.appendChild(this.littleBubbleCenter);
      divGame.appendChild(this.littleBubbleRight);

      wheelerLeft.classList.add("wheeler-one-lap");
      wheelerRight.classList.add("wheeler-two-laps");

      // gamePaused = true;
      globalVariables.frozenBubbles = true;

      // clearInterval(this.stopBubble);
      this.isBurst = true;

      setTimeOutFrozenPinkBubble.clearTimers();
      const indexFrozenPinkBubble = arraySetTimeOut.indexOf(
        setTimeOutFrozenPinkBubble
      );
      if (indexFrozenPinkBubble !== -1) {
        arraySetTimeOut.splice(indexFrozenPinkBubble, 1);
      }
      setIntStopBubble.clearTimers();
      const indexStopBubble = arraySetInterval.indexOf(setIntStopBubble);
      if (indexStopBubble !== -1) {
        arraySetInterval.splice(indexStopBubble, 1);
      }

      bubble.remove();
      let clickedTimeBubble = false;
      const countToClick = () => {
        const indexCountToClick = arraySetTimeOut.indexOf(
          setTimeOutCountToClick
        );
        if (indexCountToClick !== -1) {
          arraySetTimeOut.splice(indexCountToClick, 1);
        }
        // gamePaused = false;
        globalVariables.frozenBubbles = false;
        this.littleBubbleLeft.remove();
        this.littleBubbleRight.remove();

        this.littleBubbleCenter.addEventListener("mousedown", function ev() {
          clickedTimeBubble = true;
          clockSound.play();
          if (this.classList.contains("count-time")) {
            console.log("Tem classe 'count-time'");
            this.classList.remove("count-time");
            this.style.opacity = 1;
          }
          setTimeOutCountToBurst.clearTimers();
          const indexCountToBurst = arraySetTimeOut.indexOf(
            setTimeOutCountToBurst
          );
          console.log("indexCountToBurst: " & indexCountToBurst);
          if (indexCountToBurst !== -1) {
            arraySetTimeOut.splice(indexCountToBurst, 1);
          }

          this.removeEventListener("mousedown", ev);
          // gamePaused = true;
          globalVariables.frozenBubbles = true;

          wheelerCenter.classList.add("wheeler-two-laps");

          const countFreezeTime = () => {
            const indexCountFreezeTime = arraySetTimeOut.indexOf(
              setTimeOutCountFreezeTime
            );
            if (indexCountFreezeTime !== -1) {
              arraySetTimeOut.splice(indexCountFreezeTime, 1);
            }

            if (this.classList.contains("count-time-center-bubble")) {
              this.style.transform = "translate(0, -100%)";
              this.classList.remove("count-time-center-bubble");
            }
            this.classList.add("count-time");

            const unfreezeBubbles = () => {
              const indexUnfreezeBubbles = arraySetTimeOut.indexOf(
                setTimeOutUnfreezeBubbles
              );
              if (indexUnfreezeBubbles !== -1) {
                arraySetTimeOut.splice(indexUnfreezeBubbles, 1);
              }

              globalVariables.frozenBubbles = false;
              this.remove();
            };
            const setTimeOutUnfreezeBubbles = new SetTimeOut(
              1200,
              unfreezeBubbles
            );
            arraySetTimeOut.push(setTimeOutUnfreezeBubbles);
            setTimeOutUnfreezeBubbles.resumeGame();
          };

          const setTimeOutCountFreezeTime = new SetTimeOut(
            1200,
            countFreezeTime
          );
          arraySetTimeOut.push(setTimeOutCountFreezeTime);
          setTimeOutCountFreezeTime.resumeGame();
        });
      };
      const setTimeOutCountToClick = new SetTimeOut(2200, countToClick);
      arraySetTimeOut.push(setTimeOutCountToClick);
      setTimeOutCountToClick.resumeGame();
      // let countToClick = setTimeout(() => {
      //   // gamePaused = false;
      //   globalVariables.frozenBubbles = false;
      //   this.littleBubbleLeft.remove();
      //   this.littleBubbleRight.remove();

      //   this.littleBubbleCenter.addEventListener("click", function ev() {
      //     clockSound.play();
      //     clearInterval(countToBurst);
      //     this.removeEventListener("click", ev);
      //     // gamePaused = true;
      //     globalVariables.frozenBubbles = true;

      //     wheelerCenter.classList.add("wheeler-two-laps");

      // setTimeout(() => {
      //   this.classList.remove("count-time-center-bubble");
      //   this.classList.add("count-time");

      // setTimeout(() => {
      //   globalVariables.frozenBubbles = false;
      //   this.remove();
      // }, 1200);
      // }, 1200);
      // });
      // }, 2200);

      let countSec = 0;

      const countToBurst = () => {
        countSec += 0.5;
        console.log(countSec);
        // if (globalVariables.gameOver) {
        //   // clearInterval(setTimeOutCountToClick);
        //   setTimeOutCountToClick.clearTimers();
        //   const indexCountToClick = arraySetTimeOut.indexOf(
        //     setTimeOutCountToClick
        //   );
        //   arraySetTimeOut.splice(indexCountToClick, 1);
        //   // if (this.classList.contains("count-time-center-bubble")) {
        //   //   this.style.transform = "translate(0, -100%)";
        //   //   this.classList.remove("count-time-center-bubble");
        //   // }
        //   // this.littleBubbleCenter.classList.remove("count-time-center-bubble");
        //   this.littleBubbleCenter.classList.add("count-time");

        //   const removeLittlePinkBubbles = () => {
        //     const indexRemoveLittlePinkBubbles = arraySetTimeOut.indexOf(
        //       setTimeOutRemoveLittlePinkBubbles
        //     );
        //     arraySetTimeOut.splice(indexRemoveLittlePinkBubbles, 1);

        //     this.littleBubbleLeft.remove();
        //     this.littleBubbleCenter.remove();
        //     this.littleBubbleRight.remove();
        //   };
        //   const setTimeOutRemoveLittlePinkBubbles = new SetTimeOut(
        //     1200,
        //     removeLittlePinkBubbles
        //   );
        //   arraySetTimeOut.push(setTimeOutRemoveLittlePinkBubbles);
        //   setTimeOutRemoveLittlePinkBubbles.resumeGame();
        // } else {
        // if (countSec >= 6) {
        console.log("Passou por aqui");
        const indexCountToBurst = arraySetInterval.indexOf(
          setTimeOutCountToBurst
        );
        console.log("indexCountToBurst: ");
        console.log(indexCountToBurst);
        // clearInterval(setTimeOutCountToClick);
        setTimeOutCountToClick.clearTimers();
        const indexCountToClick = arraySetTimeOut.indexOf(
          setTimeOutCountToClick
        );
        if (indexCountToClick !== -1) {
          arraySetTimeOut.splice(indexCountToClick, 1);
        }

        this.littleBubbleCenter.style.transform = "translate(0, -100%)";
        this.littleBubbleCenter.classList.remove("count-time-center-bubble");
        this.littleBubbleCenter.classList.add("count-time");

        const removeLittleBubbleCenter = () => {
          const indexRemoveLittleBubbleCenter = arraySetTimeOut.indexOf(
            setTimeOutRemoveLittleBubbleCenter
          );
          if (indexRemoveLittleBubbleCenter !== -1) {
            arraySetTimeOut.splice(indexRemoveLittleBubbleCenter, 1);
          }

          if (!clickedTimeBubble) {
            this.littleBubbleCenter.remove();
          }
          setTimeOutCountToBurst.clearTimers();
          const indexCountToBurst = arraySetTimeOut.indexOf(
            setTimeOutCountToBurst
          );
          console.log("indexCountToBurst: " & indexCountToBurst);
          if (indexCountToBurst !== -1) {
            arraySetTimeOut.splice(indexCountToBurst, 1);
          }
        };
        const setTimeOutRemoveLittleBubbleCenter = new SetTimeOut(
          1200,
          removeLittleBubbleCenter
        );
        arraySetTimeOut.push(setTimeOutRemoveLittleBubbleCenter);
        setTimeOutRemoveLittleBubbleCenter.resumeGame();
        // }
        // }
      };
      const setTimeOutCountToBurst = new SetTimeOut(6000, countToBurst);
      arraySetTimeOut.push(setTimeOutCountToBurst);
      setTimeOutCountToBurst.resumeGame();
      // const setIntCountToBurst = new SetInterval(500, countToBurst);
      // arraySetInterval.push(setIntCountToBurst);
      // setIntCountToBurst.resumeGame();
    });
  }

  animateSpecialBubble(bubble) {
    if (this.color == "rgb(255,255,0,0.5)") {
      this.yellowBubble(bubble);
    } else if (this.color == "rgb(0,0,0,0.5)") {
      this.blackBubble(bubble);
    } else if (this.color == "rgb(255,0,255,0.5)") {
      this.pinkBubble(bubble);
    }
  }

  newBubble() {
    const bubble = document.createElement("span");
    bubble.classList.add("bubble");
    bubble.style.backgroundColor = this.color;
    bubble.style.width = this.size + "px";
    bubble.style.height = this.size + "px";
    bubble.style.top = this.bubblePosition + "px";
    bubble.style.left = this.left + "px";
    bubble.style.borderRadius = this.borderRadius;
    bubble.dataset.nb = globalVariables.nBubble;

    divGame.appendChild(bubble);

    if (this.specialBubble) {
      this.animateSpecialBubble(bubble);
    } else {
      bubble.addEventListener("mousedown", () => {
        burstSound.play();
        // this.removeEventListener("click", ev);
        this.isBurst = true;
        this.burstBubble(bubble);
        bubble.remove();
      });
    }

    return bubble;
  }
}
