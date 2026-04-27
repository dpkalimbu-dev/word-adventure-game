

const correctDays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

const correctMonths = [
    "January", 
    "February", 
    "March",
    "April",
    "May",
    "June", 
    "July", 
    "August",
    "September",
    "October", 
    "November", 
    "December"
];

const correctPlanets = [
    "Mercury",
    "Venus",
    "Earth",
    "Mars",
    "Jupiter",
    "Saturn",
    "Uranus",
    "Neptune"
]




function shuffleArray(array) {
  let shuffled = [...array].sort(() => Math.random() - 0.5);

  while (JSON.stringify(shuffled) === JSON.stringify(array)) {
    shuffled = [...array].sort(() => Math.random() - 0.5);
  }

  return shuffled;
}

let currentOrderDays = shuffleArray(correctDays);
let currentOrderMonths = shuffleArray(correctMonths);
let currentOrderPlanets = shuffleArray(correctPlanets);

const container = document.getElementById("game-container");
const wordPicker = document.getElementById("word-picker");
const checkBtn = document.getElementById("check-btn");
const subtitle = document.getElementById('subtitle');
const msgBox = document.getElementById('msg-box');
const hint = document.getElementById('hint');

const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");
const gameArea = document.getElementById("game-area");
const scoreBoard = document.getElementById("score-board");
const playAgainBtn = document.getElementById("play-again-btn");
const resetBtn = document.getElementById("reset-btn");
const confettiContainer = document.getElementById("confetti-container");
const checkContainer = document.getElementById("check-container");

const successSound = document.getElementById("success-sound");
const errorSound = document.getElementById("error-sound");
const winSound = document.getElementById("win-sound");
const muteBtn = document.getElementById("mute-btn");
const bgMusic = document.getElementById("bg-music");

let isMuted = false;
let score = 0;
let level = 1;
let currentWord = "";
let currentLetters = [];
let currentGame = "days";
let draggedIndex = null;

startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  gameArea.classList.remove("hidden");
  subtitle.textContent = "🎮 Choose a category to begin!";
});

function getGameColor(){
    if (currentGame === "days") return "#cfe8f9";
    if (currentGame === "months") return "#d0eddc";
    if (currentGame === "planets") return "#efd9ec";
}

function setTheme(){
    document.body.classList.remove("days-theme", "months-theme", "planets-theme");

    if(currentGame === "days"){
        document.body.classList.add("days-theme");
    }else if(currentGame === "months"){
        document.body.classList.add("months-theme");
    }else if(currentGame === "planets"){
        document.body.classList.add("planets-theme");
    }
}

function updateActiveButton() {
  document.querySelector(".days-btn").classList.remove("active");
  document.querySelector(".months-btn").classList.remove("active");
  document.querySelector(".planets-btn").classList.remove("active");

  if (currentGame === "days") {
    document.querySelector(".days-btn").classList.add("active");
  } else if (currentGame === "months") {
    document.querySelector(".months-btn").classList.add("active");
  } else if (currentGame === "planets") {
    document.querySelector(".planets-btn").classList.add("active");
  }
}

// Function for Score
function updateScoreBoard() {
  scoreBoard.textContent = `⭐ Score: ${score}`;
}

function addScore(points) {
  score += points;
  updateScoreBoard();
}

function resetScore() {
  score = 0;
  updateScoreBoard();
}

// Adding Background music

if (bgMusic) {
  bgMusic.volume = 0.7;
}

if (successSound) successSound.volume = 0.6;
if (errorSound) errorSound.volume = 0.5;
if (winSound) winSound.volume = 0.7;

function startBackgroundMusic() {
  if (bgMusic && !isMuted) {
    bgMusic.play().catch(() => {});
  }
}

// Function for playing Sound

function playSuccessSound() {
  if (successSound && !isMuted) {
    successSound.currentTime = 0;
    successSound.play().catch(() => {});
  }
}

function playErrorSound() {
  if (errorSound && !isMuted) {
    errorSound.currentTime = 0;
    errorSound.play().catch(() => {});
  }
}

function playWinSound() {
  if (winSound && !isMuted) {
    winSound.currentTime = 0;
    winSound.play().catch(() => {});
  }
}

// Adding Mute button EventListener

muteBtn.addEventListener("click", () => {
  isMuted = !isMuted;

  if (isMuted) {
    if (bgMusic) bgMusic.pause();
    muteBtn.textContent = "🔇 Sound Off";
  } else {
    startBackgroundMusic();
    muteBtn.textContent = "🔊 Sound On";
  }
});

// Function for Confetti

function launchConfetti() {
  if(!confettiContainer) return;

  confettiContainer.innerHTML = "";

  for (let i = 0; i < 90; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti-piece";
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.animationDelay = `${Math.random() * 0.5}s`;
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;

    confettiContainer.appendChild(confetti);
  }

  setTimeout(() => {
    confettiContainer.innerHTML = "";
  }, 2500);
}



