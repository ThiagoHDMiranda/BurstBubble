import { hideUnhideScreens, unhideGameName } from "./menu.js";
import { gameSong } from "./options.js";

const loadScreen = document.getElementById("load-screen");
const loadProgress = document.getElementById("load-progress");
const menuScreen = document.getElementById("menu-screen");
const messagePressButton = document.querySelector("#load-screen > span");
const loading = document.querySelector("#loading > span");

const modules = [
  "./index.js",
  "./options.js",
  "./menu.js",
  "./playPause.js",
  "./setInterval.js",
  "./setTimeOut.js",
  "./bubble.js",
  "./createBubble.js",
];

let progress = 0;
const totalModules = modules.length;

function openMenuScreen() {
  loadScreen.removeEventListener("click", openMenuScreen);
  document.removeEventListener("keydown", openMenuScreen);
  gameSong.loop = true;
  gameSong.play();
  hideUnhideScreens(loadScreen, menuScreen);
  unhideGameName();
}

function loadingScreen() {
  progress++;
  progress += 100 / totalModules;

  loadProgress.style.width = progress + "%";
  if (progress > 95) {
    setTimeout(() => {
      messagePressButton.classList.remove("hide");
      loading.textContent = "Loaded";
      document.body.style.setProperty("--dots", "");
      clearInterval(addDots);

      loadScreen.addEventListener("click", openMenuScreen);
      document.addEventListener("keydown", openMenuScreen);
      // menuScreen.addEventListener("click", function ev() {
      //   console.log("Print")
      //   this.removeEventListener("click", ev);
      // })
      // hideUnhideScreens(loadScreen, menuScreen);
      // unhideGameName();
    }, 500);
  }
}

// Importa todos os módulos dinamicamente
(async function loadModules() {
  for (const modulePath of modules) {
    await import(modulePath)
      .then(() => {
        loadingScreen();
      })
      .catch((err) => {
        console.error(`Erro ao carregar o módulo: ${modulePath}`, err);
      });
  }
})();

let dotsCount = 1;
let dotsText;

const addDots = setInterval(() => {
  if (dotsCount > 3) {
    dotsCount = 0;
  }

  dotsText = ".".repeat(dotsCount);
  document.body.style.setProperty("--dots", `'${dotsText}'`);
  dotsCount++;
}, 500);
