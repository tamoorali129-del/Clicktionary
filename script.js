const quizSets = {
  multiple: {
    label: "Multiple Choice Quiz",
    coach: "Fast answers add a speed bonus. A 5-answer streak reaches a 1.5x multiplier.",
    questions: [
      {
        word: "Ebullient",
        prompt: "What does this word mean?",
        example: "The crowd became ebullient when the team scored.",
        answers: ["Sad and withdrawn", "Enthusiastic and lively", "Quietly suspicious", "Carefully arranged"],
        correct: 1,
        hint: "The feeling bubbles upward, loud and bright.",
        difficulty: 3,
        part: "Adjective",
        origin: "Latin ebullire, to bubble up",
        synonyms: "cheerful, exuberant",
        antonyms: "gloomy, subdued",
        scene: "ebullient"
      },
      {
        word: "Dilapidated",
        prompt: "What does this word mean?",
        example: "The old theater looked dilapidated after years without repairs.",
        answers: ["Shiny and new", "Badly damaged by neglect", "Hidden from view", "Extremely tiny"],
        correct: 1,
        hint: "Look at the building pieces that need care.",
        difficulty: 4,
        part: "Adjective",
        origin: "Latin lapis, stone",
        synonyms: "run-down, broken",
        antonyms: "pristine, repaired",
        scene: "dilapidated"
      },
      {
        word: "Meticulous",
        prompt: "What does this word mean?",
        example: "A meticulous artist checks every brushstroke.",
        answers: ["Careless", "Extremely careful", "Very noisy", "Suddenly angry"],
        correct: 1,
        hint: "Every tiny detail gets attention.",
        difficulty: 4,
        part: "Adjective",
        origin: "Latin meticulosus, fearful or careful",
        synonyms: "precise, thorough",
        antonyms: "sloppy, careless",
        scene: "meticulous"
      },
      {
        word: "Resilient",
        prompt: "What does this word mean?",
        example: "After the storm, the resilient garden bloomed again.",
        answers: ["Able to recover", "Unable to move", "Full of smoke", "Made of glass"],
        correct: 0,
        hint: "It bends, then comes back strong.",
        difficulty: 3,
        part: "Adjective",
        origin: "Latin resilire, to spring back",
        synonyms: "tough, adaptable",
        antonyms: "fragile, brittle",
        scene: "resilient"
      },
      {
        word: "Chaotic",
        prompt: "What does this word mean?",
        example: "The kitchen became chaotic when every timer rang at once.",
        answers: ["Perfectly calm", "Confusing and disorderly", "Easy to predict", "Brightly polished"],
        correct: 1,
        hint: "Too many things are happening at the same time.",
        difficulty: 2,
        part: "Adjective",
        origin: "Greek khaos, vast emptiness",
        synonyms: "messy, disorderly",
        antonyms: "orderly, calm",
        scene: "chaotic"
      }
    ]
  },
  visual: {
    label: "Visual Word Association",
    coach: "Read the cartoon first, then match the word that names the action or feeling.",
    questions: [
      {
        word: "Choose the matching word",
        prompt: "Which word best describes the cartoon?",
        example: "A character moves quietly on tiptoe through a moonlit hallway.",
        answers: ["Prowling", "Celebrating", "Repairing", "Floating"],
        correct: 0,
        hint: "Quiet, careful movement is the clue.",
        difficulty: 3,
        part: "Verb",
        origin: "Middle English prollen, to search",
        synonyms: "sneaking, stalking",
        antonyms: "stomping, rushing",
        scene: "prowling"
      },
      {
        word: "Choose the matching word",
        prompt: "Which word fits this scene?",
        example: "A painter uses tiny tools to line up every detail.",
        answers: ["Meticulous", "Chaotic", "Ebullient", "Dilapidated"],
        correct: 0,
        hint: "The picture is all about precision.",
        difficulty: 4,
        part: "Adjective",
        origin: "Latin meticulosus, fearful or careful",
        synonyms: "precise, thorough",
        antonyms: "sloppy, careless",
        scene: "meticulous"
      },
      {
        word: "Choose the matching word",
        prompt: "Which word fits this scene?",
        example: "A small plant stands back up after heavy rain.",
        answers: ["Fragile", "Resilient", "Ancient", "Awkward"],
        correct: 1,
        hint: "Recovery is the key idea.",
        difficulty: 3,
        part: "Adjective",
        origin: "Latin resilire, to spring back",
        synonyms: "tough, adaptable",
        antonyms: "fragile, brittle",
        scene: "resilient"
      }
    ]
  },
  blank: {
    label: "Definition Fill in the Blank",
    coach: "Use the sentence context, then pick the word that makes the definition work.",
    questions: [
      {
        word: "Fill the blank",
        prompt: "The old house looked _____ without fresh paint.",
        example: "Choose the word that completes the sentence.",
        answers: ["Dilapidated", "Pristine", "Modern", "Elegant"],
        correct: 0,
        hint: "The sentence points to age and neglect.",
        difficulty: 3,
        part: "Adjective",
        origin: "Latin lapis, stone",
        synonyms: "run-down, broken",
        antonyms: "pristine, repaired",
        scene: "dilapidated"
      },
      {
        word: "Fill the blank",
        prompt: "The team's _____ captain smiled after a difficult loss and started planning the next match.",
        example: "Choose the word that completes the sentence.",
        answers: ["resilient", "fragile", "chaotic", "drowsy"],
        correct: 0,
        hint: "The captain bounces back from trouble.",
        difficulty: 3,
        part: "Adjective",
        origin: "Latin resilire, to spring back",
        synonyms: "tough, adaptable",
        antonyms: "fragile, brittle",
        scene: "resilient"
      }
    ]
  },
  spelling: {
    label: "Pronunciation Challenge",
    coach: "Say the word out loud, then choose the spelling that matches the sound.",
    questions: [
      {
        word: "Meticulous",
        prompt: "Which spelling is correct?",
        example: "met-IK-yuh-lus",
        answers: ["Meticulus", "Meticulous", "Matickulous", "Meticilous"],
        correct: 1,
        hint: "The middle keeps the same spelling as metric plus ulous.",
        difficulty: 4,
        part: "Adjective",
        origin: "Latin meticulosus, fearful or careful",
        synonyms: "precise, thorough",
        antonyms: "sloppy, careless",
        scene: "meticulous"
      },
      {
        word: "Ebullient",
        prompt: "Which spelling is correct?",
        example: "ih-BUL-yunt",
        answers: ["Ebulient", "Ebullient", "Abullient", "Ebulliant"],
        correct: 1,
        hint: "It has a double l after bu.",
        difficulty: 4,
        part: "Adjective",
        origin: "Latin ebullire, to bubble up",
        synonyms: "cheerful, exuberant",
        antonyms: "gloomy, subdued",
        scene: "ebullient"
      }
    ]
  },
  memory: {
    label: "Cartoon Memory Match",
    coach: "Match the definition clue to the cartoon meaning before the clock runs down.",
    questions: [
      {
        word: "Memory match",
        prompt: "Which word matches: able to recover after difficulty?",
        example: "Find the definition pair.",
        answers: ["Chaotic", "Resilient", "Dilapidated", "Prowling"],
        correct: 1,
        hint: "This word springs back.",
        difficulty: 3,
        part: "Adjective",
        origin: "Latin resilire, to spring back",
        synonyms: "tough, adaptable",
        antonyms: "fragile, brittle",
        scene: "resilient"
      },
      {
        word: "Memory match",
        prompt: "Which word matches: full of disorder?",
        example: "Find the definition pair.",
        answers: ["Meticulous", "Chaotic", "Ebullient", "Pristine"],
        correct: 1,
        hint: "The kitchen scene has too much happening.",
        difficulty: 2,
        part: "Adjective",
        origin: "Greek khaos, vast emptiness",
        synonyms: "messy, disorderly",
        antonyms: "orderly, calm",
        scene: "chaotic"
      }
    ]
  }
};

