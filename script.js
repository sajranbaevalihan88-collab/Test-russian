const correctAnswers = {
  q1: "Б",
  q2: "А",
  q3: "В",
  q4: "В",
  q5: "Г",
  q6_1: "Г",
  q6_2: "А",
  q6_3: "Б",
  q6_4: "В",
  q7: "13 лет",
  q8: "парис",
  q9: "сонное зелье",
  q10: "карантин",
  q11: "Б",
  q12: "Б",
  q13: "В",
  q14: "В",
  q15: "Б"
};

const totalQuestions = 15;

const startBtn = document.getElementById("start-btn");
const quizSection = document.getElementById("quiz");
const quizForm = document.getElementById("quiz-form");
const resetBtn = document.getElementById("reset-btn");
const progressBar = document.getElementById("progress-bar");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const resultSection = document.getElementById("result");
const scoreValueSpan = document.getElementById("score-value");
const scoreMaxSpan = document.getElementById("score-max");
const scoreMessage = document.getElementById("score-message");

totalQuestionsSpan.textContent = String(totalQuestions);
scoreMaxSpan.textContent = String(totalQuestions);

startBtn.addEventListener("click", () => {
  quizSection.classList.remove("hidden");
  startBtn.textContent = "Продолжить тест";
  startBtn.classList.add("ghost");
  window.scrollTo({
    top: quizSection.offsetTop - 20,
    behavior: "smooth"
  });
});

function normalizeText(value) {
  if (!value) return "";
  return value
    .toString()
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function getFilledQuestionsCount() {
  let count = 0;

  for (let i = 1; i <= 5; i++) {
    const checked = quizForm.querySelector(`input[name="q${i}"]:checked`);
    if (checked) count++;
  }

  for (let i = 1; i <= 4; i++) {
    const select = quizForm.elements[`q6_${i}`];
    if (select && select.value) count++;
  }

  for (let i = 7; i <= 9; i++) {
    const input = quizForm.elements[`q${i}`];
    if (input && normalizeText(input.value)) count++;
  }

  const q10 = quizForm.elements["q10"];
  if (q10 && normalizeText(q10.value)) count++;

  for (let i = 11; i <= 15; i++) {
    const checked = quizForm.querySelector(`input[name="q${i}"]:checked`);
    if (checked) count++;
  }

  return count;
}

function updateProgress() {
  const filled = getFilledQuestionsCount();
  const percent = (filled / totalQuestions) * 100;
  progressBar.style.width = `${percent}%`;
  currentQuestionSpan.textContent = String(filled === 0 ? 1 : filled);
}

quizForm.addEventListener("input", updateProgress);

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();

  let score = 0;

  const allQuestionCards = quizForm.querySelectorAll(".question-card");
  allQuestionCards.forEach((card) => {
    card.classList.remove("correct", "incorrect");
    const fb = card.querySelector(".feedback");
    if (fb) {
      fb.textContent = "";
      fb.classList.remove("correct", "incorrect");
    }
  });

  const q1 = quizForm.querySelector('input[name="q1"]:checked');
  if (q1 && q1.value === correctAnswers.q1) {
    score++;
    setFeedback(1, true, "Верно: действие происходит в Вероне.");
  } else {
    setFeedback(1, false, "Неверно: правильный ответ — Верона.");
  }

  const q2 = quizForm.querySelector('input[name="q2"]:checked');
  if (q2 && q2.value === correctAnswers.q2) {
    score++;
    setFeedback(2, true, "Правильно: Капулетти и Монтекки.");
  } else {
    setFeedback(2, false, "Неверно: это семьи Капулетти и Монтекки.");
  }

  const q3 = quizForm.querySelector('input[name="q3"]:checked');
  if (q3 && q3.value === correctAnswers.q3) {
    score++;
    setFeedback(3, true, "Да, это Меркуцио.");
  } else {
    setFeedback(3, false, "Неверно: другом был Меркуцио.");
  }

  const q4 = quizForm.querySelector('input[name="q4"]:checked');
  if (q4 && q4.value === correctAnswers.q4) {
    score++;
    setFeedback(4, true, "Верно: Ромео изгнали за убийство Тибальта.");
  } else {
    setFeedback(4, false, "Неверно: причина — убийство Тибальта.");
  }

  const q5 = quizForm.querySelector('input[name="q5"]:checked');
  if (q5 && q5.value === correctAnswers.q5) {
    score++;
    setFeedback(5, true, "Да, их тайно обвенчал брат Лоренцо.");
  } else {
    setFeedback(5, false, "Неверно: их обвенчал брат Лоренцо.");
  }

  let correctMatch = 0;

  for (let i = 1; i <= 4; i++) {
    const name = `q6_${i}`;
    const select = quizForm.elements[name];
    const answer = select ? select.value : "";
    if (answer === correctAnswers[name]) {
      correctMatch++;
    }
  }

  const fbMatch = quizForm
    .querySelector('.quiz-block:nth-of-type(2) .feedback');

  if (correctMatch === 4) {
    score++;
    if (fbMatch) {
      fbMatch.textContent = "Отлично! Все пары подобраны верно.";
      fbMatch.classList.remove("incorrect");
      fbMatch.classList.add("correct");
    }
  } else {
    if (fbMatch) {
      fbMatch.textContent = `Верных соответствий: ${correctMatch} из 4.`;
      fbMatch.classList.remove("correct");
      fbMatch.classList.add("incorrect");
    }
  }

  const q7 = quizForm.elements.q7;
  if (normalizeText(q7.value) === normalizeText(correctAnswers.q7)) {
    score++;
    setFeedback(7, true, "Правильно: Джульетте 13 лет.");
  } else {
    setFeedback(7, false, "Неверно: Джульетте было 13 лет.");
  }

  const q8 = quizForm.elements.q8;
  if (normalizeText(q8.value).includes(correctAnswers.q8)) {
    score++;
    setFeedback(8, true, "Верно: родители готовили её к браку с Парисом.");
  } else {
    setFeedback(8, false, "Неверно: её хотели выдать замуж за Париса.");
  }

  const q9 = quizForm.elements.q9;
  if (normalizeText(q9.value).includes("зелье")) {
    score++;
    setFeedback(9, true, "Правильно: она выпила сонное зелье.");
  } else {
    setFeedback(9, false, "Неверно: Джульетта выпила сонное зелье.");
  }

  const q10 = quizForm.elements.q10;
  const q10Text = normalizeText(q10.value);
  if (q10Text.includes("карантин") || q10Text.includes("чума")) {
    score++;
    setFeedback(
      10,
      true,
      "Верно: из-за чумы (карантина) письмо не было доставлено."
    );
  } else {
    setFeedback(
      10,
      false,
      "Неверно: письмо не дошло из-за карантина во время чумы."
    );
  }

  const q11 = quizForm.querySelector('input[name="q11"]:checked');
  if (q11 && q11.value === correctAnswers.q11) {
    score++;
    setFeedback(11, true, "Да, главная тема — любовь и вражда.");
  } else {
    setFeedback(11, false, "Неверно: главное — любовь на фоне вражды.");
  }

  const q12 = quizForm.querySelector('input[name="q12"]:checked');
  if (q12 && q12.value === correctAnswers.q12) {
    score++;
    setFeedback(12, true, "Правильно: Ромео погиб от яда.");
  } else {
    setFeedback(12, false, "Неверно: Ромео отравился ядом.");
  }

  const q13 = quizForm.querySelector('input[name="q13"]:checked');
  if (q13 && q13.value === correctAnswers.q13) {
    score++;
    setFeedback(13, true, "Верно: Джульетта заколола себя кинжалом.");
  } else {
    setFeedback(13, false, "Неверно: Джульетта заколола себя кинжалом.");
  }

  const q14 = quizForm.querySelector('input[name="q14"]:checked');
  if (q14 && q14.value === correctAnswers.q14) {
    score++;
    setFeedback(14, true, "Да, семьи в конце примиряются.");
  } else {
    setFeedback(14, false, "Неверно: трагедия завершилась примирением семей.");
  }

  const q15 = quizForm.querySelector('input[name="q15"]:checked');
  if (q15 && q15.value === correctAnswers.q15) {
    score++;
    setFeedback(15, true, "Правильно: жанр произведения — трагедия.");
  } else {
    setFeedback(15, false, "Неверно: «Ромео и Джульетта» — трагедия.");
  }

  scoreValueSpan.textContent = String(score);
  showResult(score);
  updateProgress();
});

