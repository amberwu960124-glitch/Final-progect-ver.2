function calculateImpact() {
  const distance = parseFloat(document.getElementById("distance").value) || 0;
  const cups = parseFloat(document.getElementById("cups").value) || 0;
  const boxes = parseFloat(document.getElementById("boxes").value) || 0;

  const co2Saved = (distance * 0.08 + cups * 0.05 + boxes * 0.1).toFixed(2);
  const plasticsAvoided = Math.round(cups + boxes);
  const treesEquivalent = (co2Saved / 20).toFixed(2);

  document.getElementById("co2Result").textContent = co2Saved;
  document.getElementById("plasticResult").textContent = plasticsAvoided;
  document.getElementById("treeResult").textContent = treesEquivalent;
  document.getElementById("resultBox").style.display = "block";
}

function updatePoints() {
  const checkboxes = document.querySelectorAll(".challenge-item");
  let total = 0;

  checkboxes.forEach((box) => {
    if (box.checked) {
      total += parseInt(box.getAttribute("data-points"), 10) || 0;
    }
  });

  document.getElementById("totalPoints").textContent = total;
}

const quizBank = [
  {
    q: "Which short-distance choice creates the lowest carbon footprint?",
    options: [
      { text: "Riding a scooter", correct: false },
      { text: "Walking or cycling", correct: true },
      { text: "Driving alone", correct: false }
    ],
    msg: "Correct! Walking or cycling produces zero tailpipe emissions."
  },
  {
    q: "Bringing a reusable cup helps reduce which type of waste?",
    options: [
      { text: "Single-use plastic and paper cups", correct: true },
      { text: "Electronic waste", correct: false },
      { text: "Metal scrap", correct: false }
    ],
    msg: "Correct! Reusable cups cut down single-use plastic and paper cup waste."
  },
  {
    q: "Which two UN SDGs does EcoMove focus on?",
    options: [
      { text: "SDG 1 & SDG 2", correct: false },
      { text: "SDG 3 & SDG 13", correct: true },
      { text: "SDG 7 & SDG 14", correct: false }
    ],
    msg: "Correct! EcoMove aligns with SDG 3 (Good Health) and SDG 13 (Climate Action)."
  },
  {
    q: "What is an easy way to cut down takeout plastic waste on busy study days?",
    options: [
      { text: "Bring a reusable lunchbox and refuse extra utensils", correct: true },
      { text: "Ask for extra plastic bags every time", correct: false },
      { text: "Order every item separately", correct: false }
    ],
    msg: "Correct! Bringing your own container and skipping extra disposables cuts waste fast."
  },
  {
    q: "Why does regular outdoor walking or running support sustainable living?",
    options: [
      { text: "It requires more fuel", correct: false },
      { text: "It boosts physical health while avoiding fossil-fuel trips", correct: true },
      { text: "It creates more packaging waste", correct: false }
    ],
    msg: "Correct! It improves fitness and replaces short motorized trips."
  },
  {
    q: "What does SDG 3 primarily promote?",
    options: [
      { text: "Good health and well-being", correct: true },
      { text: "Deep-sea mining", correct: false },
      { text: "Single-use packaging", correct: false }
    ],
    msg: "Correct! SDG 3 focuses on healthy lives and promoting well-being."
  },
  {
    q: "Which daily habit helps lower greenhouse gas emissions over time?",
    options: [
      { text: "Taking short rides for every small errand", correct: false },
      { text: "Walking to nearby campus spots and classes", correct: true },
      { text: "Throwing away reusable bottles", correct: false }
    ],
    msg: "Correct! Walking nearby trips avoids fuel emissions and adds daily movement."
  },
  {
    q: "What is a key benefit of tracking your weekly green habits?",
    options: [
      { text: "You can see your progress and stay motivated", correct: true },
      { text: "It forces you to buy more plastic", correct: false },
      { text: "It stops you from exercising", correct: false }
    ],
    msg: "Correct! Tracking makes small habits visible and easier to keep up."
  },
  {
    q: "When ordering takeout, what helps reduce unnecessary waste?",
    options: [
      { text: "Saying no to disposable chopsticks and plastic bags", correct: true },
      { text: "Taking extra napkins you do not need", correct: false },
      { text: "Using a new cup for every sip", correct: false }
    ],
    msg: "Correct! Skipping unneeded disposables reduces everyday trash."
  },
  {
    q: "Which pair of habits fits both green fitness and sustainable living?",
    options: [
      { text: "Jogging outdoors and carrying a refillable bottle", correct: true },
      { text: "Idling a car and buying bottled water daily", correct: false },
      { text: "Avoiding all movement and using extra bags", correct: false }
    ],
    msg: "Correct! Outdoor movement plus a refillable bottle supports both health and the climate."
  }
];

const QUESTIONS_PER_ROUND = 5;
let quizScore = 0;
let answeredQuestions = {};
let remainingPool = [];

function shuffleArray(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function drawNewQuestions() {
  if (remainingPool.length < QUESTIONS_PER_ROUND) {
    remainingPool = shuffleArray(quizBank);
  }
  const picked = remainingPool.splice(0, QUESTIONS_PER_ROUND);
  quizScore = 0;
  answeredQuestions = {};

  document.getElementById("quizScore").textContent = "0";
  document.getElementById("quizTotal").textContent = String(picked.length);

  const container = document.getElementById("quizContainer");
  if (!container) return;
  container.innerHTML = "";

  picked.forEach((item, idx) => {
    const qDiv = document.createElement("div");
    qDiv.className = "quiz-item";
    qDiv.style.marginBottom = "24px";
    qDiv.style.paddingBottom = "20px";
    if (idx < picked.length - 1) {
      qDiv.style.borderBottom = "1px solid #e2e8f0";
    }

    const title = document.createElement("h3");
    title.style.marginBottom = "12px";
    title.style.fontSize = "1.1rem";
    title.style.color = "var(--text-dark)";
    title.textContent = `${idx + 1}. ${item.q}`;

    const btnRow = document.createElement("div");
    btnRow.style.display = "flex";
    btnRow.style.flexWrap = "wrap";
    btnRow.style.gap = "10px";

    const fbId = `q_fb_${idx}`;
    const shuffledOptions = shuffleArray(item.options);

    shuffledOptions.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn";
      btn.textContent = opt.text;
      btn.onclick = () => checkQuiz(btn, opt.correct, fbId, item.msg);
      btnRow.appendChild(btn);
    });

    const feedback = document.createElement("p");
    feedback.id = fbId;
    feedback.style.marginTop = "10px";
    feedback.style.fontWeight = "bold";
    feedback.style.minHeight = "20px";

    qDiv.appendChild(title);
    qDiv.appendChild(btnRow);
    qDiv.appendChild(feedback);
    container.appendChild(qDiv);
  });
}

function checkQuiz(btn, isCorrect, feedbackId, correctMsg) {
  if (answeredQuestions[feedbackId]) return;
  answeredQuestions[feedbackId] = true;

  const feedback = document.getElementById(feedbackId);
  if (isCorrect) {
    btn.classList.add("correct");
    feedback.textContent = correctMsg;
    feedback.style.color = "#2e7d32";
    quizScore += 1;
    document.getElementById("quizScore").textContent = quizScore;
  } else {
    btn.classList.add("wrong");
    feedback.textContent = "Not quite — click Reset Quiz to try a new set of questions.";
    feedback.style.color = "#c62828";
  }
}

function resetQuiz() {
  drawNewQuestions();
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("quizContainer")) {
    drawNewQuestions();
  }
});