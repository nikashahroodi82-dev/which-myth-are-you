"use strict";

/* -------------------------
   اطلاعات اسطوره‌ها
------------------------- */

const characters = {
  phoenix: {
    name: "ققنوس",
    tagline: "نماد تولد دوباره و قدرت درونی",
    description: "تو از آن آدم‌هایی هستی که حتی بعد از روزهای سخت، دوباره بلند می‌شوند. تغییر برای تو پایان نیست؛ فرصتی برای شروعی تازه است. درونت نیرویی برای رشد و ساختن دوباره وجود دارد.",
    traits: ["قوی و مستقل", "امیدوار", "پشتکار بالا", "اهل تغییر"]
  },

  homa: {
    name: "هما",
    tagline: "نماد خوش‌اقبالی و آزادی",
    description: "تو روحیه‌ای آزاد و نگاهی امیدوار به زندگی داری. دوست داری مسیر خودت را پیدا کنی و به چیزهای بزرگ فکر کنی. حضورت می‌تواند برای اطرافیانت الهام‌بخش باشد.",
    traits: ["آزادی‌خواه", "خوش‌بین", "بلندپرواز", "الهام‌بخش"]
  },

  rakhsh: {
    name: "رخش",
    tagline: "نماد وفاداری و شجاعت",
    description: "تو قابل اعتماد، وفادار و اهل عمل هستی. وقتی کسی یا چیزی برایت اهمیت داشته باشد، با تمام توان کنارش می‌مانی. شجاعت تو بیشتر در عمل دیده می‌شود تا در حرف.",
    traits: ["وفادار", "شجاع", "مسئولیت‌پذیر", "قابل اعتماد"]
  },

  div: {
    name: "دیو",
    tagline: "نماد قدرت و استقلال",
    description: "تو شخصیتی نیرومند و متفاوت داری. به‌راحتی تحت تأثیر نظر دیگران قرار نمی‌گیری و ترجیح می‌دهی راه خودت را انتخاب کنی. قدرت واقعی تو زمانی دیده می‌شود که آن را آگاهانه به کار بگیری.",
    traits: ["مستقل", "جسور", "بااراده", "متفاوت"]
  },

  pari: {
    name: "پری",
    tagline: "نماد لطافت و خیال‌پردازی",
    description: "تو دنیای درونی رنگارنگی داری و به زیبایی‌های کوچک زندگی توجه می‌کنی. تخیل و احساساتت بخش مهمی از شخصیت تو هستند و نگاهت به دنیا می‌تواند خاص و متفاوت باشد.",
    traits: ["خیال‌پرداز", "خلاق", "حساس", "زیبایی‌شناس"]
  },

  simorgh: {
    name: "سیمرغ",
    tagline: "نماد خرد و دانایی",
    description: "تو معمولاً قبل از تصمیم‌گیری فکر می‌کنی و دوست داری معنای عمیق اتفاقات را بفهمی. نگاهت به زندگی فراتر از ظاهر چیزهاست و دیگران می‌توانند روی قضاوت و راهنمایی تو حساب کنند.",
    traits: ["خردمند", "آرام", "دوراندیش", "حامی دیگران"]
  }
};


/* -------------------------
   تصویرهای داخلی SVG
------------------------- */

const mythArtwork = {
  phoenix: { symbol: "♨", color: "#BA7954", bg: "#F0E1D4" },
  homa: { symbol: "𓅂", color: "#B69A68", bg: "#F0E8D8" },
  rakhsh: { symbol: "♞", color: "#778797", bg: "#E5E8E8" },
  div: { symbol: "♟", color: "#45546A", bg: "#DCE1E8" },
  pari: { symbol: "✧", color: "#A88EAE", bg: "#EFE6EF" },
  simorgh: { symbol: "𓅃", color: "#A8A17D", bg: "#EAE6D8" }
};

function createMythImage(id) {
  const artwork = mythArtwork[id];
  const character = characters[id];

  const svg = 
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500">
      <rect width="500" height="500" rx="35" fill="${artwork.bg}"/>
      <circle cx="250" cy="220" r="145"
        fill="none" stroke="${artwork.color}" stroke-width="2" opacity=".35"/>
      <circle cx="250" cy="220" r="115"
        fill="none" stroke="${artwork.color}" stroke-width="1" opacity=".25"/>
      <text x="250" y="280"
        text-anchor="middle"
        font-size="145"
        fill="${artwork.color}"
        font-family="serif">${artwork.symbol}</text>
      <text x="250" y="425"
        text-anchor="middle"
        font-size="43"
        font-family="sans-serif"
        font-weight="bold"
        fill="#233653">${character.name}</text>
    </svg>
  ;

  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}


