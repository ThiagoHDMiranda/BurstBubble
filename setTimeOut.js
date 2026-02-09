import { globalVariables } from "./index.js";

export class SetTimeOut {
  constructor(time, instructionsStartTimer) {
    // this.name = name;
    this.time = time;
    this.instructionsStartTimer = instructionsStartTimer;

    this.startTime;
    // this.instructionsTimer;
    this.remainingTime = time;
    this.done = false;
    this.setIntervalCheckGameIsPaused;
    this.setIntervalCheckGameIsRunning;
  }

  followInstructions() {
    this.instructionsStartTimer();
    this.remainingTime = this.time;
    this.startTime = Date.now();
    // this.done = true;
  }

  startTimer() {
    // if (this.time == 1100) {
    //   console.log("startTimeOut: " + this.remainingTime);
    //   console.log(this.instructionsStartTimer);
    //   console.log(arraySetTimeOut);
    // }
    this.startTime = Date.now();

    this.followInstructionsAfterTime = setTimeout(() => {
      if (globalVariables.gameOver) {
        clearTimeout(this.followInstructionsAfterTime);
        return;
      }
      this.followInstructions();

      // this.instructionsTimer = setInterval(() => {
      //   if (gameOver) {
      //     clearInterval(this.instructionsTimer);
      //     return;
      //   }
      //   this.followInstructions();
      // }, this.time);
    }, this.remainingTime);
  }

  pauseTimer() {
    this.remainingTime -= Date.now() - this.startTime;
    // console.log("pause: " + this.remainingTime);
    // if (this.instructionsPauseTimer) {
    //   this.instructionsPauseTimer();
    // }
  }

  pauseGame() {
    // if (this.done) {
    //   return;
    // }
    this.pauseTimer();
    // clearTimeout(this.followInstructionsAfterTime);
    this.clearTimers();
  }

  resumeGame() {
    // if (this.done) {
    //   return;
    // }
    // this.done = false;

    this.startTimer();
  }

  clearTimers() {
    clearTimeout(this.followInstructionsAfterTime);
  }
}
