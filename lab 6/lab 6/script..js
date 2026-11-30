const questions = [
  {
    question: "Which HTML tag is used to include JavaScript code?",
    options: ["<js>", "<script>", "<javascript>", "<code>"],
    answer: "<script>"
  },
  {
    question: "Which method selects an HTML element by its ID?",
    options: [
      "getElementsByClassName()",
      "querySelectorAll()",
      "getElementById()",
      "getElementsByTagName()"
    ],
    answer: "getElementById()"
  },
  {
    question: "Which built-in method stops the default browser action for an event?",
    options: [
      "event.stop()",
      "event.preventDefault()",
      "event.cancel()",
      "event.blockDefault()"
    ],
    answer: "event.preventDefault()"
  },
  {
    question: "Which Math method rounds a number downward to the nearest integer?",
    options: ["Math.ceil()", "Math.round()", "Math.floor()", "Math.random()"],
    answer: "Math.floor()"
  },
  {
    question: "Where does client-side validation take place?",
    options: [
      "On the web server",
      "In the database",
      "In the user's web browser",
      "In the DNS server"
    ],
    answer: "In the user's web browser"
  }
];

const QUESTION_TIME = 15;
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = QUESTION_TIME;
let timerInterval = null;
let answerSubmitted = false;

const startBtn = document.getElementById("start-btn");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const questionCounterEl = document.getElementById("question-counter");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const feedbackTextEl = document.getElementById("feedback-text");
const timerEl = document.getElementById("timer");
const scoreDisplayEl = document.getElementById("score-display");

function shuffleQuestions() {
  const copy = [...questions];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startTimer() {
  clearInterval(timerInterval);
  timeLeft = QUESTION_TIME;
  timerEl.textContent = `Time Left: ${timeLeft}s`;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time Left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (!answerSubmitted) {
        feedbackTextEl.textContent = `Time's up! Correct answer: ${shuffledQuestions[currentQuestionIndex].answer}`;
        feedbackTextEl.className = "incorrect";
        answerSubmitted = true;
        disableOptions();
        submitBtn.classList.add("hidden");
        nextBtn.classList.remove("hidden");
      }
    }
  }, 1000);
}

function displayQuestion() {
  answerSubmitted = false;
  feedbackTextEl.textContent = "";
  feedbackTextEl.className = "";

  const currentQ = shuffledQuestions[currentQuestionIndex];
  questionCounterEl.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
  questionTextEl.textContent = currentQ.question;
  optionsContainerEl.innerHTML = "";

  currentQ.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "option-label";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "quizOption";
    radio.value = option;
    radio.id = `option-${index}`;

    const span = document.createElement("span");
    span.textContent = option;

    label.appendChild(radio);
    label.appendChild(span);
    optionsContainerEl.appendChild(label);
  });

  submitBtn.classList.remove("hidden");
  nextBtn.classList.add("hidden");
  startTimer();
}

function disableOptions() {
  const radios = document.querySelectorAll('input[name="quizOption"]');
  radios.forEach((radio) => {
    radio.disabled = true;
  });
}

function checkAnswer() {
  if (answerSubmitted) return;

  const selected = document.querySelector('input[name="quizOption"]:checked');
  if (!selected) {
    feedbackTextEl.textContent = "Please select an answer before submitting.";
    feedbackTextEl.className = "incorrect";
    return;
  }

  clearInterval(timerInterval);
  answerSubmitted = true;
  disableOptions();

  const currentQ = shuffledQuestions[currentQuestionIndex];
  if (selected.value === currentQ.answer) {
    score++;
    scoreDisplayEl.textContent = `Score: ${score}`;
    feedbackTextEl.textContent = "Correct! Well done.";
    feedbackTextEl.className = "correct";
  } else {
    feedbackTextEl.textContent = `Incorrect. Correct answer: ${currentQ.answer}`;
    feedbackTextEl.className = "incorrect";
  }

  submitBtn.classList.add("hidden");
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < shuffledQuestions.length) {
    displayQuestion();
  } else {
    clearInterval(timerInterval);
    questionCounterEl.textContent = "Quiz Completed";
    questionTextEl.textContent = "You have finished all the questions!";
    optionsContainerEl.innerHTML = "";
    feedbackTextEl.textContent = `Final Score: ${score} / ${shuffledQuestions.length}`;
    feedbackTextEl.className = "correct";
    scoreDisplayEl.textContent = `Final Score: ${score} / ${shuffledQuestions.length}`;
    submitBtn.classList.add("hidden");
    nextBtn.classList.add("hidden");
    startBtn.textContent = "Restart Quiz";
    startBtn.classList.remove("hidden");
  }
}

function startQuiz() {
  score = 0;
  currentQuestionIndex = 0;
  scoreDisplayEl.textContent = `Score: ${score}`;
  shuffledQuestions = shuffleQuestions();
  startBtn.classList.add("hidden");
  displayQuestion();
}
```[cite: 14, 15]