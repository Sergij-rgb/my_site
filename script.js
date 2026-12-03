// 1. Тема (світла / темна) зі збереженням у localStorage
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('ternopil-theme');

if (savedTheme === 'dark') {
  document.body.classList.add('dark-theme');
  if (themeToggle) themeToggle.textContent = '☀️ Світла';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('ternopil-theme', isDark ? 'dark' : 'light');
    themeToggle.textContent = isDark ? '☀️ Світла' : '🌙 Темна';
  });
}

// 2. Мобільне меню (для телефонів)
const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('show');
  });
}

// 3. Таймер до найближчого Дня міста Тернополя (28 серпня)
const timerEl = document.getElementById('city-timer');
if (timerEl) {
  function updateTimer() {
    const now = new Date();
    let targetYear = now.getFullYear();
    let cityDay = new Date(targetYear, 7, 28, 0, 0, 0); // Місяці рахуються з 0 -> 7 це серпень

    if (now > cityDay) {
      cityDay = new Date(targetYear + 1, 7, 28, 0, 0, 0);
    }

    const diff = cityDay - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('t-days').textContent = days;
    document.getElementById('t-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('t-minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('t-seconds').textContent = String(seconds).padStart(2, '0');
  }
  updateTimer();
  setInterval(updateTimer, 1000);
}

// 4. Акордеон "Питання - відповідь"
document.querySelectorAll('.accordion-header').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    item.classList.toggle('open');
  });
});

// 5. Пошук / фільтр карток цікавих місць
const placeSearch = document.getElementById('place-search');
if (placeSearch) {
  placeSearch.addEventListener('input', () => {
    const query = placeSearch.value.toLowerCase().trim();
    document.querySelectorAll('.place-card').forEach((card) => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? 'block' : 'none';
    });
  });
}

// 6. Галерея з кнопками "Назад" і "Далі" + велике вікно по кліку
const galleryPhotos = [
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Ternopil_lake_and_church.jpg/1280px-Ternopil_lake_and_church.jpg',
    caption: 'Тернопільський став та краєвид міста'
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Ternopil_Castle.jpg/1280px-Ternopil_Castle.jpg',
    caption: 'Тернопільський замок (заснований у XVI столітті)'
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Teatralna_square_Ternopil.jpg/1280px-Teatralna_square_Ternopil.jpg',
    caption: 'Театральний майдан у центрі Тернополя'
  }
];

const sliderImg = document.getElementById('slider-img');
const sliderCaption = document.getElementById('slider-caption');
const prevBtn = document.getElementById('prev-photo');
const nextBtn = document.getElementById('next-photo');
const modal = document.getElementById('image-modal');
const modalImg = document.getElementById('modal-img');
const modalClose = document.getElementById('modal-close');

if (sliderImg && prevBtn && nextBtn) {
  let currentIndex = 0;

  function renderSlide() {
    sliderImg.src = galleryPhotos[currentIndex].src;
    sliderImg.alt = galleryPhotos[currentIndex].caption;
    if (sliderCaption) {
      sliderCaption.textContent = `Фото ${currentIndex + 1} з ${galleryPhotos.length}: ${galleryPhotos[currentIndex].caption}`;
    }
  }

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + galleryPhotos.length) % galleryPhotos.length;
    renderSlide();
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % galleryPhotos.length;
    renderSlide();
  });

  if (modal && modalImg) {
    sliderImg.addEventListener('click', () => {
      modal.style.display = 'flex';
      modalImg.src = sliderImg.src;
    });

    modalClose.addEventListener('click', () => {
      modal.style.display = 'none';
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.style.display = 'none';
    });
  }
}

// 7. Вікторина з підрахунком балів
const quizForm = document.getElementById('quiz-form');
if (quizForm) {
  quizForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const answers = {
      q1: '1540',
      q2: 'Тарновський',
      q3: 'Серет',
      q4: '28 серпня',
      q5: 'Файне місто'
    };

    let score = 0;
    const total = Object.keys(answers).length;

    for (const [key, correctValue] of Object.entries(answers)) {
      const selected = quizForm.querySelector(`input[name="${key}"]:checked`);
      if (selected && selected.value === correctValue) {
        score++;
      }
    }

    const resultBox = document.getElementById('quiz-result');
    resultBox.innerHTML = `<div class="card"><strong>Ваш результат: ${score} з ${total} балів!</strong></div>`;
  });
}

