import { globalVariables } from "./index.js";

export class PlayPause {
  constructor(instructionsPlay, instructionsPause) {
    this.instructionsPlay = instructionsPlay;
    this.instructionsPause = instructionsPause;
  }

  playGame() {
    if (this.instructionsPlay != 0) {
      this.instructionsPlay();
    }
  }

  pauseGame() {
    if (this.instructionsPause != 0) {
      this.instructionsPlay();
    }
  }

  playPauseController() {
    const checkGameIsPaused = () => {
      this.playGame();
      this.setIntervalCheckGameIsPaused = setInterval(() => {
        if (this.time == 1000) {
          console.log("checkGameIsPaused");
        }
        if (globalVariables.gameOver || this.done) {
          this.clearSetIntervals(this.setIntervalCheckGameIsPaused);
          return;
        }
        if (globalVariables.gamePaused) {
          checkGameIsRunning();
          this.clearSetIntervals(this.setIntervalCheckGameIsPaused);
        }
      }, 500);
    };

    const checkGameIsRunning = () => {
      this.pauseGame();
      this.setIntervalCheckGameIsRunning = setInterval(() => {
        if (this.time == 1000) {
          console.log("checkGameIsRunning");
        }
        if (globalVariables.gameOver || this.done) {
          this.clearSetIntervals(this.setIntervalCheckGameIsRunning);
          return;
        }
        if (!globalVariables.gamePaused) {
          checkGameIsPaused();
          clearInterval(this.setIntervalCheckGameIsRunning);
        }
      }, 500);
    };

    checkGameIsPaused();
  }
}
