const textData = {
  ja: {
    startTitle: "インドネシアクイズ",
    startSubtitle: "インドネシアに関する全5問の短いクイズです",
    startBtn: "クイズスタート",
    finishBtn: "クイズを終了",
    restartBtn: "メニューに戻る",
    qPrefix: "",
    rewards: [
      {
        title: "ヤバイですね！",
        desc: "お好きなインドネシアのスナックをお持ち帰りください。",
      },
      {
        title: "ナイスファイト！",
        desc: "お好きなインドネシアのスナックをお持ち帰りください。",
      },
      {
        title: "よくできました！",
        desc: "お好きなインドネシアのスナックをお持ち帰りください。",
      },
      {
        title: "素晴らしい！",
        desc: "お好きなインドネシアのスナックをお持ち帰りください。",
      },
      {
        title: "あと一歩！",
        desc: "お好きなインドネシアのスナックをお持ち帰りください。",
      },
      {
        title: "エクセレント！",
        desc: "お好きなインドネシアのスナックをお持ち帰りください。",
      },
    ],
    questions: [
      {
        q: "インドネシア発祥の「コピ・ルアク」は世界で最も高価なコーヒーの一つです。何がそんなに特別なのでしょうか？",
        options: [
          "活火山の灰で焙煎されている",
          "海水で抽出されている",
          "ジャコウネコに食べられ、ウンチとして出てきた豆を使っている",
        ],
        answer: 2,
        explanation:
          "ジャコウネコがコーヒーの実を食べ、消化されずにウンチとして出てきた豆を使っています！ジャコウネコの胃袋で発酵することで、独特のまろやかな風味が生まれるのです。",
      },
      {
        q: "世界最大のトカゲであるコモドオオトカゲは、実際に何を食べているでしょうか？",
        options: [
          "トロピカルフルーツや葉っぱだけ",
          "小さな虫やクモ",
          "水牛やシカなどの巨大な動物を丸ごと",
        ],
        answer: 2,
        explanation:
          "彼らは強力な毒と鋭い牙を持ち、自分よりはるかに大きな水牛やシカなどの獲物を倒して丸呑みにしてしまう、恐るべきハンターなのです！",
      },
      {
        q: "インドネシア全土でいくつの異なる現地語が話されているでしょうか？",
        options: ["約30言語", "約150言語", "約700言語"],
        answer: 2,
        explanation:
          "正確には718もの言語が公式に確認されています！驚くほど多様な民族が共生するインドネシアは、世界で2番目に言語の数が多い国として知られています。",
      },
      {
        q: "インドネシアの有名なインスタントラーメン「インドミー」は、どの意外な国で国民の主食と考えられるほど人気があるでしょうか？",
        options: ["ナイジェリア", "ブラジル", "カナダ"],
        answer: 0,
        explanation:
          "実はナイジェリアのインスタントラーメン市場の約70%をインドミーが占めています！すっかり現地の食文化に根付き、国民食として愛されているのです。",
      },
      {
        q: "インドネシアは「環太平洋火山帯」に位置しています。活火山はいくつあるでしょうか？",
        options: ["約10", "約50", "約100"],
        answer: 2,
        explanation:
          "正確には127もの活火山が存在し、世界最多を記録しています！この活発な火山活動こそが、インドネシアの驚くほど豊かで肥沃な土壌を生み出しているのです。",
      },
    ],
  },
  en: {
    startTitle: "Indonesia Quiz",
    startSubtitle: "Short quiz with 5 questions about Indonesia",
    startBtn: "Start Quiz",
    finishBtn: "Finish Quiz",
    restartBtn: "Back to Menu",
    qPrefix: "",
    rewards: [
      { title: "Yabai Desu!", desc: "You may take any Indonesian snack." },
      { title: "Nice Try!", desc: "You may take any Indonesian snack." },
      { title: "Good Job!", desc: "You may take any Indonesian snack." },
      { title: "Great Job!", desc: "You may take any Indonesian snack." },
      { title: "Almost perfect!", desc: "You may take any Indonesian snack." },
      { title: "Excellent!", desc: "You may take any Indonesian snack." },
    ],
    questions: [
      {
        q: "Kopi Luwak is one of the most expensive coffees in the world, originating in Indonesia. What makes it so unique?",
        options: [
          "It is roasted in active volcanic ash",
          "It is brewed with seawater",
          "It is digested and pooped out by a civet cat",
        ],
        answer: 2,
        explanation:
          "Palm civets eat the coffee cherries and excrete the beans! The unique fermentation in their stomach gives the coffee its smooth, famous flavor.",
      },
      {
        q: "What does the Komodo Dragon, the world's largest lizard, actually eat?",
        options: [
          "Just tropical fruits and leaves",
          "Tiny bugs and spiders",
          "Entire water buffaloes and deer",
        ],
        answer: 2,
        explanation:
          "With their venomous bite and immense strength, these giant lizards are capable of taking down and devouring prey much larger than themselves!",
      },
      {
        q: "How many different local languages are spoken across Indonesia?",
        options: ["Around 30", "Around 150", "Around 700"],
        answer: 2,
        explanation:
          "The Indonesian government officially recognizes exactly 718 regional languages! Thanks to its incredibly diverse ethnic landscape, Indonesia boasts the second-highest number of indigenous languages in the world.",
      },
      {
        q: "Indonesia's famous 'Indomie' instant noodles are so popular that they are considered a national staple food in which unexpected country?",
        options: ["Nigeria", "Brazil", "Canada"],
        answer: 0,
        explanation:
          "Indomie is an absolute sensation in Nigeria! It controls over 70% of the country's instant noodle market and has become an everyday national staple.",
      },
      {
        q: "Indonesia sits on the 'Ring of Fire'. How many active volcanoes does it have?",
        options: ["Around 10", "Around 50", "Around 100"],
        answer: 2,
        explanation:
          "Indonesia holds the world record with exactly 127 active volcanoes! This intense geothermal activity is exactly what makes the country's soil so incredibly fertile and lush.",
      },
    ],
  },
};