// Update Subtitle

function updateSubtitle(){

  if(currentGame === 'days'){
    subtitle.textContent = "📅 Arrange the days!";
  }
  if(currentGame === 'months'){
    subtitle.textContent = "📅 Arrange the months!"
  }
  if(currentGame === 'planets'){
    subtitle.textContent ="🪐 Arrange the planets!"
  }
}

function renderDays() {
  startBackgroundMusic();
    level = 1;
    currentGame = "days";
    updateActiveButton();
    updateSubtitle();
    msgBox.className = "";
    msgBox.textContent = "";
    setTheme();
    container.innerHTML = "";
    checkContainer.classList.remove("hidden");
    
    currentOrderDays.forEach((word, index) => {
      const div = document.createElement("div");
      div.className = "word";
      div.textContent = word;
      div.draggable = true;
      
      div.addEventListener("dragstart", () => {
        draggedIndex = index;
        div.classList.add("dragging");
      });
      
      div.addEventListener("dragend", () => {
        div.classList.remove("dragging");
      });
      
      div.addEventListener("dragover", (e) => {
        e.preventDefault();
      });
      
      div.addEventListener("drop", (e) => {
        e.preventDefault();
        
        if (draggedIndex === null || draggedIndex === index) return;
        
        const draggedItem = currentOrderDays[draggedIndex];
        currentOrderDays.splice(draggedIndex, 1);
        currentOrderDays.splice(index, 0, draggedItem);
        
        draggedIndex = null;
        renderDays();
      });
      div.style.backgroundColor = getGameColor();
      container.appendChild(div);
    });
    
}





function renderMonths() {
  startBackgroundMusic();
    level = 1;
    currentGame = "months"; 
    updateActiveButton();
    updateSubtitle();
    msgBox.className = "";
    msgBox.textContent = "";
    setTheme();
    container.innerHTML = "";
    checkContainer.classList.remove("hidden");

  currentOrderMonths.forEach((word, index) => {
    const div = document.createElement("div");
    div.className = "word";
    div.textContent = word;
    div.draggable = true;

    div.addEventListener("dragstart", () => {
      draggedIndex = index;
      div.classList.add("dragging");
    });

    div.addEventListener("dragend", () => {
      div.classList.remove("dragging");
    });

    div.addEventListener("dragover", (e) => {
      e.preventDefault();
    });

    div.addEventListener("drop", (e) => {
      e.preventDefault();

      if (draggedIndex === null || draggedIndex === index) return;

      const draggedItem = currentOrderMonths[draggedIndex];
      currentOrderMonths.splice(draggedIndex, 1);
      currentOrderMonths.splice(index, 0, draggedItem);

      draggedIndex = null;
      renderMonths();
    });
    div.style.backgroundColor = getGameColor();
    container.appendChild(div);
  });
}

function renderPlanets(){
  startBackgroundMusic();
    level = 1;
    currentGame = "planets";
    updateActiveButton();
    updateSubtitle();
    msgBox.className = "";
    msgBox.textContent = "";
    setTheme();
    container.innerHTML = "";
    checkContainer.classList.remove("hidden");

     currentOrderPlanets.forEach((word, index) => {
    const div = document.createElement("div");
    div.className = "word";
    div.textContent = word;
    div.draggable = true;

    div.addEventListener("dragstart", () => {
      draggedIndex = index;
      div.classList.add("dragging");
    });

    div.addEventListener("dragend", () => {
      div.classList.remove("dragging");
    });

    div.addEventListener("dragover", (e) => {
      e.preventDefault();
    });

    div.addEventListener("drop", (e) => {
      e.preventDefault();

      if (draggedIndex === null || draggedIndex === index) return;

      const draggedItem = currentOrderPlanets[draggedIndex];
      currentOrderPlanets.splice(draggedIndex, 1);
      currentOrderPlanets.splice(index, 0, draggedItem);

      draggedIndex = null;
      renderPlanets();
    });
    div.style.backgroundColor = getGameColor();
    container.appendChild(div);
  });
}

function showMessage(type, text){
  msgBox.textContent = text;
  msgBox.className = 'show';

  if(type === 'success'){
    msgBox.classList.add('success');
  }if(type === 'error'){
    msgBox.classList.add('error');
  }
}

let currentWordList = [];

