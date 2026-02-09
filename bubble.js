import { CreateBubble } from "./createBubble.js";
import { endGame, globalVariables } from "./index.js";

const endScreenHeight = window.innerHeight * 0.7;

export class Bubble {
  constructor(size, points, velocity, color, specialBubble) {
    this.size = size;
    this.points = points;
    this.velocity = velocity;
    this.color = color;
    this.specialBubble = specialBubble;
    this.dropBubble;
    this.crossedFinishLine;
    // this.clicked = false;
    this.bubble = new CreateBubble(
      this.size,
      this.points,
      this.color,
      this.specialBubble
    );

    this.newBubble = this.bubble.newBubble();
    this.update();
  }

  update() {
    this.dropBubble = setInterval(() => {
      if (globalVariables.gameOver || this.bubble.isBurst) {
        if (this.bubble.isBurst) {
          const index = globalVariables.bubbles.indexOf(this);
          if (index >= 0) {
            globalVariables.bubbles.splice(index, 1);
            globalVariables.playerPoints += this.points;
          }
        }
        clearInterval(this.dropBubble);
      } else {
        this.bubbleMove();
      }
    }, 50);
  }

  bubbleMove() {
    let finishLine = endScreenHeight;
    if (this.size == 30 && this.color == "rgb(0,0,0,0.5)") {
      finishLine = endScreenHeight + 30;
    }
    if (
      !this.bubble.isFrozen &&
      !globalVariables.gamePaused &&
      !globalVariables.frozenBubbles
    ) {
      this.bubble.bubblePosition += this.velocity;
      this.newBubble.style.top = this.bubble.bubblePosition + "px";
      this.crossedFinishLine =
        this.bubble.bubblePosition + this.size >= finishLine;
      if (this.crossedFinishLine) {
        this.newBubble.style.top = finishLine - this.size + "px";
        // console.log("gameOver: ");
        // console.log("color: " + this.color);
        // console.log("data: " + this.newBubble.dataset.nB);
        console.log(this.newBubble);

        clearInterval(this.dropBubble);
        endGame();
      }
    }
  }
}