let currentLang = "ja";
let score = 0;
let answeredCount = 0;
let randomizedOrder = [];
let questionStates = [];
let randomizedOptionsMap = {};

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const endScreen = document.getElementById("end-screen");

function setLanguage(lang) {
  currentLang = lang;

  document.getElementById("lang-ja").classList.remove("active");
  document.getElementById("lang-en").classList.remove("active");
  document.getElementById(`lang-${lang}`).classList.add("active");

  const data = textData[lang];

  document.getElementById("start-title").innerText = data.startTitle;
  document.getElementById("start-subtitle").innerText = data.startSubtitle;
  document.getElementById("start-btn").innerText = data.startBtn;
  document.getElementById("finish-btn").innerText = data.finishBtn;
  document.getElementById("restart-btn").innerText = data.restartBtn;

  if (!quizScreen.classList.contains("hidden")) {
    randomizedOrder.forEach((originalIndex, displayIndex) => {
      const qData = data.questions[originalIndex];

      document.getElementById(`q-title-${originalIndex}`).innerText =
        `${displayIndex + 1}. ${qData.q}`;

      randomizedOptionsMap[originalIndex].forEach((originalOptIndex) => {
        document.getElementById(
          `q-opt-${originalIndex}-${originalOptIndex}`,
        ).innerText = qData.options[originalOptIndex];
      });

      if (questionStates[originalIndex] !== null) {
        document.getElementById(`q-feedback-${originalIndex}`).innerText =
          qData.explanation;
      }
    });
  }

  if (!endScreen.classList.contains("hidden")) {
    document.getElementById("reward-title").innerText =
      data.rewards[score].title;
    document.getElementById("reward-desc").innerText = data.rewards[score].desc;
  }
}

