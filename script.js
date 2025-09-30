// ====== Danh sách quốc gia (mở rộng) ======
const countries = [
  // Châu Á
  { name: "Vietnam", flag: "https://flagcdn.com/w320/vn.png" },
  { name: "China", flag: "https://flagcdn.com/w320/cn.png" },
  { name: "Japan", flag: "https://flagcdn.com/w320/jp.png" },
  { name: "South Korea", flag: "https://flagcdn.com/w320/kr.png" },
  { name: "Thailand", flag: "https://flagcdn.com/w320/th.png" },
  { name: "Philippines", flag: "https://flagcdn.com/w320/ph.png" },
  { name: "India", flag: "https://flagcdn.com/w320/in.png" },
  { name: "Indonesia", flag: "https://flagcdn.com/w320/id.png" },
  { name: "Malaysia", flag: "https://flagcdn.com/w320/my.png" },
  { name: "Singapore", flag: "https://flagcdn.com/w320/sg.png" },

  // Châu Âu
  { name: "France", flag: "https://flagcdn.com/w320/fr.png" },
  { name: "Germany", flag: "https://flagcdn.com/w320/de.png" },
  { name: "Italy", flag: "https://flagcdn.com/w320/it.png" },
  { name: "Spain", flag: "https://flagcdn.com/w320/es.png" },
  { name: "United Kingdom", flag: "https://flagcdn.com/w320/gb.png" },
  { name: "Russia", flag: "https://flagcdn.com/w320/ru.png" },
  { name: "Sweden", flag: "https://flagcdn.com/w320/se.png" },
  { name: "Norway", flag: "https://flagcdn.com/w320/no.png" },
  { name: "Poland", flag: "https://flagcdn.com/w320/pl.png" },
  { name: "Greece", flag: "https://flagcdn.com/w320/gr.png" },
  { name: "Netherlands", flag: "https://flagcdn.com/w320/nl.png" },
  { name: "Belgium", flag: "https://flagcdn.com/w320/be.png" },
  { name: "Portugal", flag: "https://flagcdn.com/w320/pt.png" },

  // Châu Mỹ
  { name: "United States", flag: "https://flagcdn.com/w320/us.png" },
  { name: "Canada", flag: "https://flagcdn.com/w320/ca.png" },
  { name: "Brazil", flag: "https://flagcdn.com/w320/br.png" },
  { name: "Argentina", flag: "https://flagcdn.com/w320/ar.png" },
  { name: "Mexico", flag: "https://flagcdn.com/w320/mx.png" },
  { name: "Chile", flag: "https://flagcdn.com/w320/cl.png" },
  { name: "Colombia", flag: "https://flagcdn.com/w320/co.png" },
  { name: "Peru", flag: "https://flagcdn.com/w320/pe.png" },

  // Châu Phi
  { name: "South Africa", flag: "https://flagcdn.com/w320/za.png" },
  { name: "Nigeria", flag: "https://flagcdn.com/w320/ng.png" },
  { name: "Egypt", flag: "https://flagcdn.com/w320/eg.png" },
  { name: "Morocco", flag: "https://flagcdn.com/w320/ma.png" },
  { name: "Kenya", flag: "https://flagcdn.com/w320/ke.png" },
  { name: "Ethiopia", flag: "https://flagcdn.com/w320/et.png" },
  { name: "Ghana", flag: "https://flagcdn.com/w320/gh.png" },
  { name: "Algeria", flag: "https://flagcdn.com/w320/dz.png" },

  // Châu Đại Dương
  { name: "Australia", flag: "https://flagcdn.com/w320/au.png" },
  { name: "New Zealand", flag: "https://flagcdn.com/w320/nz.png" },
  { name: "Fiji", flag: "https://flagcdn.com/w320/fj.png" },
  { name: "Papua New Guinea", flag: "https://flagcdn.com/w320/pg.png" },

  // Thêm vài nước phổ biến khác
  { name: "Ukraine", flag: "https://flagcdn.com/w320/ua.png" },
  { name: "Turkey", flag: "https://flagcdn.com/w320/tr.png" },
  { name: "Saudi Arabia", flag: "https://flagcdn.com/w320/sa.png" },
  { name: "Israel", flag: "https://flagcdn.com/w320/il.png" },
  { name: "Switzerland", flag: "https://flagcdn.com/w320/ch.png" },
  { name: "Ireland", flag: "https://flagcdn.com/w320/ie.png" }
];

// ======= Biến game =======
let score = 0;
let level = 1;
let questionNumber = 1;
const questionsPerLevel = 5; // số câu / level (bạn có thể đổi)
let currentCountry = null;

const flagImg = document.getElementById("flag");
const optionsDiv = document.getElementById("options");
const scoreSpan = document.getElementById("score");
const levelSpan = document.getElementById("level");
const questionSpan = document.getElementById("question-number");

// Fisher-Yates shuffle (an toàn)
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Cập nhật UI (score/level/question)
function updateUI() {
  scoreSpan.textContent = `Điểm: ${score}`;
  levelSpan.textContent = `Level: ${level}`;
  questionSpan.textContent = `Câu: ${questionNumber}/${questionsPerLevel}`;
}

// Tạo câu hỏi mới (không thay đổi questionNumber / level tại đây)
function loadQuestion() {
  optionsDiv.innerHTML = "";

  // chọn một quốc gia ngẫu nhiên
  currentCountry = countries[Math.floor(Math.random() * countries.length)];
  flagImg.src = currentCountry.flag;

  // tạo 4 đáp án (1 đúng + 3 ngẫu nhiên khác)
  const options = [currentCountry.name];
  while (options.length < 4) {
    const r = countries[Math.floor(Math.random() * countries.length)].name;
    if (!options.includes(r)) options.push(r);
  }

  // trộn đáp án
  const shuffled = shuffle(options);

  // render nút
  shuffled.forEach(optName => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = optName;
    btn.addEventListener("click", () => handleChoice(btn, optName));
    optionsDiv.appendChild(btn);
  });

  updateUI();
}

// Khi người chơi chọn 1 đáp án
function handleChoice(btn, selectedName) {
  // disable tất cả nút ngay lập tức và đổi màu
  const allBtns = Array.from(optionsDiv.querySelectorAll("button"));
  allBtns.forEach(b => b.disabled = true);

  if (selectedName === currentCountry.name) {
    // đúng -> tô xanh nút được chọn, cộng điểm theo level
    btn.style.background = "#28a745";
    score += level * 10; // điểm tăng theo level
  } else {
    // sai -> tô đỏ nút được chọn, tô xanh đáp án đúng
    btn.style.background = "#dc3545";
    allBtns.forEach(b => {
      if (b.textContent === currentCountry.name) {
        b.style.background = "#28a745";
      }
    });
  }

  updateUI();

  // sau 900ms tự chuyển câu / level (không cần bấm)
  setTimeout(() => {
    // tăng số câu, hoặc nếu đã hết câu của level thì lên level và reset câu
    if (questionNumber < questionsPerLevel) {
      questionNumber++;
    } else {
      level++;
      questionNumber = 1;
    }
    loadQuestion();
  }, 900);
}

// Bắt đầu game
updateUI();
loadQuestion();

