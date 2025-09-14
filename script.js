const quotes = {
  short: [
    "Typing is fun.",
    "Speed matters.",
    "Practice daily.",
    "Fast fingers win.",
    "Keep calm and type on.",
    "Accuracy counts.",
    "Type with focus.",
    "Learn to type quickly.",
    "Short texts are easy.",
    "Quick fingers help.",
    "Focus on every key.",
    "Errors slow you down.",
    "Type without looking.",
    "Speed plus accuracy.",
    "Warm up your fingers.",
    "Typing is a skill.",
    "Use proper posture.",
    "Stay consistent.",
    "Concentrate and type.",
    "Timing is important."
  ],
  medium: [
    "Typing fast and accurately is a valuable skill for everyone in the modern digital world.",
    "The quick brown fox jumps over the lazy dog while the sun sets over the mountains.",
    "Programming requires speed and precision in typing to avoid errors and maintain efficiency.",
    "Consistency and practice are key to improving your typing speed over time.",
    "Learning to type without looking at the keyboard boosts productivity significantly.",
    "Typing regularly helps build muscle memory and finger coordination.",
    "Focus on accuracy before speed to improve long-term performance.",
    "Practice different sentences daily to adapt to new words and structures.",
    "Avoid looking at the keys to strengthen touch typing skills.",
    "Short daily sessions improve typing speed more than long infrequent ones.",
    "Using proper fingers for each key ensures efficiency and reduces fatigue.",
    "Typing tests can help track your progress and identify weak areas.",
    "Accuracy percentage is crucial to maintain while increasing WPM.",
    "Proper posture and ergonomics prevent strain during long typing sessions.",
    "Typing drills can include punctuation, capitalization, and special characters.",
    "Using diverse vocabulary in practice improves adaptability in typing tasks.",
    "Time yourself to simulate real-world deadlines and work pressure.",
    "Typing games can make practice engaging while still effective.",
    "Focus on rhythm and smoothness rather than just speed.",
    "Every typing mistake teaches you to be more careful and precise."
  ],
  long: [
    "Typing speed is an essential part of digital communication, and improving it helps you work faster, with greater efficiency and confidence. Developing muscle memory in your fingers allows you to type more accurately and smoothly over time.",
    "Accuracy is just as important as speed, because mistakes slow you down and reduce the quality of your communication. Practicing regularly with challenging texts can greatly enhance your typing performance and confidence.",
    "In a professional environment, fast typing skills can save hours of work per week. Understanding the balance between speed and accuracy ensures that you are both efficient and precise when handling written tasks.",
    "Typing tests that include longer sentences and paragraphs help simulate real-world scenarios. They provide an opportunity to practice punctuation, capitalization, and overall typing rhythm under time constraints.",
    "By gradually increasing the length and complexity of texts, one can significantly improve typing endurance and mental focus, which are essential skills in many modern professions.",
    "Practicing typing for different subjects, like science, literature, or news articles, broadens your adaptability and vocabulary usage.",
    "Consistent practice can reduce errors while maintaining or increasing typing speed, leading to better performance in exams and professional work.",
    "Typing challenges that combine punctuation, numbers, and symbols test precision and finger agility effectively.",
    "Endurance tests with long paragraphs enhance concentration and train you to avoid fatigue during long typing tasks.",
    "Setting personal records and goals motivates you to improve progressively over time.",
    "Typing in various languages, if possible, expands cognitive flexibility and multitasking skills.",
    "Regularly switching between different text styles helps maintain interest and challenges your adaptability.",
    "Timed typing exercises teach you to handle pressure and maintain accuracy under deadlines.",
    "Typing fluently while thinking critically improves efficiency in both professional and academic contexts.",
    "Exploring typing software or online platforms introduces interactive ways to enhance skill.",
    "Focus on correcting your mistakes immediately during practice to strengthen learning.",
    "Use both hands evenly and practice difficult letter combinations to improve coordination.",
    "Tracking metrics such as WPM, accuracy, and mistakes helps identify areas needing attention.",
    "Avoid rushing; controlled typing leads to faster and more accurate results over time.",
    "Combining typing with reading comprehension exercises can improve speed and understanding simultaneously."
  ]
};