function shuffleArray(array) {
  let shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function startQuiz() {
  const indices = [0, 1, 2, 3, 4];
  randomizedOrder = shuffleArray(indices);

  score = 0;
  answeredCount = 0;
  questionStates = [null, null, null, null, null];
  randomizedOptionsMap = {};

  indices.forEach((i) => {
    randomizedOptionsMap[i] = shuffleArray([0, 1, 2]);
  });

  startScreen.classList.add("hidden");
  endScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  document.getElementById("finish-btn").classList.add("hidden");
  renderQuestions();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestions() {
  const container = document.getElementById("questions-container");
  container.innerHTML = "";
  const data = textData[currentLang];

  randomizedOrder.forEach((originalIndex, displayIndex) => {
    const q = data.questions[originalIndex];
    const card = document.createElement("div");
    card.className = "question-card";
    card.style.animation = `slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${displayIndex * 0.1}s forwards`;

    const title = document.createElement("h2");
    title.id = `q-title-${originalIndex}`;
    title.innerText = `${displayIndex + 1}. ${q.q}`;
    card.appendChild(title);

    const optionsDiv = document.createElement("div");

    randomizedOptionsMap[originalIndex].forEach((originalOptIndex) => {
      const opt = q.options[originalOptIndex];
      const btn = document.createElement("button");
      btn.id = `q-opt-${originalIndex}-${originalOptIndex}`;
      btn.className = "btn";
      btn.innerText = opt;
      btn.onclick = () => checkAnswer(originalIndex, originalOptIndex, card);
      optionsDiv.appendChild(btn);
    });

    card.appendChild(optionsDiv);

    const feedback = document.createElement("div");
    feedback.id = `q-feedback-${originalIndex}`;
    feedback.className = "feedback";
    card.appendChild(feedback);

    container.appendChild(card);
  });
}

function checkAnswer(originalIndex, selectedOriginalOptIndex, card) {
  if (card.classList.contains("answered")) return;

  card.classList.add("answered");
  questionStates[originalIndex] = selectedOriginalOptIndex;

  const data = textData[currentLang];
  const correctOptionIndex = data.questions[originalIndex].answer;
  const feedback = document.getElementById(`q-feedback-${originalIndex}`);

  randomizedOptionsMap[originalIndex].forEach((originalOptIndex) => {
    const btn = document.getElementById(
      `q-opt-${originalIndex}-${originalOptIndex}`,
    );
    btn.disabled = true;
    if (originalOptIndex === correctOptionIndex) {
      btn.classList.add("correct");
    } else {
      btn.classList.add("wrong");
    }
  });

  if (selectedOriginalOptIndex === correctOptionIndex) {
    card.classList.add("anim-pop");
    score++;
  }

  feedback.innerText = data.questions[originalIndex].explanation;
  feedback.classList.add("show");

  answeredCount++;

  if (answeredCount === randomizedOrder.length) {
    const finishBtn = document.getElementById("finish-btn");
    finishBtn.classList.remove("hidden");
    finishBtn.classList.add("animate-entrance");
  }
}

function showEndScreen() {
  quizScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");
  endScreen.classList.add("animate-entrance");

  window.scrollTo({ top: 0, behavior: "smooth" });

  const scoreDisplay = document.getElementById("final-score-text");
  const scoreBarFill = document.getElementById("score-bar-fill");
  const scoreBarContainer = document.getElementById("score-bar-container");
  const rewardTitle = document.getElementById("reward-title");
  const rewardDesc = document.getElementById("reward-desc");
  const data = textData[currentLang];

  scoreDisplay.innerText = `${score} / ${randomizedOrder.length}`;
  scoreBarContainer.className = "score-bar-container";

  setTimeout(() => {
    scoreBarFill.style.width = `${(score / randomizedOrder.length) * 100}%`;
  }, 100);

  if (score === randomizedOrder.length) {
    scoreBarContainer.classList.add("score-perfect");
  } else if (score >= 3) {
    scoreBarContainer.classList.add("score-good");
  } else {
    scoreBarContainer.classList.add("score-average");
  }

  rewardTitle.innerText = data.rewards[score].title;
  rewardDesc.innerText = data.rewards[score].desc;
}

function restartQuiz() {
  endScreen.classList.add("hidden");
  endScreen.classList.remove("animate-entrance");
  startScreen.classList.remove("hidden");
  startScreen.classList.add("animate-entrance");

  document.getElementById("score-bar-fill").style.width = "0%";
}