checkBtn.addEventListener("click", () => {
  startBackgroundMusic();
  if (level === 1) {
    if (currentGame === "days") {
      if (JSON.stringify(currentOrderDays) === JSON.stringify(correctDays)) {
        showMessage("success", "⭐ Great job! Choose a day to spell!");
            launchConfetti();
        playSuccessSound();
        addScore(10);
        level = 2;
        showWordPicker(correctDays);

      } else {
        showMessage("error", "😊 Almost there! Try again!");
        playErrorSound();
      }
    } else if (currentGame === "months") {
      if (JSON.stringify(currentOrderMonths) === JSON.stringify(correctMonths)) {
        showMessage("success", "🌟 Great job! Choose a month to spell!");
        launchConfetti();
        playSuccessSound();
        addScore(10);
        level = 2;
        showWordPicker(correctMonths);
      } else {
        showMessage("error", "💪 Keep trying! You can do it!");
        playErrorSound();
      }
    } else if (currentGame === "planets") {
      if (JSON.stringify(currentOrderPlanets) === JSON.stringify(correctPlanets)) {
        showMessage("success", "🪐 Great job! Choose a planet to spell!");
        launchConfetti();
        playSuccessSound();
        addScore(10);
        level = 2;
        showWordPicker(correctPlanets);
      } else {
        showMessage("error", "✨ You can do it! Try again!");
        playErrorSound();
      }
    }
  } else if (level === 2) {
    const answer = currentLetters.join("").toLowerCase();
    const correctAnswer = currentWord.toLowerCase();

    if (answer === correctAnswer) {
      showMessage("success", "⭐ Correct spelling!");
      launchConfetti();
      playSuccessSound();
      addScore(5);

      currentWordList = currentWordList.filter(word => word !== currentWord);

      if (currentWordList.length > 0) {
        showWordPicker(currentWordList);
      } else {
        showMessage("success", "🏆 You completed all words!");
        playWinSound();
        launchConfetti();
        addScore(20);

        setTimeout(() => {
          resetGame(currentGame);
        }, 4000);
              }
    } else {
      showMessage("error", " 🥴 Oh oh! ❌ Try again!");
      playErrorSound();
    }
  }
});


function scrambleLetters(word){
  currentLetters = word.split('').sort(() => Math.random() - 0.5);

}

function renderLetters() {
  container.innerHTML = "";

  currentLetters.forEach((letter, index) => {
    const div = document.createElement("div");
    div.className = "word";

    const upperLetter = letter.toUpperCase();
    div.textContent = upperLetter;

    if("AEIOU".includes(upperLetter)){
      div.classList.add("vowel");
    }else{
      div.classList.add("consonant");
    }
    div.draggable = true;

    div.addEventListener("dragstart", () => {
      draggedIndex = index;
    });

    div.addEventListener("dragover", (e) => e.preventDefault());

    div.addEventListener("drop", () => {
      if (draggedIndex === null || draggedIndex === index) return;

      const draggedItem = currentLetters[draggedIndex];
      currentLetters.splice(draggedIndex, 1);
      currentLetters.splice(index, 0, draggedItem);

      draggedIndex = null;
      renderLetters();
    });

    container.appendChild(div);
  });
}


function showWordPicker(wordList) {
  currentWordList = [...wordList];
  container.innerHTML = "";
  wordPicker.innerHTML = "";
  subtitle.textContent = "📝 Choose a word to spell!";

  currentWordList.forEach((word) => {
    const btn = document.createElement("button");
    btn.className = "pick-word-btn";
    btn.textContent = word;

    btn.addEventListener("click", () => {
      currentWord = word;
      scrambleLetters(currentWord);
      wordPicker.innerHTML = "";
      subtitle.textContent = '🔤 Arrange the letters to form the correct word!';
      renderLetters();
    });

    wordPicker.appendChild(btn);
  });
}

function showStartScreen() {
  container.innerHTML = "";
  wordPicker.innerHTML = "";
  msgBox.className = "";
  msgBox.textContent = "";
  checkContainer.classList.add("hidden");
  subtitle.textContent = "🔠 Choose a category to start!";
}

function fullReset() {
  // reset game state
  level = 1;
  currentGame = "";
  currentWord = "";
  currentLetters = [];
  currentWordList = [];
  draggedIndex = null;

  // reset score (optional)
  resetScore();

  // clear UI
  container.innerHTML = "";
  wordPicker.innerHTML = "";
  msgBox.className = "";
  msgBox.textContent = "";

  // reset subtitle
  startScreen.classList.remove("hidden");
  gameArea.classList.add("hidden");
  subtitle.textContent = "🎮 Choose a category to begin!";
}

resetBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to reset the game?")) {
    fullReset();
  }
});

function resetGame(category = currentGame) {
  level = 1;
  currentWord = "";
  currentLetters = [];
  currentWordList = [];
  draggedIndex = null;

  wordPicker.innerHTML = "";
  msgBox.className = "";
  msgBox.textContent = "";
  checkContainer.classList.add("hidden");
  updateSubtitle();

  if (category === "days") {
    currentOrderDays = shuffleArray(correctDays);
    renderDays();
  } else if (category === "months") {
    currentOrderMonths = shuffleArray(correctMonths);
    renderMonths();
  } else if (category === "planets") {
    currentOrderPlanets = shuffleArray(correctPlanets);
    renderPlanets();
  }
}
playAgainBtn.addEventListener("click", () => {
  if(!currentGame){
    showStartScreen();
    return;
  }
});

updateScoreBoard();
showStartScreen();