function setFeedback(questionNumber, isCorrect, message) {
  const card = quizForm.querySelector(`.question-card[data-question="${questionNumber}"]`);
  if (!card) return;
  const fb = card.querySelector(".feedback");
  if (!fb) return;

  fb.textContent = message;
  fb.classList.remove("correct", "incorrect");
  card.classList.remove("correct", "incorrect");

  if (isCorrect) {
    fb.classList.add("correct");
    card.classList.add("correct");
  } else {
    fb.classList.add("incorrect");
    card.classList.add("incorrect");
  }
}

function showResult(score) {
  resultSection.classList.remove("hidden");

  const percent = (score / totalQuestions) * 100;
  let message = "";

  if (percent === 100) {
    message = "Великолепно! Вы отлично знаете трагедию «Ромео и Джульетта».";
  } else if (percent >= 80) {
    message = "Очень хорошо! Осталось совсем немного до идеала.";
  } else if (percent >= 50) {
    message = "Неплохо! Вы помните основные события, но можно освежить детали.";
  } else {
    message = "Пока результат скромный. Попробуйте перечитать трагедию и пройти тест снова.";
  }

  scoreMessage.textContent = message;
}

resetBtn.addEventListener("click", () => {
  quizForm.reset();
  resultSection.classList.add("hidden");

  const cards = quizForm.querySelectorAll(".question-card");
  cards.forEach((card) => {
    card.classList.remove("correct", "incorrect");
    const fb = card.querySelector(".feedback");
    if (fb) {
      fb.textContent = "";
      fb.classList.remove("correct", "incorrect");
    }
  });

  const fbMatch = quizForm
    .querySelector('.quiz-block:nth-of-type(2) .feedback');
  if (fbMatch) {
    fbMatch.textContent = "";
    fbMatch.classList.remove("correct", "incorrect");
  }

  progressBar.style.width = "0%";
  currentQuestionSpan.textContent = "1";
});