const storyWords = {
  dexterous: ["Dexterous", "Skillful with hands or body movement."],
  clumsy: ["Clumsy", "Awkward in movement or action."],
  chaotic: ["Chaotic", "Confusing, busy, and without order."],
  resilient: ["Resilient", "Able to recover after trouble."]
};

const storyCaptions = [
  "Nia is dexterous with the pastry tray, but one distracted elbow makes the kitchen look chaotic.",
  "Flour bursts across the counter. The bakery team pauses, then starts laughing.",
  "Nia takes a breath, tries again, and proves that a resilient baker can save breakfast."
];

const maxTime = 15;
const ringLength = 113;

const state = {
  mode: "multiple",
  questionIndex: 0,
  score: 0,
  streak: 0,
  correct: 0,
  answered: 0,
  timeLeft: maxTime,
  timer: null,
  locked: false,
  roundComplete: false
};

const els = {
  views: document.querySelectorAll(".view"),
  navTabs: document.querySelectorAll(".nav-tab"),
  links: document.querySelectorAll("[data-view-link]"),
  startRound: document.querySelector("[data-start-round]"),
  modeCards: document.querySelectorAll("[data-mode]"),
  gameModeLabel: document.getElementById("gameModeLabel"),
  questionNumber: document.getElementById("questionNumber"),
  questionTotal: document.getElementById("questionTotal"),
  timeLeft: document.getElementById("timeLeft"),
  timerRing: document.getElementById("timerRing"),
  scoreValue: document.getElementById("scoreValue"),
  streakValue: document.getElementById("streakValue"),
  difficultyValue: document.getElementById("difficultyValue"),
  quizScene: document.getElementById("quizScene"),
  promptLabel: document.getElementById("promptLabel"),
  wordPrompt: document.getElementById("wordPrompt"),
  exampleSentence: document.getElementById("exampleSentence"),
  hintButton: document.getElementById("hintButton"),
  hintText: document.getElementById("hintText"),
  answerGrid: document.getElementById("answerGrid"),
  feedbackText: document.getElementById("feedbackText"),
  nextButton: document.getElementById("nextButton"),
  coachLine: document.getElementById("coachLine"),
  partOfSpeech: document.getElementById("partOfSpeech"),
  originText: document.getElementById("originText"),
  synonymsText: document.getElementById("synonymsText"),
  antonymsText: document.getElementById("antonymsText"),
  gradeMarker: document.getElementById("gradeMarker"),
  themeToggle: document.getElementById("themeToggle"),
  textToggle: document.getElementById("textToggle"),
  fontToggle: document.getElementById("fontToggle"),
  playStory: document.getElementById("playStory"),
  storyCaption: document.getElementById("storyCaption"),
  storyWordCard: document.getElementById("storyWordCard"),
  wordChips: document.querySelectorAll("[data-story-word]"),
  miniAnswers: document.querySelectorAll("[data-mini-answer]"),
  miniFeedback: document.getElementById("miniFeedback")
};

