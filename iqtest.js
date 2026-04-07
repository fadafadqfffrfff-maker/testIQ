const correctAnswers = {
  q1: '10',
  q2: '16',
  q3: '15',
  q4: '80',
  q5: '13',
  q6: '8',
  q7: 'ayam',
  q8: '2',
  q9: 'C',
  q10: '36',
  q11: '2',
  q12: 'ikan',
  q13: 'I',
  q14: '20',
  q15: 'ritme',
  q16: '49',
  q17: '32',
  q18: 'planet',
  q19: '21',
};

const form = document.getElementById('iqForm');
const questionItems = Array.from(document.querySelectorAll('.questions li'));
const nextButton = document.getElementById('nextButton');
const progressCounter = document.getElementById('currentQuestion');
const submitButton = document.querySelector('.submit-button');
const startButton = document.getElementById('startButton');
let currentIndex = 0;

function getSelectedValue(name) {
  const element = document.querySelector(`input[name="${name}"]:checked`);
  return element ? element.value : null;
}

function showQuestion(index) {
  questionItems.forEach((item, i) => {
    item.classList.toggle('active', i === index);
  });
  progressCounter.textContent = index + 1;
  if (index === questionItems.length - 1) {
    nextButton.classList.add('hide-element');
    submitButton.classList.remove('hide-element');
  } else {
    nextButton.classList.remove('hide-element');
    submitButton.classList.add('hide-element');
  }
}

function isCurrentAnswered() {
  const questionName = questionItems[currentIndex].querySelector('input[type="radio"]').name;
  return !!getSelectedValue(questionName);
}

nextButton.addEventListener('click', () => {
  if (!isCurrentAnswered()) {
    alert('Jawab soal ini dulu sebelum lanjut ke soal berikutnya.');
    return;
  }
  if (currentIndex < questionItems.length - 1) {
    currentIndex += 1;
    showQuestion(currentIndex);
  }
});

function showResult(score, message) {
  // Sembunyikan form quiz
  form.classList.add('hidden');
  
  // Tampilkan hasil di area utama
  const quizPage = document.querySelector('.quiz-page');
  quizPage.innerHTML = `
    <div class="result">
      <h2>Hasil Tes IQ</h2>
      <p>Skor kamu: <strong>${score}</strong> / 100</p>
      <p>${message}</p>
      <button id="restartButton" class="start-button">Coba Lagi</button>
    </div>
  `;
  
  // Tambahkan event listener untuk tombol coba lagi
  document.getElementById('restartButton').addEventListener('click', () => {
    location.reload();
  });
}

function getIqMessage(score) {
  if (score === 0) {
    return 'Jawaban soal ke-20 memilih NO, jadi IQ kamu dihitung 0.';
  }
  if (score <= 40) {
    return 'IQ kamu berada di kategori rendah. Coba lagi untuk meningkatkan fokus dan logika.';
  }
  if (score <= 70) {
    return 'IQ kamu berada di kategori rata-rata. Bagus, tapi masih bisa lebih baik.';
  }
  if (score <= 90) {
    return 'IQ kamu di atas rata-rata. Hebat, kemampuan logikamu kuat.';
  }
  return 'IQ kamu tinggi! Kamu menjawab sebagian besar soal dengan benar.';
}

form.addEventListener('submit', event => {
  event.preventDefault();

  const answers = {};
  let missing = false;

  for (let i = 1; i <= 20; i += 1) {
    const key = `q${i}`;
    const value = getSelectedValue(key);
    if (!value) {
      missing = true;
      break;
    }
    answers[key] = value;
  }

  if (missing) {
    alert('Jawab semua soal dulu sebelum melihat hasil.');
    return;
  }

  if (answers.q20 === 'no') {
    showResult(0, getIqMessage(0));
    return;
  }

  let score = 0;
  for (let i = 1; i <= 19; i += 1) {
    const key = `q${i}`;
    if (answers[key] === correctAnswers[key]) {
      score += 5;
    }
  }

  score += 5; // Soal ke-20 benar jika memilih iya
  const message = getIqMessage(score);
  showResult(score, message);
});

startButton.addEventListener('click', () => {
  startButton.style.display = 'none';
  form.classList.remove('hidden');
  showQuestion(currentIndex);
});
