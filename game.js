// ===============================
// DATA SOAL TEBak-TEBAKAN
// ===============================
const questions = [
  {
    question: "Apa ibu kota Indonesia?",
    answers: ["Bandung", "Surabaya", "Jakarta", "Medan"],
    correct: 2
  },
  {
    question: "5 x 3 = ?",
    answers: ["8", "10", "15", "20"],
    correct: 2
  },
  {
    question: "Hewan yang bisa terbang adalah?",
    answers: ["Kucing", "Burung", "Ikan", "Kuda"],
    correct: 1
  }
];

// ===============================
// VARIABEL GAME
// ===============================
let currentQuestion = 0;
let score = 0;

// ===============================
// AMBIL ELEMENT HTML
// ===============================
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const scoreEl = document.getElementById("score");

// ===============================
// FUNGSI LOAD SOAL
// ===============================
function loadQuestion() {
  answersEl.innerHTML = "";

  questionEl.textContent = questions[currentQuestion].question;

  questions[currentQuestion].answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.onclick = () => checkAnswer(index);
    answersEl.appendChild(button);
  });
}

// ===============================
// CEK JAWABAN
// ===============================
function checkAnswer(index) {
  if (index === questions[currentQuestion].correct) {
    score++;
    alert("Jawaban BENAR 🎉");
  } else {
    alert("Jawaban SALAH ❌");
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    endGame();
  }

  scoreEl.textContent = "Skor: " + score;
}

// ===============================
// AKHIR GAME
// ===============================
function endGame() {
  questionEl.textContent = "Game Selesai!";
  answersEl.innerHTML = "";
  scoreEl.textContent = "Skor Akhir: " + score;
}

// ===============================
// MULAI GAME
// ===============================
loadQuestion();