function currentQuestions() {
  return quizSets[state.mode].questions;
}

function currentQuestion() {
  return currentQuestions()[state.questionIndex];
}

function switchView(viewId) {
  els.views.forEach((view) => {
    view.classList.toggle("is-active", view.id === viewId);
  });

  els.navTabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.viewLink === viewId);
  });

  if (viewId !== "quiz") {
    clearInterval(state.timer);
  } else if (!state.roundComplete && !state.locked) {
    startTimer();
  }

  window.history.replaceState(null, "", `#${viewId}`);
  window.scrollTo(0, 0);
}

function startMode(mode) {
  state.mode = mode;
  resetRound();
  switchView("quiz");
}

function resetRound() {
  clearInterval(state.timer);
  state.questionIndex = 0;
  state.score = 0;
  state.streak = 0;
  state.correct = 0;
  state.answered = 0;
  state.roundComplete = false;
  renderQuestion();
}

function startTimer() {
  clearInterval(state.timer);
  state.timeLeft = maxTime;
  updateTimer();
  state.timer = setInterval(() => {
    state.timeLeft -= 1;
    updateTimer();
    if (state.timeLeft <= 0) {
      handleAnswer(-1);
    }
  }, 1000);
}

function updateTimer() {
  els.timeLeft.textContent = state.timeLeft;
  const progress = Math.max(0, state.timeLeft / maxTime);
  els.timerRing.style.strokeDashoffset = String(ringLength - ringLength * progress);
}