/* -------------------------
   سؤال‌ها
------------------------- */

const questions = [
  {
    question: "وقتی با یک مشکل بزرگ روبه‌رو می‌شی، معمولاً چه کار می‌کنی؟",
    answers: [
      { text: "از نو شروع می‌کنم و تسلیم نمی‌شم.", type: "phoenix" },
      { text: "به آینده امیدوار می‌مونم.", type: "homa" },
      { text: "با شجاعت مستقیم سراغش می‌رم.", type: "rakhsh" },
{ text: "راه خودم رو پیدا می‌کنم.", type: "div" },
      { text: "با خلاقیت دنبال راه‌حل می‌گردم.", type: "pari" },
      { text: "اول همه‌چیز رو بررسی می‌کنم.", type: "simorgh" }
    ]
  },
  {
    question: "کدوم ویژگی برات مهم‌تره؟",
    answers: [
      { text: "قدرت دوباره بلند شدن", type: "phoenix" },
      { text: "آزادی و امید", type: "homa" },
      { text: "وفاداری و شجاعت", type: "rakhsh" },
      { text: "استقلال و اراده", type: "div" },
      { text: "تخیل و خلاقیت", type: "pari" },
      { text: "خرد و آگاهی", type: "simorgh" }
    ]
  },
  {
    question: "اگر می‌توانستی یک قدرت ویژه داشته باشی، کدام را انتخاب می‌کردی؟",
    answers: [
      { text: "توانایی شروع دوباره", type: "phoenix" },
      { text: "پرواز آزادانه در آسمان", type: "homa" },
      { text: "قدرت محافظت از عزیزانم", type: "rakhsh" },
      { text: "قدرت شکست دادن محدودیت‌ها", type: "div" },
      { text: "ساختن دنیاهای خیالی", type: "pari" },
      { text: "دانستن پاسخ پرسش‌های دشوار", type: "simorgh" }
    ]
  },
  {
    question: "در یک جمع دوستانه معمولاً چه نقشی داری؟",
    answers: [
      { text: "کسی که به دیگران انگیزه می‌دهد.", type: "phoenix" },
      { text: "کسی که انرژی مثبت می‌آورد.", type: "homa" },
      { text: "کسی که هوای همه را دارد.", type: "rakhsh" },
      { text: "کسی که نظر مستقل خودش را دارد.", type: "div" },
      { text: "کسی که ایده‌های جالب می‌دهد.", type: "pari" },
      { text: "کسی که خوب گوش می‌دهد و راهنمایی می‌کند.", type: "simorgh" }
    ]
  },
  {
    question: "کدام فضا بیشتر به دلت می‌نشیند؟",
    answers: [
      { text: "جایی گرم با نور آتش و طلوع خورشید", type: "phoenix" },
      { text: "آسمانی باز و پر از ابرهای سفید", type: "homa" },
      { text: "دشت‌های وسیع و کوهستان", type: "rakhsh" },
      { text: "قلعه‌ای سنگی و اسرارآمیز", type: "div" },
      { text: "باغی پر از گل و نورهای لطیف", type: "pari" },
      { text: "جنگلی آرام و پر از درختان کهن", type: "simorgh" }
    ]
  },
  {
    question: "وقتی کسی از تو کمک می‌خواهد، چه واکنشی داری؟",
    answers: [
      { text: "کمکش می‌کنم دوباره روی پای خودش بایستد.", type: "phoenix" },
      { text: "به او امید و انگیزه می‌دهم.", type: "homa" },
      { text: "تا جایی که بتوانم کنارش می‌مانم.", type: "rakhsh" },
      { text: "کمکش می‌کنم خودش راهش را پیدا کند.", type: "div" },
      { text: "سعی می‌کنم با یک ایده تازه کمکش کنم.", type: "pari" },
      { text: "با دقت به حرف‌هایش گوش می‌دهم.", type: "simorgh" }
    ]
  },
  {
    question: "کدام جمله بیشتر شبیه طرز فکر توست؟",
    answers: [
      { text: "هر پایانی می‌تواند شروعی تازه باشد.", type: "phoenix" },
      { text: "آسمان برای پرواز محدودیتی ندارد.", type: "homa" },
      { text: "وفاداری را باید در عمل نشان داد.", type: "rakhsh" },
      { text: "لازم نیست شبیه دیگران باشم.", type: "div" },
      { text: "خیال، آغاز آفرینش است.", type: "pari" },
      { text: "دانایی از پرسیدن آغاز می‌شود.", type: "simorgh" }
    ]
  },
  {
    question: "در تصمیم‌گیری بیشتر به چه چیزی تکیه می‌کنی؟",
    answers: [
      { text: "تجربه‌هایی که از گذشته به دست آورده‌ام.", type: "phoenix" },
      { text: "امیدی که به آینده دارم.", type: "homa" },
      { text: "تعهدی که نسبت به دیگران دارم.", type: "rakhsh" },
      { text: "اراده و نظر شخصی خودم.", type: "div" },
      { text: "حس و الهام درونی‌ام.", type: "pari" },
      { text: "منطق و بررسی شرایط.", type: "simorgh" }
    ]
  },
  {
    question: "اگر وارد یک دنیای افسانه‌ای بشی، دوست داری چه کسی باشی؟",
    answers: [
      { text: "نگهبان شعله‌های جاودان", type: "phoenix" },
      { text: "پرنده‌ای آزاد در آسمان", type: "homa" },
      { text: "همراهی وفادار و نیرومند", type: "rakhsh" },
      { text: "فرمانروایی مستقل و شکست‌ناپذیر", type: "div" },
      { text: "موجودی جادویی در باغی اسرارآمیز", type: "pari" },
      { text: "راهنمایی دانا در دل جنگل", type: "simorgh" }
]
  },
  {
    question: "چه چیزی بیشتر ناراحتت می‌کند؟",
    answers: [
      { text: "اینکه فرصت رشد و تغییر نداشته باشم.", type: "phoenix" },
      { text: "اینکه آزادی انتخابم محدود شود.", type: "homa" },
      { text: "اینکه اعتماد کسی را از دست بدهم.", type: "rakhsh" },
      { text: "اینکه دیگران برایم تصمیم بگیرند.", type: "div" },
      { text: "اینکه نتوانم خود واقعی‌ام باشم.", type: "pari" },
      { text: "اینکه بدون فکر قضاوت شوم.", type: "simorgh" }
    ]
  },
  {
    question: "دوست داری دیگران تو را با چه چیزی به یاد بیاورند؟",
    answers: [
      { text: "قدرت و امیدی که داشتم.", type: "phoenix" },
      { text: "روح آزاد و نگاه مثبت من.", type: "homa" },
      { text: "وفاداری و قابل اعتماد بودنم.", type: "rakhsh" },
      { text: "شجاعت متفاوت بودنم.", type: "div" },
      { text: "خلاقیت و دنیای رنگارنگم.", type: "pari" },
      { text: "دانایی و آرامشم.", type: "simorgh" }
    ]
  },
  {
    question: "وقتی تنها هستی، بیشتر چه کاری انجام می‌دهی؟",
    answers: [
      { text: "به هدف‌ها و شروع‌های تازه فکر می‌کنم.", type: "phoenix" },
      { text: "به رویاها و ماجراجویی‌های آینده فکر می‌کنم.", type: "homa" },
      { text: "به آدم‌های مهم زندگی‌ام فکر می‌کنم.", type: "rakhsh" },
      { text: "از استقلال و خلوت خودم لذت می‌برم.", type: "div" },
      { text: "خیال‌پردازی یا خلق چیزهای تازه می‌کنم.", type: "pari" },
      { text: "مطالعه می‌کنم یا درباره موضوعات مختلف فکر می‌کنم.", type: "simorgh" }
    ]
  },
  {
    question: "کدام عنصر را بیشتر دوست داری؟",
    answers: [
      { text: "آتش؛ پرانرژی و دگرگون‌کننده", type: "phoenix" },
      { text: "هوا؛ آزاد و بی‌مرز", type: "homa" },
      { text: "خاک؛ محکم و قابل اتکا", type: "rakhsh" },
      { text: "سنگ؛ استوار و قدرتمند", type: "div" },
      { text: "آب؛ لطیف و خیال‌انگیز", type: "pari" },
      { text: "نور؛ روشن و آگاهی‌بخش", type: "simorgh" }
    ]
  },
  {
    question: "اگر قرار باشد یک مسیر را انتخاب کنی، کدام را برمی‌داری؟",
    answers: [
      { text: "مسیر تغییر و دوباره ساختن خودم", type: "phoenix" },
      { text: "مسیر آزادی و کشف ناشناخته‌ها", type: "homa" },
      { text: "مسیر همراهی و حمایت از دیگران", type: "rakhsh" },
      { text: "مسیر مستقل و متفاوت خودم", type: "div" },
      { text: "مسیر هنر و خلاقیت", type: "pari" },
      { text: "مسیر یادگیری و شناخت", type: "simorgh" }
    ]
  },
  {
    question: "در نهایت، دوست داری زندگی‌ات چه حسی داشته باشد؟",
    answers: [
      { text: "پر از فرصت‌های تازه و رشد", type: "phoenix" },
      { text: "آزاد، روشن و پر از امید", type: "homa" },
      { text: "سرشار از اعتماد و همراهی", type: "rakhsh" },
      { text: "مستقل و مطابق انتخاب‌های خودم", type: "div" },
      { text: "زیبا، خلاقانه و پر از شگفتی", type: "pari" },
      { text: "آرام، عمیق و آگاهانه", type: "simorgh" }
    ]
  }
];


