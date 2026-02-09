import { globalVariables } from "./index.js";

export class SetInterval {
  constructor(time, instructions) {
    // this.name = name;
    this.time = time;
    this.instructions = instructions;

    this.startTime;
    this.instructionsTimer;
    this.remainingTime = time;
    this.setIntervalCheckGameIsPaused;
    this.setIntervalCheckGameIsRunning;
  }

  followInstructions() {
    this.instructions();
    this.remainingTime = this.time;
    this.startTime = Date.now();
    if (this.time == 20) {
      console.log("Bolha ");
      // console.log(this.instructionsStartTimer);
      // console.log(arraySetInterval);
    }
  }

  startTimer() {
    this.startTime = Date.now();

    this.followInstructionsAfterTime = setTimeout(() => {
      this.followInstructions();

      this.instructionsTimer = setInterval(() => {
        if (globalVariables.gameOver) {
          clearInterval(this.instructionsTimer);
          return;
        }

        this.followInstructions();
      }, this.time);
    }, this.remainingTime);
  }

  pauseTimer() {
    this.remainingTime -= Date.now() - this.startTime;
  }

  pauseGame() {
    this.pauseTimer();
    this.clearTimers();
  }

  resumeGame() {
    this.startTimer();
  }

  clearTimers() {
    clearTimeout(this.followInstructionsAfterTime);
    clearInterval(this.instructionsTimer);
    // clearInterval(setIntervalToClear);
  }
}