function renderQuestion() {
  const set = quizSets[state.mode];
  const question = currentQuestion();
  state.locked = false;
  state.timeLeft = maxTime;

  els.gameModeLabel.textContent = set.label;
  els.coachLine.textContent = set.coach;
  els.questionNumber.textContent = state.questionIndex + 1;
  els.questionTotal.textContent = currentQuestions().length;
  els.scoreValue.textContent = state.score.toLocaleString();
  els.streakValue.textContent = state.streak;
  els.difficultyValue.textContent = question.difficulty;
  els.promptLabel.textContent = question.prompt;
  els.wordPrompt.textContent = question.word;
  els.exampleSentence.textContent = question.example;
  els.hintText.textContent = "";
  els.feedbackText.textContent = "Pick the meaning that matches the cartoon scene.";
  els.partOfSpeech.textContent = question.part;
  els.originText.textContent = question.origin;
  els.synonymsText.textContent = question.synonyms;
  els.antonymsText.textContent = question.antonyms;
  els.quizScene.innerHTML = sceneSvg(question.scene);
  els.nextButton.disabled = true;
  els.nextButton.innerHTML = nextButtonMarkup("Next");

  els.answerGrid.innerHTML = "";
  question.answers.forEach((answer, index) => {
    const option = document.createElement("button");
    option.className = "answer-option";
    option.type = "button";
    option.dataset.answer = String(index);
    option.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span>${answer}</span>`;
    option.addEventListener("click", () => handleAnswer(index));
    els.answerGrid.appendChild(option);
  });

  updateTimer();
  startTimer();
}

function handleAnswer(index) {
  if (state.locked || state.roundComplete) return;

  clearInterval(state.timer);
  state.locked = true;
  state.answered += 1;

  const question = currentQuestion();
  const isCorrect = index === question.correct;
  const options = els.answerGrid.querySelectorAll(".answer-option");

  options.forEach((option, optionIndex) => {
    option.disabled = true;
    if (optionIndex === question.correct) option.classList.add("is-correct");
    if (optionIndex === index && !isCorrect) option.classList.add("is-wrong");
  });

  if (isCorrect) {
    state.correct += 1;
    state.streak += 1;
    const base = question.difficulty * 100;
    const speedBonus = Math.round((state.timeLeft / maxTime) * 100);
    const multiplier = streakMultiplier(state.streak);
    const points = Math.round((base + speedBonus) * multiplier);
    state.score += points;
    els.feedbackText.textContent = `Correct. +${points} points with ${multiplier}x streak power.`;
    els.coachLine.textContent = state.streak >= 5
      ? "That streak is live. Click is saving the celebration animation."
      : "Correct choice. Keep the pace smooth and accurate.";
  } else {
    state.streak = 0;
    const rightAnswer = question.answers[question.correct];
    els.feedbackText.textContent = index === -1
      ? `Time. The answer was ${rightAnswer}.`
      : `Not this time. The answer was ${rightAnswer}.`;
    els.coachLine.textContent = "Missed words go into the revisit list for spaced practice.";
  }

  els.scoreValue.textContent = state.score.toLocaleString();
  els.streakValue.textContent = state.streak;
  updateGradeMarker();
  els.nextButton.disabled = false;
}

function streakMultiplier(streak) {
  if (streak >= 10) return 2;
  if (streak >= 5) return 1.5;
  if (streak >= 3) return 1.2;
  return 1;
}

function nextQuestion() {
  if (state.roundComplete) {
    resetRound();
    return;
  }

  if (state.questionIndex < currentQuestions().length - 1) {
    state.questionIndex += 1;
    renderQuestion();
  } else {
    renderResults();
  }
}

function renderResults() {
  clearInterval(state.timer);
  state.roundComplete = true;
  const accuracy = state.answered ? Math.round((state.correct / state.answered) * 100) : 0;
  const grade = gradeFor(accuracy);
  els.promptLabel.textContent = "Round complete";
  els.wordPrompt.textContent = `${grade} Grade`;
  els.exampleSentence.textContent = `${state.correct}/${state.answered} correct with ${state.score.toLocaleString()} points.`;
  els.feedbackText.textContent = grade === "S"
    ? "Perfect round. Gold trophy animation unlocked."
    : "Words missed in this round are ready for review.";
  els.hintText.textContent = "";
  els.answerGrid.innerHTML = "";
  els.quizScene.innerHTML = resultsSvg(grade);
  els.nextButton.disabled = false;
  els.nextButton.innerHTML = nextButtonMarkup("Restart");
  els.coachLine.textContent = `Accuracy ${accuracy} percent. The next adaptive round will rebalance difficulty.`;
  updateGradeMarker(accuracy);
}

function gradeFor(score) {
  if (score >= 90) return "S";
  if (score >= 80) return "A";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  if (score >= 50) return "D";
  return "F";
}

function updateGradeMarker(forcedAccuracy) {
  const accuracy = typeof forcedAccuracy === "number"
    ? forcedAccuracy
    : state.answered
      ? Math.round((state.correct / state.answered) * 100)
      : 20;
  els.gradeMarker.style.left = `${Math.min(98, Math.max(2, accuracy))}%`;
}

function nextButtonMarkup(label) {
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    ${label}
  `;
}

function sceneSvg(scene) {
  const scenes = {
    ebullient: `
      <svg viewBox="0 0 560 420" aria-hidden="true">
        <rect width="560" height="420" rx="8" fill="#dff6ff"/>
        <rect y="300" width="560" height="120" fill="#b7efc5"/>
        <path d="M76 145h408" stroke="#ffca3a" stroke-width="12" stroke-dasharray="18 18" stroke-linecap="round"/>
        <circle cx="160" cy="212" r="54" fill="#ff8a1c" stroke="#111827" stroke-width="5"/>
        <circle cx="142" cy="200" r="7" fill="#111827"/><circle cx="180" cy="200" r="7" fill="#111827"/>
        <path d="M140 225c15 14 32 14 48 0" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <path d="M107 184c-36-34-50-68-40-104" fill="none" stroke="#ff8a1c" stroke-width="16" stroke-linecap="round"/>
        <path d="M214 184c39-30 55-62 48-98" fill="none" stroke="#ff8a1c" stroke-width="16" stroke-linecap="round"/>
        <path d="M132 266h58l20 78h-98l20-78Z" fill="#ffffff" stroke="#111827" stroke-width="5"/>
        <circle cx="360" cy="206" r="50" fill="#1b88f5" stroke="#111827" stroke-width="5"/>
        <circle cx="344" cy="196" r="7" fill="#111827"/><circle cx="377" cy="196" r="7" fill="#111827"/>
        <path d="M342 222c14 13 29 13 44 0" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <path d="M320 264h78l17 76H302l18-76Z" fill="#fff" stroke="#111827" stroke-width="5"/>
        <path d="M310 180l-56-55M407 180l62-51" stroke="#1b88f5" stroke-width="16" stroke-linecap="round"/>
        <path d="M87 78l19 17 25-39M438 88l25 12 12-31M285 70l18 23 22-23" fill="none" stroke="#25b66a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,
    dilapidated: `
      <svg viewBox="0 0 560 420" aria-hidden="true">
        <rect width="560" height="420" rx="8" fill="#eef8ff"/>
        <rect y="318" width="560" height="102" fill="#a7d8b8"/>
        <path d="M115 190l165-115 168 115v150H115V190Z" fill="#f7b267" stroke="#111827" stroke-width="6" stroke-linejoin="round"/>
        <path d="M96 194 280 66l187 128" fill="none" stroke="#7b4f33" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M195 166h70v70h-70v-70Zm112 0h70v70h-70v-70Z" fill="#dff6ff" stroke="#111827" stroke-width="5"/>
        <path d="M230 166v70M307 201h70" stroke="#111827" stroke-width="4"/>
        <path d="M236 270h78v70h-78v-70Z" fill="#7b4f33" stroke="#111827" stroke-width="5"/>
        <path d="M132 225h54M372 268h58M151 292h62" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
        <path d="M155 188l45 38m146-28 42 37M232 108l-13 40m118-44 21 51" stroke="#e23e57" stroke-width="7" stroke-linecap="round"/>
        <circle cx="434" cy="330" r="18" fill="#ff8a1c" stroke="#111827" stroke-width="4"/>
        <path d="M64 322c45 9 83 7 115-8" stroke="#25b66a" stroke-width="12" stroke-linecap="round"/>
      </svg>
    `,
    meticulous: `
      <svg viewBox="0 0 560 420" aria-hidden="true">
        <rect width="560" height="420" rx="8" fill="#fff4cf"/>
        <rect x="92" y="78" width="250" height="240" rx="8" fill="#ffffff" stroke="#111827" stroke-width="6"/>
        <path d="M126 130h177M126 174h177M126 218h126M126 262h177" stroke="#d8e2ef" stroke-width="10" stroke-linecap="round"/>
        <circle cx="392" cy="180" r="52" fill="#1b88f5" stroke="#111827" stroke-width="5"/>
        <circle cx="374" cy="170" r="7" fill="#111827"/><circle cx="412" cy="170" r="7" fill="#111827"/>
        <path d="M378 195c11 8 24 8 35 0" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <path d="M350 236h84l22 86H329l21-86Z" fill="#fff" stroke="#111827" stroke-width="5"/>
        <path d="M344 236c-40 8-72 26-96 56" fill="none" stroke="#1b88f5" stroke-width="15" stroke-linecap="round"/>
        <path d="M250 294l75-76" stroke="#ff8a1c" stroke-width="9" stroke-linecap="round"/>
        <circle cx="250" cy="294" r="10" fill="#25b66a" stroke="#111827" stroke-width="4"/>
        <path d="M405 95l10 22 24 3-18 16 6 24-22-13-22 13 6-24-18-16 24-3 10-22Z" fill="#ffca3a" stroke="#111827" stroke-width="4"/>
      </svg>
    `,
    resilient: `
      <svg viewBox="0 0 560 420" aria-hidden="true">
        <rect width="560" height="420" rx="8" fill="#dff6ff"/>
        <rect y="305" width="560" height="115" fill="#85d996"/>
        <path d="M106 120c47 45 102 51 164 18 70-37 132-22 184 43" fill="none" stroke="#9aa3ff" stroke-width="16" stroke-linecap="round"/>
        <path d="M275 320c-8-72 18-125 76-160" fill="none" stroke="#25b66a" stroke-width="16" stroke-linecap="round"/>
        <path d="M351 160c-2 52-29 86-80 103" fill="none" stroke="#25b66a" stroke-width="16" stroke-linecap="round"/>
        <path d="M309 212c35-24 70-28 105-12-18 34-50 48-96 42" fill="#b7efc5" stroke="#111827" stroke-width="5" stroke-linejoin="round"/>
        <path d="M273 260c-40-20-68-51-84-94 47-4 84 14 110 55" fill="#b7efc5" stroke="#111827" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="280" cy="142" r="48" fill="#ff8a1c" stroke="#111827" stroke-width="5"/>
        <circle cx="264" cy="134" r="6" fill="#111827"/><circle cx="297" cy="134" r="6" fill="#111827"/>
        <path d="M262 158c14 12 29 12 44 0" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <path d="M78 300h408" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
      </svg>
    `,
    chaotic: `
      <svg viewBox="0 0 560 420" aria-hidden="true">
        <rect width="560" height="420" rx="8" fill="#fff4cf"/>
        <rect y="300" width="560" height="120" fill="#f7b267"/>
        <path d="M92 250h375v70H92v-70Z" fill="#ffffff" stroke="#111827" stroke-width="6"/>
        <circle cx="254" cy="168" r="50" fill="#1b88f5" stroke="#111827" stroke-width="5"/>
        <circle cx="239" cy="158" r="7" fill="#111827"/><circle cx="273" cy="158" r="7" fill="#111827"/>
        <path d="M238 185c14-10 28-10 42 0" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <path d="M222 224h70l22 88H199l23-88Z" fill="#fff" stroke="#111827" stroke-width="5"/>
        <path d="M210 224l-74 47M297 224l88 31" stroke="#1b88f5" stroke-width="16" stroke-linecap="round"/>
        <circle cx="125" cy="275" r="23" fill="#ffca3a" stroke="#111827" stroke-width="4"/>
        <rect x="370" y="235" width="55" height="38" rx="8" fill="#25b66a" stroke="#111827" stroke-width="4" transform="rotate(18 397 254)"/>
        <path d="M87 118l56 27M420 105l-53 54M324 74l-18 72M455 196l-78-9" stroke="#e23e57" stroke-width="8" stroke-linecap="round"/>
        <circle cx="128" cy="118" r="12" fill="#ff8a1c"/><circle cx="422" cy="109" r="12" fill="#25b66a"/><circle cx="321" cy="79" r="12" fill="#5865e8"/>
      </svg>
    `,
    prowling: `
      <svg viewBox="0 0 560 420" aria-hidden="true">
        <rect width="560" height="420" rx="8" fill="#213149"/>
        <circle cx="452" cy="82" r="38" fill="#ffca3a"/>
        <rect y="310" width="560" height="110" fill="#31445f"/>
        <path d="M95 309h370" stroke="#d8e2ef" stroke-width="7" stroke-dasharray="12 16" stroke-linecap="round"/>
        <circle cx="242" cy="170" r="48" fill="#66b7ff" stroke="#111827" stroke-width="5"/>
        <circle cx="226" cy="162" r="7" fill="#111827"/><circle cx="261" cy="162" r="7" fill="#111827"/>
        <path d="M229 188c10 7 22 7 33 0" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <path d="M209 221h73l22 82H187l22-82Z" fill="#fff" stroke="#111827" stroke-width="5"/>
        <path d="M202 232c-62 9-96 32-102 68M287 232c48 4 78 24 89 58" fill="none" stroke="#66b7ff" stroke-width="15" stroke-linecap="round"/>
        <path d="M222 301c-28 13-52 30-72 51M277 301c35 7 60 22 75 44" stroke="#66b7ff" stroke-width="14" stroke-linecap="round"/>
        <path d="M78 156c35-34 75-47 119-38" fill="none" stroke="#9aa3ff" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 18"/>
      </svg>
    `
  };

  return scenes[scene] || scenes.ebullient;
}

function resultsSvg(grade) {
  return `
    <svg viewBox="0 0 560 420" aria-hidden="true">
      <rect width="560" height="420" rx="8" fill="#dff6ff"/>
      <rect y="300" width="560" height="120" fill="#b7efc5"/>
      <path d="M180 275h200v45H180v-45Z" fill="#ffca3a" stroke="#111827" stroke-width="6"/>
      <path d="M225 156h110v119H225V156Z" fill="#ff8a1c" stroke="#111827" stroke-width="6"/>
      <path d="M215 156h130l-26-72h-78l-26 72Z" fill="#ffca3a" stroke="#111827" stroke-width="6"/>
      <path d="M197 167c-54 1-86-24-96-76h76c4 37 22 62 54 76M363 167c54 1 86-24 96-76h-76c-4 37-22 62-54 76" fill="#ffca3a" stroke="#111827" stroke-width="6"/>
      <circle cx="280" cy="210" r="48" fill="#1b88f5" stroke="#111827" stroke-width="5"/>
      <text x="280" y="226" text-anchor="middle" font-family="Arial, sans-serif" font-size="48" font-weight="900" fill="#ffffff">${grade}</text>
      <path d="M114 79l25 18 27-38M407 73l23 23 32-45M289 69l17 24 25-24" fill="none" stroke="#25b66a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;
}

function applyPreferences() {
  const theme = localStorage.getItem("clicktionary-theme") || "light";
  const largeText = localStorage.getItem("clicktionary-large-text") === "true";
  const readable = localStorage.getItem("clicktionary-readable-font") === "true";
  document.documentElement.dataset.theme = theme;
  document.body.classList.toggle("large-text", largeText);
  document.body.classList.toggle("readable-font", readable);
}

function bindEvents() {
  els.links.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      switchView(link.dataset.viewLink);
    });
  });

  els.startRound.addEventListener("click", () => startMode("multiple"));

  els.modeCards.forEach((card) => {
    card.addEventListener("click", () => startMode(card.dataset.mode));
  });

  els.hintButton.addEventListener("click", () => {
    if (!state.roundComplete) {
      els.hintText.textContent = currentQuestion().hint;
    }
  });

  els.nextButton.addEventListener("click", nextQuestion);

  els.themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("clicktionary-theme", nextTheme);
  });

  els.textToggle.addEventListener("click", () => {
    const active = !document.body.classList.contains("large-text");
    document.body.classList.toggle("large-text", active);
    localStorage.setItem("clicktionary-large-text", String(active));
  });

  els.fontToggle.addEventListener("click", () => {
    const active = !document.body.classList.contains("readable-font");
    document.body.classList.toggle("readable-font", active);
    localStorage.setItem("clicktionary-readable-font", String(active));
  });

  els.playStory.addEventListener("click", playStoryCaptions);

  els.wordChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      els.wordChips.forEach((item) => item.classList.toggle("is-active", item === chip));
      const word = storyWords[chip.dataset.storyWord];
      els.storyWordCard.innerHTML = `<strong>${word[0]}</strong><span>${word[1]}</span>`;
    });
  });

  els.miniAnswers.forEach((button) => {
    button.addEventListener("click", () => {
      const isRight = button.dataset.miniAnswer === "right";
      els.miniFeedback.textContent = isRight
        ? "Correct. Dexterous means skillful movement."
        : "Try again. Look for the word about skillful hands.";
    });
  });
}

function playStoryCaptions() {
  let index = 0;
  els.playStory.disabled = true;
  els.storyCaption.textContent = storyCaptions[index];
  const storyTimer = setInterval(() => {
    index += 1;
    if (index >= storyCaptions.length) {
      clearInterval(storyTimer);
      els.playStory.disabled = false;
      return;
    }
    els.storyCaption.textContent = storyCaptions[index];
  }, 1800);
}

function boot() {
  applyPreferences();
  bindEvents();
  renderQuestion();
  clearInterval(state.timer);
  const initialView = ["dashboard", "quiz", "stories", "progress"].includes(location.hash.slice(1))
    ? location.hash.slice(1)
    : "dashboard";
  switchView(initialView);
}

boot();