/* -------------------------
   عناصر صفحه
------------------------- */

const elements = {
  quizScreen: document.getElementById("quiz-screen"),
  resultScreen: document.getElementById("result-screen"),
  questionCounter: document.getElementById("question-counter"),
  progressPercent: document.getElementById("progress-percent"),
  progressTrack: document.getElementById("progress-track"),
  progressBar: document.getElementById("progress-bar"),
  questionText: document.getElementById("question-text"),
  answersContainer: document.getElementById("answers-container"),
  backButton: document.getElementById("back-button"),

  resultImage: document.getElementById("result-image"),
  resultName: document.getElementById("result-name"),
  resultTagline: document.getElementById("result-tagline"),
  resultDescription: document.getElementById("result-description"),
  resultTraits: document.getElementById("result-traits"),
  scoresContainer: document.getElementById("scores-container"),

  shareFeedback: document.getElementById("share-feedback"),
restartButton: document.getElementById("restart-button"),
  copyLinkButton: document.getElementById("copy-link-button"),
  shareResultButton: document.getElementById("share-result-button"),
  currentDate: document.getElementById("current-date"),
  footerQuizLink: document.getElementById("footer-quiz-link")
};


/* -------------------------
   وضعیت آزمون
------------------------- */

let currentQuestion = 0;
let selectedAnswers = Array(questions.length).fill(null);
let finalCharacter = null;


