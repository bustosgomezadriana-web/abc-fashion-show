const startScreen = document.getElementById("start-screen");
const missionScreen = document.getElementById("mission-screen");
const missionCompleteScreen = document.getElementById("mission-complete-screen");

const playerNameInput = document.getElementById("player-name");
const playerDisplay = document.getElementById("player-display");

const startGameBtn = document.getElementById("start-game-btn");
const playAudioBtn = document.getElementById("play-audio-btn");
const playAgainBtn = document.getElementById("play-again-btn");
const nextQuestionBtn = document.getElementById("next-question-btn");
const nextMissionBtn = document.getElementById("next-mission-btn");

const questionCounter = document.getElementById("question-counter");
const scoreDisplay = document.getElementById("score-display");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedback = document.getElementById("feedback");
const missionResult = document.getElementById("mission-result");

let playerName = "";
let currentQuestionIndex = 0;
let totalStars = 0;
let currentStars = 3;
let answeredCorrectly = false;
let currentQuestionAudio = null;

const runwayMusic = new Audio("audio/runway-theme.mp3");
runwayMusic.loop = true;
runwayMusic.volume = 0.18;

const finalMusic = new Audio("audio/final-theme.mp3");
finalMusic.loop = true;
finalMusic.volume = 0.45;

const questions = [
  {
    text: "She is wearing a pink hoodie, blue jeans, white sneakers and sunglasses.",
    audio: "audio/q1.mp3",
    correct: "q1b.png",
    options: [
      { image: "images/mission1/q1a.png", label: "Model A" },
      { image: "images/mission1/q1b.png", label: "Model B" },
      { image: "images/mission1/q1c.png", label: "Model C" },
      { image: "images/mission1/q1d.png", label: "Model D" }
    ]
  },
  {
    text: "He is wearing a black cap, a white T-shirt, gray pants and black sneakers.",
    audio: "audio/q2.mp3",
    correct: "q2c.png",
    options: [
      { image: "images/mission1/q2a.png", label: "Model A" },
      { image: "images/mission1/q2b.png", label: "Model B" },
      { image: "images/mission1/q2c.png", label: "Model C" },
      { image: "images/mission1/q2d.png", label: "Model D" }
    ]
  },
  {
    text: "He is wearing a blue jacket, black pants and sunglasses.",
    audio: "audio/q3.mp3",
    correct: "q3d.png",
    options: [
      { image: "images/mission1/q3a.png", label: "Model A" },
      { image: "images/mission1/q3b.png", label: "Model B" },
      { image: "images/mission1/q3c.png", label: "Model C" },
      { image: "images/mission1/q3d.png", label: "Model D" }
    ]
  },
  {
    text: "She is wearing an oversized green sweater, ripped jeans and a silver necklace.",
    audio: "audio/q4.mp3",
    correct: "q4c.png",
    options: [
      { image: "images/mission1/q4a.png", label: "Model A" },
      { image: "images/mission1/q4b.png", label: "Model B" },
      { image: "images/mission1/q4c.png", label: "Model C" },
      { image: "images/mission1/q4d.png", label: "Model D" }
    ]
  },
  {
    text: "She is wearing a black leather jacket over a white crop top, ripped black jeans and combat boots.",
    audio: "audio/q5.mp3",
    correct: "q5c.png",
    options: [
      { image: "images/mission1/q5a.png", label: "Model A" },
      { image: "images/mission1/q5b.png", label: "Model B" },
      { image: "images/mission1/q5c.png", label: "Model C" },
      { image: "images/mission1/q5d.png", label: "Model D" }
    ]
  },
  {
    text: "He is wearing a red varsity jacket over a black hoodie, gray joggers and white high-top sneakers.",
    audio: "audio/q6.mp3",
    correct: "q6a.png",
    options: [
      { image: "images/mission1/q6a.png", label: "Model A" },
      { image: "images/mission1/q6b.png", label: "Model B" },
      { image: "images/mission1/q6c.png", label: "Model C" },
      { image: "images/mission1/q6d.png", label: "Model D" }
    ]
  },
  {
    text: "She is wearing a long beige coat over a black turtleneck, black pants and ankle boots.",
    audio: "audio/q7.mp3",
    correct: "q7b.png",
    options: [
      { image: "images/mission1/q7a.png", label: "Model A" },
      { image: "images/mission1/q7b.png", label: "Model B" },
      { image: "images/mission1/q7c.png", label: "Model C" },
      { image: "images/mission1/q7d.png", label: "Model D" }
    ]
  },
  {
    text: "He is wearing a white oversized hoodie under a black jacket, ripped skinny jeans and red sneakers.",
    audio: "audio/q8.mp3",
    correct: "q8d.png",
    options: [
      { image: "images/mission1/q8a.png", label: "Model A" },
      { image: "images/mission1/q8b.png", label: "Model B" },
      { image: "images/mission1/q8c.png", label: "Model C" },
      { image: "images/mission1/q8d.png", label: "Model D" }
    ]
  }
];