const quoteEl = document.getElementById("quote");
const inputArea = document.getElementById("inputArea");
const timerEl = document.getElementById("timer");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const mistakesEl = document.getElementById("mistakes");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const endBtn = document.getElementById("endBtn");
const progressBar = document.getElementById("progressBar");
const leaderboard = document.getElementById("leaderboard");
const themeToggle = document.getElementById("themeToggle");
const timeSelect = document.getElementById("timeSelect");
const customTime = document.getElementById("customTime");
const lengthSelect = document.getElementById("lengthSelect");

let timer = 60, timeLeft, timerInterval;
let currentQuote = "";
let mistakes = 0, isRunning = false;

function loadQuote() {
  const len = lengthSelect.value;
  const arr = quotes[len];
  currentQuote = arr[Math.floor(Math.random() * arr.length)];
  quoteEl.innerHTML = currentQuote.split("").map(ch => `<span>${ch}</span>`).join("");
  quoteEl.querySelector("span").classList.add("current");
}

function startTest() {
  const customVal = parseInt(customTime.value);
  timeLeft = !isNaN(customVal) && customVal > 0 ? customVal : parseInt(timeSelect.value);
  timer = timeLeft;
  timerEl.textContent = timeLeft;
  mistakes = 0;
  mistakesEl.textContent = 0;
  wpmEl.textContent = 0;
  accuracyEl.textContent = 100;
  inputArea.value = "";
  inputArea.disabled = false;
  inputArea.focus();
  startBtn.disabled = true;
  stopBtn.disabled = false;
  endBtn.disabled = false;
  loadQuote();
  isRunning = true;
  timerInterval = setInterval(updateTimer,1000);
}

function stopTest() {
  clearInterval(timerInterval);
  isRunning = false;
  inputArea.disabled = true;
  startBtn.disabled = false;
  stopBtn.disabled = true;
  endBtn.disabled = true;
}

function endTest() {
  clearInterval(timerInterval);
  isRunning = false;
  inputArea.disabled = true;
  startBtn.disabled = false;
  stopBtn.disabled = true;
  endBtn.disabled = true;
  calculateResults();
}

function updateTimer() {
  if (timeLeft > 0) {
    timeLeft--;
    timerEl.textContent = timeLeft;
    progressBar.style.width = (timeLeft/timer*100) + "%";
  } else {
    endTest();
  }
}

function calculateResults() {
  const typedText = inputArea.value.trim();
  const wordsTyped = typedText.split(" ").filter(w => w.length>0).length;
  const wpm = Math.round((wordsTyped / (timer/60)) || 0);
  wpmEl.textContent = wpm;
  accuracyEl.textContent = Math.max(0,Math.round(((typedText.length - mistakes)/typedText.length)*100)) || 0;
  addToLeaderboard(wpm,accuracyEl.textContent,mistakes);
}

function addToLeaderboard(wpm,accuracy,mistakes) {
  const li = document.createElement("li");
  li.textContent = `⚡ ${wpm} WPM | 🎯 ${accuracy}% | ❌ ${mistakes}`;
  leaderboard.prepend(li);
  if (leaderboard.childElementCount>10) leaderboard.removeChild(leaderboard.lastChild);
}

inputArea.addEventListener("input", () => {
  const spanArr = quoteEl.querySelectorAll("span");
  const typed = inputArea.value.split("");
  mistakes = 0;
  spanArr.forEach((chSpan,idx) => {
    chSpan.classList.remove("current");
    if (typed[idx]==null) {
      chSpan.classList.remove("correct","incorrect");
    } else if (typed[idx]===chSpan.innerText) {
      chSpan.classList.add("correct");
      chSpan.classList.remove("incorrect");
    } else {
      chSpan.classList.add("incorrect");
      chSpan.classList.remove("correct");
      mistakes++;
    }
  });
  if (typed.length < spanArr.length) {
    spanArr[typed.length].classList.add("current");
  }
  mistakesEl.textContent = mistakes;
});

inputArea.addEventListener("keydown", e => {
  if (e.key==="Enter" && isRunning) {
    e.preventDefault();
    endTest();
  }
});

startBtn.addEventListener("click",startTest);
stopBtn.addEventListener("click",stopTest);
endBtn.addEventListener("click",endTest);
themeToggle.addEventListener("click",() => {
  document.body.classList.toggle("dark");
});