/* -------------------------
   نمایش صفحات
------------------------- */

function showScreen(screenName) {
  elements.quizScreen.classList.remove("active");
  elements.resultScreen.classList.remove("active");

  if (screenName === "quiz") {
    elements.quizScreen.classList.add("active");
  } else {
    elements.resultScreen.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}


/* -------------------------
   نمایش سؤال
------------------------- */

function renderQuestion() {
  const question = questions[currentQuestion];

  elements.questionCounter.textContent =
    سؤال ${currentQuestion + 1} از ${questions.length};

  const progress = Math.round(
    ((currentQuestion + 1) / questions.length) * 100
  );

  elements.progressPercent.textContent = ${progress}٪;
  elements.progressBar.style.width = ${progress}%;
  elements.progressTrack.setAttribute("aria-valuenow", progress);

  elements.questionText.textContent = question.question;
  elements.answersContainer.innerHTML = "";

  elements.backButton.disabled = currentQuestion === 0;

  question.answers.forEach((answer) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "answer-option";
    button.textContent = answer.text;

    if (selectedAnswers[currentQuestion] === answer.type) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      selectAnswer(answer.type);
    });

    elements.answersContainer.appendChild(button);
  });
}


/* -------------------------
   انتخاب پاسخ
------------------------- */

function selectAnswer(type) {
  selectedAnswers[currentQuestion] = type;

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
    return;
  }

  showResult();
}


/* -------------------------
   برگشت به سؤال قبلی
------------------------- */

function goBack() {
  if (currentQuestion === 0) return;

  currentQuestion--;
  renderQuestion();
}


/* -------------------------
   محاسبه امتیازها
------------------------- */

function calculateScores() {
  const scores = {};

  Object.keys(characters).forEach((id) => {
    scores[id] = 0;
  });

  selectedAnswers.forEach((answer) => {
    if (answer && scores[answer] !== undefined) {
      scores[answer]++;
    }
  });

  return scores;
}


/* -------------------------
   محاسبه درصدها
------------------------- */

function calculatePercentages(scores) {
  const total = Object.values(scores).reduce(
    (sum, score) => sum + score,
    0
  );

  const ids = Object.keys(scores);

  if (total === 0) return {};

  const values = ids.map((id) => {
    const exact = (scores[id] / total) * 100;

    return {
      id,
      value: Math.floor(exact),
      remainder: exact - Math.floor(exact)
    };
  });

  let remaining = 100 - values.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const sorted = [...values].sort(
    (a, b) => b.remainder - a.remainder
  );

  for (let i = 0; i < remaining; i++) {
    sorted[i].value++;
  }

  const result = {};

  values.forEach((item) => {
    result[item.id] = item.value;
  });

  return result;
}