function showScreen(screen) {
  startScreen.classList.remove("active");
  missionScreen.classList.remove("active");
  missionCompleteScreen.classList.remove("active");
  screen.classList.add("active");
}

function stopCurrentQuestionAudio() {
  if (currentQuestionAudio) {
    currentQuestionAudio.pause();
    currentQuestionAudio.currentTime = 0;
  }
}

function playQuestionAudio(src) {
  stopCurrentQuestionAudio();

  runwayMusic.pause();

  currentQuestionAudio = new Audio(src);
  currentQuestionAudio.volume = 1.0;

  currentQuestionAudio.play().catch(() => {
    console.log("Question audio blocked or file not found:", src);
  });
}

function playEffect(src) {
  const effect = new Audio(src);
  effect.volume = 1.0;

  effect.play().catch(() => {
    console.log("Effect audio blocked or file not found:", src);
  });
}

function updateScore() {
  scoreDisplay.textContent =
    `Stars: ${totalStars} ⭐ | This question: ${"⭐".repeat(currentStars)}`;
}

function showFireworks() {
  const fireworks = document.createElement("div");
  fireworks.className = "fireworks";
  document.body.appendChild(fireworks);

  for (let i = 0; i < 45; i++) {
    const spark = document.createElement("span");
    spark.className = "spark";

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    spark.style.left = centerX + "px";
    spark.style.top = centerY + "px";

    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 180;

    spark.style.setProperty("--x", Math.cos(angle) * distance + "px");
    spark.style.setProperty("--y", Math.sin(angle) * distance + "px");

    fireworks.appendChild(spark);
  }

  setTimeout(() => {
    fireworks.remove();
  }, 1000);
}

startGameBtn.addEventListener("click", () => {
  playerName = playerNameInput.value.trim();

  if (playerName === "") {
    playerName = "Player";
  }

  playerDisplay.textContent = `Player: ${playerName}`;

  finalMusic.pause();
  finalMusic.currentTime = 0;

  runwayMusic.currentTime = 0;
  runwayMusic.play().catch(() => {
    console.log("Runway music blocked or file not found.");
  });

  showScreen(missionScreen);
  loadQuestion();
});

playAudioBtn.addEventListener("click", () => {
  const currentQuestion = questions[currentQuestionIndex];
  playQuestionAudio(currentQuestion.audio);
});

playAgainBtn.addEventListener("click", () => {
  const currentQuestion = questions[currentQuestionIndex];
  playQuestionAudio(currentQuestion.audio);
});

function loadQuestion() {
  const currentQuestion = questions[currentQuestionIndex];

  stopCurrentQuestionAudio();

  currentStars = 3;
  answeredCorrectly = false;

  feedback.textContent = "";
  optionsContainer.innerHTML = "";
  nextQuestionBtn.classList.add("hidden");

  questionCounter.textContent =
    `Question ${currentQuestionIndex + 1} / ${questions.length}`;

  questionText.textContent = currentQuestion.text;

  updateScore();

  currentQuestion.options.forEach(option => {
    const card = document.createElement("div");
    card.classList.add("option-card");

    card.innerHTML = `
      <img src="${option.image}" alt="${option.label}">
      <div class="option-label">${option.label}</div>
    `;

    card.addEventListener("click", () => {
      if (answeredCorrectly || card.classList.contains("disabled")) return;

      if (option.image.includes(currentQuestion.correct)) {
        answeredCorrectly = true;
        card.classList.add("correct");

        totalStars += currentStars;
        updateScore();

        feedback.textContent =
          `Correct! You got ${currentStars} star${currentStars === 1 ? "" : "s"}!`;

        feedback.style.color = "#42f58d";

        stopCurrentQuestionAudio();
        playEffect("audio/correct.mp3");

        showFireworks();
        nextQuestionBtn.classList.remove("hidden");

      } else {
        card.classList.add("wrong");
        card.classList.add("disabled");

        if (currentStars > 1) {
          currentStars--;
        }

        updateScore();

        feedback.textContent =
          `Not this one. Try again! ${"⭐".repeat(currentStars)} left.`;

        feedback.style.color = "#ffb3c1";

        playEffect("audio/wrong.mp3");
      }
    });

    optionsContainer.appendChild(card);
  });
}

nextQuestionBtn.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    completeMission();
  }
});

function completeMission() {
  stopCurrentQuestionAudio();

  runwayMusic.pause();
  runwayMusic.currentTime = 0;

  finalMusic.currentTime = 0;
  finalMusic.play().catch(() => {
    console.log("Final music blocked or file not found.");
  });

  missionResult.textContent =
    `${playerName}, your score is ${totalStars} / ${questions.length * 3} stars.`;

  showFireworks();
  showScreen(missionCompleteScreen);
}

nextMissionBtn.addEventListener("click", () => {
  alert("Mission 2 will start here.");
});