// 8. Перевірка форми зворотного зв'язку
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('c-name');
    const emailInput = document.getElementById('c-email');
    const msgInput = document.getElementById('c-message');

    const nameErr = document.getElementById('err-name');
    const emailErr = document.getElementById('err-email');
    const msgErr = document.getElementById('err-message');
    const successBox = document.getElementById('form-success');

    nameErr.textContent = '';
    emailErr.textContent = '';
    msgErr.textContent = '';
    successBox.textContent = '';

    let valid = true;

    if (nameInput.value.trim().length < 2) {
      nameErr.textContent = 'Введіть ваше імʼя (мінімум 2 символи).';
      valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      emailErr.textContent = 'Введіть коректну електронну адресу.';
      valid = false;
    }

    if (msgInput.value.trim().length < 10) {
      msgErr.textContent = 'Повідомлення має містити щонайменше 10 символів.';
      valid = false;
    }

    if (valid) {
      successBox.textContent = 'Дякуємо! Ваше повідомлення успішно перевірено та надіслано.';
      contactForm.reset();
    }
  });
}
// Окремий надійний обробник для кнопки "Випадкове місце для прогулянки"
(() => {
  const btn = document.getElementById('random-place-btn');
  const resultBox = document.getElementById('random-place-result');
  const cards = document.querySelectorAll('.place-card');
  const searchInput = document.getElementById('place-search');

  if (!btn || cards.length === 0) return;

  btn.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';

    cards.forEach((card) => {
      card.style.display = 'block';
      card.style.border = '1px solid var(--border-color)';
      card.style.boxShadow = 'var(--shadow)';
    });

    const randomIndex = Math.floor(Math.random() * cards.length);
    const selectedCard = cards[randomIndex];
    const titleEl = selectedCard.querySelector('h2');
    const placeName = titleEl ? titleEl.textContent.trim() : 'Цікава локація';

    selectedCard.style.border = '3px solid var(--accent-color)';
    selectedCard.style.boxShadow = '0 0 18px rgba(234, 179, 8, 0.45)';
    selectedCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    if (resultBox) {
      resultBox.innerHTML = `🎲 <strong>Випадковий вибір:</strong> <span style="color: var(--primary-color); font-weight: 700;">${placeName}</span>!`;
    }
  });
})();
// === МІНІ-ГРА: ВГАДАЙ МІСЦЕ ТЕРНОПОЛЯ ===
(() => {
  const gameBox = document.getElementById('guess-game');
  if (!gameBox) return;

  const levels = [
    {
      text: 'Це найбільша водойма міста, створена ще в XVI столітті для оборони. Тут курсують прогулянкові теплоходи.',
      hint: 'Має площу понад 300 гектарів і розташований просто біля центру.',
      options: ['Тернопільський став', 'Річка Збруч', 'Озеро Синевир', 'Канал Дніпро — Донбас'],
      answer: 'Тернопільський став'
    },
    {
      text: 'Найстаріша збережена споруда міста, зведена за наказом Яна Амора Тарновського на високому березі.',
      hint: 'У різні часи тут був палац, казино і навіть спортивна школа.',
      options: ['Театральний майдан', 'Тернопільський замок', 'Острів Кохання', 'Залізничний вокзал'],
      answer: 'Тернопільський замок'
    },
    {
      text: 'Романтичний куточок посеред води, до якого можна дійти через спеціальний пішохідний місток.',
      hint: 'На ньому стоїть альтанка, яку дуже люблять закохані та фотографи.',
      options: ['Єлисейські поля', 'Парк Топільче', 'Острів Кохання', 'Бульвар Тараса Шевченка'],
      answer: 'Острів Кохання'
    },
    {
      text: 'Головна площа в центрі міста, де проходять свята, концерти і стоїть будівля драмтеатру.',
      hint: 'Назва повʼязана зі сценою та виставами.',
      options: ['Театральний майдан', 'Майдан Волі', 'Привокзальна площа', 'Співоче поле'],
      answer: 'Театральний майдан'
    },
    {
      text: 'Зелений схил біля ставу з панорамним видом на воду, де молодь любить сидіти на траві й зустрічати захід сонця.',
      hint: 'Назва збігається з відомим проспектом у Парижі.',
      options: ['Парк Нацвідродження', 'Єлисейські поля', 'Старий парк', 'Гідропарк'],
      answer: 'Єлисейські поля'
    }
  ];

  let currentRound = 0;
  let score = 0;
  let hintUsed = false;
  let locked = false;

  const roundEl = document.getElementById('game-round');
  const scoreEl = document.getElementById('game-score');
  const questionEl = document.getElementById('game-question');
  const hintEl = document.getElementById('game-hint');
  const optionsEl = document.getElementById('game-options');
  const hintBtn = document.getElementById('game-hint-btn');
  const restartBtn = document.getElementById('game-restart-btn');
  const feedbackEl = document.getElementById('game-feedback');

  function loadRound() {
    locked = false;
    hintUsed = false;
    hintEl.textContent = '';
    feedbackEl.textContent = '';
    hintBtn.style.display = 'inline-block';
    restartBtn.style.display = 'none';

    const level = levels[currentRound];
    roundEl.textContent = `Раунд: ${currentRound + 1} / ${levels.length}`;
    scoreEl.textContent = `Бали: ${score}`;
    questionEl.textContent = level.text;
    optionsEl.innerHTML = '';

    level.options.forEach((option) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn';
      btn.textContent = option;
      btn.addEventListener('click', () => handleAnswer(option, btn));
      optionsEl.appendChild(btn);
    });
  }

  function handleAnswer(selected, clickedBtn) {
    if (locked) return;
    locked = true;

    const level = levels[currentRound];
    const earned = hintUsed ? 2 : 3;

    if (selected === level.answer) {
      score += earned;
      clickedBtn.style.backgroundColor = '#22c55e';
      feedbackEl.style.color = '#22c55e';
      feedbackEl.textContent = `✅ Правильно! +${earned} бали.`;
    } else {
      clickedBtn.style.backgroundColor = '#ef4444';
      feedbackEl.style.color = '#ef4444';
      feedbackEl.textContent = `❌ Не зовсім. Правильна відповідь: ${level.answer}.`;
    }

    scoreEl.textContent = `Бали: ${score}`;

    setTimeout(() => {
      currentRound++;
      if (currentRound < levels.length) {
        loadRound();
      } else {
        finishGame();
      }
    }, 1300);
  }

  function finishGame() {
    roundEl.textContent = 'Гру завершено!';
    questionEl.textContent = `Твій фінальний рахунок: ${score} з ${levels.length * 3} можливих балів!`;
    hintEl.textContent = '';
    optionsEl.innerHTML = '';
    feedbackEl.textContent = '';
    hintBtn.style.display = 'none';
    restartBtn.style.display = 'inline-block';
  }

  hintBtn.addEventListener('click', () => {
    if (!hintUsed && !locked) {
      hintUsed = true;
      hintEl.textContent = `💡 Підказка: ${levels[currentRound].hint}`;
    }
  });

  restartBtn.addEventListener('click', () => {
    currentRound = 0;
    score = 0;
    loadRound();
  });

  loadRound();
})();
document.addEventListener('DOMContentLoaded', function () {
  const logo = document.querySelector('header .logo, .logo');
  if (!logo) return;

  let count = 0;
  let resetTimer = null;
  let vipOn = false;

  logo.addEventListener('click', function (e) {
    count++;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(function () {
      count = 0;
    }, 3000);

    if (count < 5) {
      // На 2–4 кліку даємо легкий візуальний відгук, щоб було видно, що кліки рахуються
      logo.style.opacity = '0.75';
      setTimeout(function () {
        logo.style.opacity = '1';
      }, 120);
      return;
    }

    e.preventDefault();
    e.stopPropagation();
    count = 0;
    vipOn = !vipOn;

    let banner = document.getElementById('ternopil-vip-banner');
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'ternopil-vip-banner';
      banner.style.cssText =
        'position:fixed;bottom:20px;right:20px;z-index:99999;background:#0f172a;color:#f8fafc;border:2px solid #eab308;border-radius:10px;padding:14px 18px;font-weight:700;box-shadow:0 10px 25px rgba(0,0,0,0.4);max-width:340px;';
      document.body.appendChild(banner);
    }

    const main = document.querySelector('main');
    let secretCard = document.getElementById('ternopil-vip-card');

    if (vipOn) {
      logo.textContent = '★ Тернопіль VIP ★';
      logo.style.color = '#eab308';
      banner.textContent = '🎉 Пасхалку знайдено! Режим «Файне місто VIP» увімкнено!';
      banner.style.display = 'block';

      if (main && !secretCard) {
        secretCard = document.createElement('section');
        secretCard.id = 'ternopil-vip-card';
        secretCard.className = 'card';
        secretCard.style.cssText = 'max-width:1060px;width:100%;margin:20px auto;border:2px solid #eab308;';
        secretCard.innerHTML =
          '<h2>🕵️ Секретний бонус відкрито</h2>' +
          '<p>Ти знайшов пасхалку! Цікавий факт: Тернопільський став у центрі міста створено у XVI столітті і він є одним із найбільших штучних озер в Україні.</p>';
        main.appendChild(secretCard);
      }
    } else {
      logo.textContent = 'Тернопіль';
      logo.style.color = '';
      banner.textContent = 'Звичайний режим відновлено.';
      banner.style.display = 'block';
      if (secretCard) secretCard.remove();
    }

    setTimeout(function () {
      banner.style.display = 'none';
    }, 3500);
  });
});