/* -------------------------
   انتخاب برنده
------------------------- */

function findWinner(scores) {
  const highest = Math.max(...Object.values(scores));

  const winners = Object.keys(scores).filter(
    (id) => scores[id] === highest
  );

  return winners[Math.floor(Math.random() * winners.length)];
}


/* -------------------------
   نمایش نتیجه
------------------------- */
elements.currentDate.textContent =
    today.toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
}

function setFooterLink() {
  elements.footerQuizLink.href = window.location.href;
}


/* -------------------------
   اتصال دکمه‌ها
------------------------- */

function connectButtons() {
  elements.backButton.addEventListener("click", goBack);
  elements.restartButton.addEventListener("click", restartQuiz);
  elements.copyLinkButton.addEventListener("click", copyQuizLink);
  elements.shareResultButton.addEventListener("click", shareResult);
}


/* -------------------------
   اجرای اولیه سایت
------------------------- */

function initializeQuiz() {
  connectButtons();
  showCurrentDate();
  setFooterLink();

  // آزمون بدون نیاز به دکمه شروع نمایش داده می‌شود.
  renderQuestion();
}

initializeQuiz();
function showResult() {
  const scores = calculateScores();
  const percentages = calculatePercentages(scores);

  finalCharacter = findWinner(scores);

  const character = characters[finalCharacter];

  elements.resultImage.src = createMythImage(finalCharacter);
  elements.resultImage.alt = تصویر نمادین ${character.name};

  elements.resultName.textContent = character.name;
  elements.resultTagline.textContent = character.tagline;
  elements.resultDescription.textContent = character.description;

  elements.resultTraits.innerHTML = "";

  character.traits.forEach((trait) => {
    const span = document.createElement("span");
    span.className = "trait-pill";
    span.textContent = trait;

    elements.resultTraits.appendChild(span);
  });

  renderScores(percentages);

  elements.shareFeedback.textContent = "";

  showScreen("result");
}


/* -------------------------
   نمایش درصد اسطوره‌ها
------------------------- */

function renderScores(percentages) {
  elements.scoresContainer.innerHTML = "";

  const sortedIds = Object.keys(characters).sort(
    (a, b) => percentages[b] - percentages[a]
  );

  sortedIds.forEach((id) => {
    const row = document.createElement("div");
    row.className = "score-row";

    const label = document.createElement("div");
    label.className = "score-label";

    const name = document.createElement("span");
    name.textContent = characters[id].name;

    const percent = document.createElement("span");
    percent.textContent = ${percentages[id]}٪;

    label.append(name, percent);

    const track = document.createElement("div");
    track.className = "score-track";

    const fill = document.createElement("div");
    fill.className = "score-fill";
    fill.style.width = ${percentages[id]}%;

    track.appendChild(fill);
    row.append(label, track);

    elements.scoresContainer.appendChild(row);
  });
}


/* -------------------------
   کپی متن
------------------------- */

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";

  document.body.appendChild(textarea);
  textarea.select();

  const successful = document.execCommand("copy");
  textarea.remove();

  if (!successful) {
    throw new Error("Copy failed");
  }
}


/* -------------------------
   کپی لینک آزمون
------------------------- */

async function copyQuizLink() {
  try {
    await copyText(window.location.href);
    elements.shareFeedback.textContent = "لینک آزمون کپی شد.";
  } catch {
    elements.shareFeedback.textContent = "کپی لینک انجام نشد.";
  }
}


/* -------------------------
   اشتراک‌گذاری نتیجه
------------------------- */

async function shareResult() {
  if (!finalCharacter) return;

  const text =
    نتیجه آزمون من: ${characters[finalCharacter].name} ✨\n +
    ${characters[finalCharacter].tagline}\n +
    window.location.href;

  try {
    if (navigator.share) {
      await navigator.share({
        title: "تو کدوم اسطوره‌ای؟",
        text
      });
    } else {
      await copyText(text);
      elements.shareFeedback.textContent =
        "نتیجه کپی شد؛ می‌تونی برای دوستانت بفرستی.";
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      elements.shareFeedback.textContent =
        "اشتراک‌گذاری انجام نشد.";
    }
  }
}


/* -------------------------
   شروع دوباره آزمون
------------------------- */

function restartQuiz() {
  currentQuestion = 0;
  selectedAnswers = Array(questions.length).fill(null);
  finalCharacter = null;

  elements.shareFeedback.textContent = "";

  showScreen("quiz");
  renderQuestion();

  window.scrollTo({ top: 0, behavior: "smooth" });
}


/* -------------------------
   تاریخ و لینک فوتر
------------------------- */

function showCurrentDate() {
  const today = new Date();
