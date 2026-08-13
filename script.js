// --- 1. Инициализация Telegram WebApp ---
const tg = window.Telegram.WebApp;

// Сообщаем Telegram, что приложение готово
tg.ready();

// Растягиваем приложение на весь экран телефона
tg.expand();

// Применяем тему Telegram (светлая/темная)
if (tg.backgroundColor) {
  document.body.style.backgroundColor = tg.backgroundColor;
}

// --- 2. Состояние питомца (State) ---
let pet = {
  coins: 100,
  hunger: 80,
  happiness: 50
};

// --- 3. Получаем элементы со страницы ---
const greeting = document.getElementById('user-greeting');
const coinsText = document.getElementById('coins-count');
const hungerText = document.getElementById('hunger-text');
const hungerFill = document.getElementById('hunger-fill');
const happyText = document.getElementById('happy-text');
const happyFill = document.getElementById('happy-fill');

const petCircle = document.getElementById('pet');
const feedBtn = document.getElementById('feed-btn');
const playBtn = document.getElementById('play-btn');

// Подтягиваем имя пользователя из Telegram
if (tg.initDataUnsafe && tg.initDataUnsafe.user) {
  const userName = tg.initDataUnsafe.user.first_name;
  greeting.textContent = `Привет, ${userName}! ✨`;
} else {
  greeting.textContent = 'Привет, Игрок! ✨';
}

// --- 4. Функция обновления экрана ---
function updateUI() {
  coinsText.textContent = pet.coins;
  
  hungerText.textContent = `${pet.hunger}%`;
  hungerFill.style.width = `${pet.hunger}%`;

  happyText.textContent = `${pet.happiness}%`;
  happyFill.style.width = `${pet.happiness}%`;

  // Меняем эмоцию кружочка в зависимости от настроения
  if (pet.hunger < 30 || pet.happiness < 30) {
    petCircle.textContent = '(´;︵;`)'; // Грустный
  } else if (pet.happiness > 80) {
    petCircle.textContent = ' (≧◡≦) '; // Очень счастливый
  } else {
    petCircle.textContent = ' (◕‿◕) '; // Обычный
  }
}

// --- 5. Механика: Глажение при тапе на кружок ---
petCircle.addEventListener('click', () => {
  if (pet.happiness < 100) {
    pet.happiness = Math.min(100, pet.happiness + 5);
    // Легкая вибрация телефона при клике в Telegram!
    if (tg.HapticFeedback) {
      tg.HapticFeedback.impactOccurred('light');
    }
    updateUI();
  }
});

// --- 6. Механика: Покормить ---
feedBtn.addEventListener('click', () => {
  const foodCost = 10;

  if (pet.coins >= foodCost && pet.hunger < 100) {
    pet.coins -= foodCost;
    pet.hunger = Math.min(100, pet.hunger + 20);
    if (tg.HapticFeedback) {
      tg.HapticFeedback.notificationOccurred('success');
    }
    updateUI();
  } else if (pet.coins < foodCost) {
    if (tg.showAlert) {
      tg.showAlert('Не хватает монет!');
    } else {
      alert('Не хватает монет!');
    }
  }
});

// --- 7. Механика: Симуляция мини-игры ---
playBtn.addEventListener('click', () => {
  pet.coins += 15;
  pet.hunger = Math.max(0, pet.hunger - 10);
  pet.happiness = Math.min(100, pet.happiness + 10);
  if (tg.HapticFeedback) {
    tg.HapticFeedback.impactOccurred('medium');
  }
  updateUI();
});

// --- 8. Фоновый таймер ---
setInterval(() => {
  if (pet.hunger > 0) {
    pet.hunger = Math.max(0, pet.hunger - 2);
  }
  if (pet.happiness > 0) {
    pet.happiness = Math.max(0, pet.happiness - 1);
  }
  updateUI();
}, 4000);

// Инициализация при запуске
updateUI();