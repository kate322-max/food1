/**
 * 영양소 분리수거 대작전: 마스터 클래스 (Nutrient Recycling Battle: Master Class)
 * Core Game Engine and Logic
 */

// Web Audio API Sound Synthesizer
class SoundEngine {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playSuccess() {
    this.init();
    const now = this.ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5 (Upward arpeggio)
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      
      gain.gain.setValueAtTime(0.15, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.3);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.3);
    });
  }

  playError() {
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.linearRampToValueAtTime(100, now + 0.4);
    
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.4);
  }

  playCombo() {
    this.init();
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // High C5, E5, G5, C6 (Sparkling)
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.05);
      
      gain.gain.setValueAtTime(0.2, now + idx * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.4);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now + idx * 0.05);
      osc.stop(now + idx * 0.05 + 0.4);
    });
  }

  playSynergy() {
    this.init();
    const now = this.ctx.currentTime;
    // Harmonious chord for "Bone Health" synergy
    const notes = [329.63, 392.00, 523.25, 659.25]; // E4, G4, C5, E5 (Triumphant chord)
    notes.forEach((freq) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.6);
    });
  }

  playClick() {
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);
    
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.05);
  }
}

const sfx = new SoundEngine();

// Complete 52 Food Items Database with 2-Step Mappings
const FOOD_DATABASE = [
  // 탄수화물 - 녹말
  { id: 'rice', name: '밥', emoji: '🍚', mappings: { '탄수화물': '녹말' } },
  { id: 'sweet_potato', name: '고구마', emoji: '🍠', mappings: { '탄수화물': '녹말' } },
  { id: 'potato', name: '감자', emoji: '🥔', mappings: { '탄수화물': '녹말' } },
  { id: 'brown_rice', name: '현미', emoji: '🌾', mappings: { '탄수화물': '녹말', '비타민': 'B1' } },
  { id: 'noodle', name: '국수', emoji: '🍜', mappings: { '탄수화물': '녹말' } },
  { id: 'bread', name: '빵', emoji: '🍞', mappings: { '탄수화물': '녹말' } },

  // 탄수화물 - 식이섬유
  { id: 'seaweed', name: '해조류', emoji: '🌿', mappings: { '탄수화물': '식이섬유' } },
  { id: 'vegetables', name: '채소류', emoji: '🥗', mappings: { '탄수화물': '식이섬유' } },
  { id: 'pumpkin', name: '호박', emoji: '🎃', mappings: { '비타민': 'A' } },
  { id: 'mushroom', name: '버섯', emoji: '🍄', mappings: { '탄수화물': '식이섬유' } },
  { id: 'laver', name: '김', emoji: '🍙', mappings: { '비타민': 'A' } },
  { id: 'green_pepper', name: '풋고추', emoji: '🌶️', mappings: { '탄수화물': '식이섬유', '비타민': 'C' } },
  { id: 'spinach', name: '시금치', emoji: '🥬', mappings: { '탄수화물': '식이섬유', '비타민': 'A', '무기질 & 물': '철' } },

  // 탄수화물 - 당
  { id: 'cookie', name: '과자/스낵류', emoji: '🍪', mappings: { '지방': '트랜스지방' } },
  { id: 'watermelon', name: '수박', emoji: '🍉', mappings: { '탄수화물': '당', '무기질 & 물': '물' } },
  { id: 'syrup', name: '물엿/꿀', emoji: '🍯', mappings: { '탄수화물': '당' } },
  { id: 'candy', name: '사탕', emoji: '🍬', mappings: { '탄수화물': '당' } },
  { id: 'chocolate', name: '초콜릿', emoji: '🍫', mappings: { '탄수화물': '당' } },
  { id: 'fruit', name: '과일류', emoji: '🍎', mappings: { '탄수화물': '식이섬유' } },
  { id: 'orange', name: '오렌지', emoji: '🍊', mappings: { '탄수화물': '당', '비타민': 'C' } },

  // 지방 - 포화지방
  { id: 'butter', name: '버터', emoji: '🧈', mappings: { '지방': '포화지방' } },
  { id: 'animal_cream', name: '동물성 생크림', emoji: '🧁', mappings: { '지방': '포화지방' } },
  { id: 'beef_marbling', name: '소고기 마블링', emoji: '🥩', mappings: { '지방': '포화지방' } },
  { id: 'pork_belly', name: '삼겹살', emoji: '🥓', mappings: { '지방': '포화지방' } },

  // 지방 - 불포화지방
  { id: 'perilla_oil', name: '들기름', emoji: '🍶', mappings: { '지방': '불포화지방' } },
  { id: 'canola_oil', name: '카놀라유', emoji: '🧴', mappings: { '지방': '불포화지방' } },
  { id: 'blue_fish', name: '등푸른 생선', emoji: '🐟', mappings: { '지방': '불포화지방' } },
  { id: 'soybean_oil', name: '콩기름', emoji: '🥃', mappings: { '지방': '불포화지방' } },
  { id: 'nuts', name: '견과류', emoji: '🥜', mappings: { '지방': '불포화지방' } },
  { id: 'olive_oil', name: '올리브유', emoji: '🍾', mappings: { '지방': '불포화지방' } },

  // 지방 - 트랜스지방
  { id: 'veggie_cream', name: '식물성생크림', emoji: '🎂', mappings: { '지방': '트랜스지방' } },
  { id: 'margarine', name: '마가린', emoji: '🧈', mappings: { '지방': '트랜스지방' } },
  { id: 'shortening', name: '쇼트닝', emoji: '🥞', mappings: { '지방': '트랜스지방' } },
  { id: 'fastfood', name: '패스트푸드', emoji: '🍔', mappings: { '지방': '트랜스지방' } },

  // 단백질 - 단백질
  { id: 'egg', name: '달걀', emoji: '🥚', mappings: { '단백질': '단백질', '비타민': 'B2' } },
  { id: 'squid', name: '오징어', emoji: '🦑', mappings: { '단백질': '단백질' } },
  { id: 'tofu', name: '두부', emoji: '⬜', mappings: { '단백질': '단백질' } },
  { id: 'fish', name: '생선', emoji: '🐟', mappings: { '단백질': '단백질' } },
  { id: 'soybean', name: '콩', emoji: '🫘', mappings: { '단백질': '단백질' } },
  { id: 'meat', name: '살코기', emoji: '🍖', mappings: { '단백질': '단백질' } },
  { id: 'pork', name: '돼지고기', emoji: '🥩', mappings: { '단백질': '단백질', '비타민': 'B1' } },
  { id: 'chicken_breast', name: '닭가슴살', emoji: '🍗', mappings: { '단백질': '단백질' } },
  { id: 'beef_liver', name: '소간', emoji: '🫁', mappings: { '단백질': '단백질', '무기질 & 물': '철' } },
  { id: 'clam_oyster', name: '조개/굴', emoji: '🦪', mappings: { '단백질': '단백질', '무기질 & 물': '철' } },

  // 비타민
  { id: 'carrot', name: '당근', emoji: '🥕', mappings: { '비타민': 'A' } },
  { id: 'milk', name: '우유', emoji: '🥛', mappings: { '비타민': 'B2', '무기질 & 물': '칼슘' } },
  { id: 'shiitake', name: '말린 표고버섯', emoji: '🍄', mappings: { '비타민': 'D' } },
  { id: 'egg_yolk', name: '달걀노른자', emoji: '🍳', mappings: { '비타민': 'D' } },

  // 무기질 & 물
  { id: 'anchovy', name: '멸치', emoji: '🐟', mappings: { '무기질 & 물': '칼슘' } },
  { id: 'cheese', name: '치즈', emoji: '🧀', mappings: { '무기질 & 물': '칼슘' } },
  { id: 'beef_lean', name: '소고기(살코기)', emoji: '🥩', mappings: { '무기질 & 물': '철' } },
  { id: 'water', name: '물', emoji: '💧', mappings: { '무기질 & 물': '물' } },
  { id: 'cucumber', name: '오이', emoji: '🥒', mappings: { '무기질 & 물': '물' } }
];

const PORTALS_DATA = {
  '탄수화물': {
    color: 'portal-carb',
    badgeColor: 'bg-orange-500',
    rooms: ['녹말', '식이섬유', '당']
  },
  '지방': {
    color: 'portal-fat',
    badgeColor: 'bg-yellow-500',
    rooms: ['포화지방', '불포화지방', '트랜스지방']
  },
  '단백질': {
    color: 'portal-protein',
    badgeColor: 'bg-red-500',
    rooms: ['단백질']
  },
  '비타민': {
    color: 'portal-vitamin',
    badgeColor: 'bg-green-500',
    rooms: ['A', 'B1', 'B2', 'C', 'D']
  },
  '무기질 & 물': {
    color: 'portal-mineral',
    badgeColor: 'bg-cyan-500',
    rooms: ['칼슘', '철', '물']
  }
};

// Game Configuration & State
let gameState = {
  playerName: '',
  score: 0,
  comboCount: 0,
  lastSubcategory: '',
  lastSuccessfulFoodId: '', // For Synergy System tracking
  lives: 5,
  timer: 90, // seconds
  isGameOver: false,
  isPlaying: false,
  gameInterval: null,
  activeFood: null,
  foodQueue: [],
  correctList: [],   // Foods correctly matched -> for plate
  incorrectList: [], // Foods failed -> for incorrect review
  lockedPortals: {}, // { '지방': endTimestamp }
  draggedCard: null,
  isDragging: false,
  dragOffset: { x: 0, y: 0 },
  currentHoveredPortal: null,
  isSecretRoomOpen: false,
  activeSecretPortalName: '',
  cardFallSpeed: 0.8, // pixels per frame
  cardPositionY: 10,  // percentage
  lastFrameTime: 0,
};

// DOM References
let dom = {
  startScreen: null,
  gameScreen: null,
  resultScreen: null,
  foodContainer: null,
  fallingZone: null,
  portalsContainer: null,
  secretRoomOverlay: null,
  secretRoomGrid: null,
  secretPortalTitle: null,
  timerVal: null,
  scoreVal: null,
  livesContainer: null,
  comboVal: null,
  comboAlert: null,
  comboBuffGlow: null,
  synergyAlert: null,
  btnStart: null,
  btnRestart: null,
  nutritionPlate: null,
  incorrectNotes: null,
  totalScoreVal: null,
  accuracyVal: null,
  playerNameInput: null,
  playerNameWarn: null,
  leaderboardBody: null,
};

// Initialization when DOM ready
document.addEventListener('DOMContentLoaded', () => {
  cacheElements();
  setupEventListeners();
  resetGame();
  lucide.createIcons();
});

function cacheElements() {
  dom.startScreen = document.getElementById('start-screen');
  dom.gameScreen = document.getElementById('game-screen');
  dom.resultScreen = document.getElementById('result-screen');
  dom.foodContainer = document.getElementById('food-container');
  dom.fallingZone = document.getElementById('falling-zone');
  dom.portalsContainer = document.getElementById('portals-container');
  dom.secretRoomOverlay = document.getElementById('secret-room-overlay');
  dom.secretRoomGrid = document.getElementById('secret-room-grid');
  dom.secretPortalTitle = document.getElementById('secret-portal-title');
  dom.timerVal = document.getElementById('timer-val');
  dom.scoreVal = document.getElementById('score-val');
  dom.livesContainer = document.getElementById('lives-container');
  dom.comboVal = document.getElementById('combo-val');
  dom.comboAlert = document.getElementById('combo-alert');
  dom.comboBuffGlow = document.getElementById('combo-buff-glow');
  dom.synergyAlert = document.getElementById('synergy-alert');
  dom.btnStart = document.getElementById('btn-start');
  dom.btnRestart = document.getElementById('btn-restart');
  dom.nutritionPlate = document.getElementById('nutrition-plate');
  dom.incorrectNotes = document.getElementById('incorrect-notes');
  dom.totalScoreVal = document.getElementById('total-score-val');
  dom.accuracyVal = document.getElementById('accuracy-val');
  dom.playerNameInput = document.getElementById('player-name-input');
  dom.playerNameWarn = document.getElementById('player-name-warn');
  dom.leaderboardBody = document.getElementById('leaderboard-body');
}

function setupEventListeners() {
  dom.btnStart.addEventListener('click', () => {
    const name = dom.playerNameInput.value.trim();
    if (!name) {
      dom.playerNameWarn.classList.remove('hidden');
      dom.playerNameInput.focus();
      sfx.playError();
      return;
    }
    dom.playerNameWarn.classList.add('hidden');
    gameState.playerName = name;
    sfx.playClick();
    startGame();
  });
  dom.btnRestart.addEventListener('click', () => {
    sfx.playClick();
    resetGame();
    startGame();
  });
}

function resetGame() {
  gameState.score = 0;
  gameState.comboCount = 0;
  gameState.lastSubcategory = '';
  gameState.lastSuccessfulFoodId = '';
  gameState.lives = 5;
  gameState.timer = 90;
  gameState.isGameOver = false;
  gameState.isPlaying = false;
  gameState.correctList = [];
  gameState.incorrectList = [];
  gameState.lockedPortals = {};
  gameState.isDragging = false;
  gameState.currentHoveredPortal = null;
  gameState.isSecretRoomOpen = false;
  gameState.cardFallSpeed = 0.8;
  gameState.cardPositionY = 10;
  
  if (gameState.gameInterval) {
    clearInterval(gameState.gameInterval);
  }

  // Clear visual items
  dom.foodContainer.innerHTML = '';
  dom.secretRoomOverlay.classList.add('hidden');
  dom.comboVal.textContent = '0';
  dom.comboBuffGlow.classList.add('hidden');
  updateHUD();
  renderPortals();
}

function startGame() {
  gameState.isPlaying = true;
  gameState.isGameOver = false;
  
  dom.startScreen.classList.add('hidden');
  dom.resultScreen.classList.add('hidden');
  dom.gameScreen.classList.remove('hidden');

  // Generate initial food queue
  shuffleArray(FOOD_DATABASE);
  gameState.foodQueue = [...FOOD_DATABASE];
  
  spawnNextFood();
  
  // Timer Loop (1s intervals)
  gameState.gameInterval = setInterval(() => {
    if (!gameState.isSecretRoomOpen && !gameState.isDragging) {
      gameState.timer--;
      updateHUD();
      
      if (gameState.timer <= 0) {
        endGame();
      }
    }
    
    // Check portal lock expirations
    const now = Date.now();
    let portalChanged = false;
    Object.keys(gameState.lockedPortals).forEach(portal => {
      if (now >= gameState.lockedPortals[portal]) {
        delete gameState.lockedPortals[portal];
        portalChanged = true;
      }
    });
    if (portalChanged) {
      renderPortals();
    }
  }, 1000);

  // Start Animation Frame for card falling
  gameState.lastFrameTime = performance.now();
  requestAnimationFrame(gameLoop);
}

function gameLoop(timestamp) {
  if (!gameState.isPlaying || gameState.isGameOver) return;

  const dt = (timestamp - gameState.lastFrameTime) / 16; // Normalised to ~60fps
  gameState.lastFrameTime = timestamp;

  // Let the card fall if it's not being dragged and secret room is not open
  if (gameState.activeFood && !gameState.isDragging && !gameState.isSecretRoomOpen) {
    gameState.cardPositionY += gameState.cardFallSpeed * dt * 0.15;
    
    const cardEl = document.getElementById('falling-card');
    if (cardEl) {
      cardEl.style.top = `${gameState.cardPositionY}%`;
    }

    // Reach bottom condition (Timeout / Recycled)
    if (gameState.cardPositionY >= 82) {
      handleCardTimeout();
    }
  }

  requestAnimationFrame(gameLoop);
}

// Spawns the next food item from the queue
function spawnNextFood() {
  if (gameState.foodQueue.length === 0) {
    // Reshuffle database if empty to maintain continuous play
    gameState.foodQueue = [...FOOD_DATABASE];
    shuffleArray(gameState.foodQueue);
  }

  const food = gameState.foodQueue.shift();
  gameState.activeFood = food;
  gameState.cardPositionY = 10; // Start at top
  
  dom.foodContainer.innerHTML = '';
  
  // Create beautiful card markup
  const card = document.createElement('div');
  card.id = 'falling-card';
  card.className = 'food-card absolute left-1/2 -translate-x-1/2 bg-white/95 border-4 border-indigo-400 p-5 rounded-2xl shadow-xl flex flex-col items-center justify-center w-36 h-40 animate-float z-40 transition-shadow pointer-events-auto';
  card.style.top = `${gameState.cardPositionY}%`;
  
  // Custom Pointer Interaction
  card.addEventListener('pointerdown', startDragCard);
  
  card.innerHTML = `
    <div class="text-5xl mb-2 select-none pointer-events-none">${food.emoji}</div>
    <div class="text-xl font-bold text-slate-800 select-none pointer-events-none">${food.name}</div>
    <div class="text-[10px] text-indigo-500 font-medium tracking-widest mt-1 bg-indigo-50 px-2 py-0.5 rounded-full select-none pointer-events-none uppercase">Food Card</div>
  `;
  
  dom.foodContainer.appendChild(card);
}

function handleCardTimeout() {
  // Lose a life due to missing the recycling
  sfx.playError();
  triggerShake(dom.fallingZone);
  
  gameState.lives--;
  gameState.comboCount = 0;
  dom.comboVal.textContent = '0';
  dom.comboBuffGlow.classList.add('hidden');
  
  gameState.incorrectList.push({
    food: gameState.activeFood,
    portal: '시간 초과 (미분류)',
    correctPortal: Object.keys(gameState.activeFood.mappings).join(' 또는 '),
    correctSub: Object.entries(gameState.activeFood.mappings).map(([k,v]) => `${k}(${v})`).join(', ')
  });

  updateHUD();
  
  if (gameState.lives <= 0) {
    endGame();
  } else {
    spawnNextFood();
  }
}

// Render Baskets / Portals
function renderPortals() {
  dom.portalsContainer.innerHTML = '';
  const now = Date.now();
  
  Object.entries(PORTALS_DATA).forEach(([portalName, details]) => {
    const isLocked = gameState.lockedPortals[portalName] && now < gameState.lockedPortals[portalName];
    const lockTimeRemaining = isLocked ? Math.ceil((gameState.lockedPortals[portalName] - now) / 1000) : 0;
    
    const portalEl = document.createElement('div');
    portalEl.className = `portal-glow relative flex flex-col items-center justify-between p-4 h-36 w-1/5 rounded-2xl border-4 bg-slate-50 shadow-md transition-all duration-300 ${details.color} ${isLocked ? 'border-red-400 opacity-60 bg-red-50' : 'border-slate-200 cursor-pointer'}`;
    portalEl.setAttribute('data-portal', portalName);
    
    if (isLocked) {
      portalEl.classList.add('animate-slime');
      portalEl.innerHTML = `
        <div class="absolute inset-0 bg-red-900/10 flex flex-col items-center justify-center rounded-xl backdrop-blur-[1px]">
          <i data-lucide="biohazard" class="w-10 h-10 text-red-600 animate-pulse mb-1"></i>
          <span class="text-xs font-black text-red-700 font-game">방 오염! ${lockTimeRemaining}초</span>
        </div>
      `;
    } else {
      portalEl.innerHTML = `
        <div class="flex items-center justify-center w-12 h-12 rounded-full ${details.badgeColor} text-white shadow-md">
          <i data-lucide="${getPortalIcon(portalName)}" class="w-6 h-6"></i>
        </div>
        <div class="text-center">
          <div class="text-base font-extrabold text-slate-800 tracking-tight leading-tight">${portalName}</div>
          <div class="text-[9px] text-slate-400 font-medium mt-0.5">${details.rooms.join(' • ')}</div>
        </div>
        <div class="w-full bg-slate-200/50 h-2 rounded-full overflow-hidden flex">
          ${details.rooms.map(() => `<div class="flex-1 border-r border-white/50 last:border-0"></div>`).join('')}
        </div>
      `;
    }
    
    dom.portalsContainer.appendChild(portalEl);
  });
  
  lucide.createIcons();
}

function getPortalIcon(portal) {
  switch(portal) {
    case '탄수화물': return 'wheat';
    case '지방': return 'droplet';
    case '단백질': return 'egg';
    case '비타민': return 'sparkles';
    case '무기질 & 물': return 'droplets';
    default: return 'help-circle';
  }
}

// DRAG AND DROP POINTER HANDLERS
function startDragCard(e) {
  if (gameState.isGameOver || !gameState.isPlaying) return;
  e.preventDefault();
  sfx.init();

  const card = e.currentTarget;
  gameState.draggedCard = card;
  gameState.isDragging = true;
  
  card.style.transition = 'none';
  card.classList.remove('animate-float');
  card.classList.add('shadow-2xl', 'scale-105', 'z-50');
  
  // Calculate relative pointer offset inside the card
  const rect = card.getBoundingClientRect();
  gameState.dragOffset.x = e.clientX - rect.left;
  gameState.dragOffset.y = e.clientY - rect.top;

  // Listen globally to pointermove and pointerup
  document.addEventListener('pointermove', dragCard);
  document.addEventListener('pointerup', stopDragCard);
  card.setPointerCapture(e.pointerId);
}

function dragCard(e) {
  if (!gameState.isDragging || !gameState.draggedCard) return;
  
  const zoneRect = dom.gameScreen.getBoundingClientRect();
  
  // Compute new coordinates, relative to gameScreen container
  let left = e.clientX - zoneRect.left - gameState.dragOffset.x;
  let top = e.clientY - zoneRect.top - gameState.dragOffset.y;
  
  // Keep inside horizontal boundary
  const cardWidth = gameState.draggedCard.offsetWidth;
  const cardHeight = gameState.draggedCard.offsetHeight;
  
  left = Math.max(0, Math.min(left, zoneRect.width - cardWidth));
  top = Math.max(0, Math.min(top, zoneRect.height - cardHeight + 60)); // allow a bit drag below boundary
  
  gameState.draggedCard.style.left = `${left}px`;
  gameState.draggedCard.style.top = `${top}px`;
  gameState.draggedCard.style.transform = 'none';

  // If secret room is NOT open, check for collision with major portals
  if (!gameState.isSecretRoomOpen) {
    const cardCenter = {
      x: left + cardWidth / 2 + zoneRect.left,
      y: top + cardHeight / 2 + zoneRect.top
    };
    
    let overPortal = null;
    const portals = dom.portalsContainer.children;
    
    for (let i = 0; i < portals.length; i++) {
      const p = portals[i];
      const name = p.getAttribute('data-portal');
      if (!name) continue; // locked portal
      
      const pRect = p.getBoundingClientRect();
      if (
        cardCenter.x >= pRect.left &&
        cardCenter.x <= pRect.right &&
        cardCenter.y >= pRect.top &&
        cardCenter.y <= pRect.bottom
      ) {
        overPortal = name;
        break;
      }
    }
    
    if (overPortal !== gameState.currentHoveredPortal) {
      if (gameState.currentHoveredPortal) {
        // Remove hover styles from previous portal
        const prevP = dom.portalsContainer.querySelector(`[data-portal="${gameState.currentHoveredPortal}"]`);
        if (prevP) prevP.classList.remove('drag-over');
      }
      
      gameState.currentHoveredPortal = overPortal;
      
      if (overPortal) {
        // Trigger 2-Step Popup instantly!
        const currP = dom.portalsContainer.querySelector(`[data-portal="${overPortal}"]`);
        if (currP) {
          currP.classList.add('drag-over');
          openSecretRooms(overPortal);
        }
      }
    }
  }
}

function stopDragCard(e) {
  if (!gameState.isDragging || !gameState.draggedCard) return;
  
  document.removeEventListener('pointermove', dragCard);
  document.removeEventListener('pointerup', stopDragCard);
  
  try {
    gameState.draggedCard.releasePointerCapture(e.pointerId);
  } catch(err) {}

  const card = gameState.draggedCard;
  const food = gameState.activeFood;
  
  gameState.isDragging = false;
  gameState.draggedCard = null;

  // Let's see if we are dropped inside a secret room
  if (gameState.isSecretRoomOpen) {
    const cardRect = card.getBoundingClientRect();
    const cardCenter = {
      x: cardRect.left + cardRect.width / 2,
      y: cardRect.top + cardRect.height / 2
    };

    let droppedInRoom = null;
    const rooms = dom.secretRoomGrid.children;
    for (let i = 0; i < rooms.length; i++) {
      const r = rooms[i];
      const rName = r.getAttribute('data-room');
      const rRect = r.getBoundingClientRect();
      
      if (
        cardCenter.x >= rRect.left &&
        cardCenter.x <= rRect.right &&
        cardCenter.y >= rRect.top &&
        cardCenter.y <= rRect.bottom
      ) {
        droppedInRoom = rName;
        break;
      }
    }

    if (droppedInRoom) {
      // Direct drop validation
      validateClassification(food, gameState.activeSecretPortalName, droppedInRoom);
    } else {
      // Cancel drop: Close secret room and reset card position to center-top
      closeSecretRooms();
      card.style.transition = 'top 0.3s, left 0.3s, transform 0.3s';
      card.style.left = '50%';
      card.style.transform = 'translateX(-50%)';
      gameState.cardPositionY = 15;
      card.style.top = `${gameState.cardPositionY}%`;
      card.classList.add('animate-float');
      card.classList.remove('shadow-2xl', 'scale-105');
      if (gameState.currentHoveredPortal) {
        const p = dom.portalsContainer.querySelector(`[data-portal="${gameState.currentHoveredPortal}"]`);
        if (p) p.classList.remove('drag-over');
        gameState.currentHoveredPortal = null;
      }
    }
  } else {
    // Standard dropped outside portal
    card.style.transition = 'top 0.3s, left 0.3s, transform 0.3s';
    card.style.left = '50%';
    card.style.transform = 'translateX(-50%)';
    gameState.cardPositionY = 20;
    card.style.top = `${gameState.cardPositionY}%`;
    card.classList.add('animate-float');
    card.classList.remove('shadow-2xl', 'scale-105');
  }
}

// 2-STEP SECRET ROOM OVERLAY
function openSecretRooms(portalName) {
  gameState.isSecretRoomOpen = true;
  gameState.activeSecretPortalName = portalName;
  
  dom.secretPortalTitle.textContent = `${portalName}의 하위 소분류 비밀 방`;
  dom.secretRoomGrid.innerHTML = '';
  
  const rooms = PORTALS_DATA[portalName].rooms;
  
  // Custom columns based on number of rooms
  dom.secretRoomGrid.className = `grid gap-4 w-full justify-center ${
    rooms.length === 1 ? 'grid-cols-1 max-w-xs' : 
    rooms.length === 3 ? 'grid-cols-3 max-w-4xl' : 
    'grid-cols-5 max-w-6xl'
  }`;

  rooms.forEach(room => {
    const roomEl = document.createElement('div');
    roomEl.className = 'secret-room-node h-56 flex flex-col items-center justify-center p-4 text-center cursor-pointer';
    roomEl.setAttribute('data-room', room);
    
    // Icon based on subcategory
    const iconName = getSubcategoryIcon(room);
    
    roomEl.innerHTML = `
      <div class="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center mb-3">
        <i data-lucide="${iconName}" class="w-8 h-8"></i>
      </div>
      <div class="text-2xl font-black font-game text-[#1e293b] tracking-wide mb-1">${room}</div>
      <div class="text-xs text-slate-500 font-bold">여기에 드롭하세요</div>
    `;
    
    dom.secretRoomGrid.appendChild(roomEl);
  });
  
  dom.secretRoomOverlay.classList.remove('hidden');
  dom.secretRoomOverlay.classList.add('animate-pop');
  
  lucide.createIcons();
}

function closeSecretRooms() {
  gameState.isSecretRoomOpen = false;
  gameState.activeSecretPortalName = '';
  dom.secretRoomOverlay.classList.add('hidden');
  dom.secretRoomOverlay.classList.remove('animate-pop');
  if (gameState.currentHoveredPortal) {
    const p = dom.portalsContainer.querySelector(`[data-portal="${gameState.currentHoveredPortal}"]`);
    if (p) p.classList.remove('drag-over');
    gameState.currentHoveredPortal = null;
  }
}

function getSubcategoryIcon(room) {
  switch(room) {
    case '녹말': return 'cookie';
    case '식이섬유': return 'leaf';
    case '당': return 'candy-cane';
    case '포화지방': return 'flame';
    case '불포화지방': return 'shield-check';
    case '트랜스지방': return 'skull';
    case '단백질': return 'dumbbell';
    case 'A': return 'eye';
    case 'B1': return 'battery-charging';
    case 'B2': return 'milk';
    case 'C': return 'apple';
    case 'D': return 'sun';
    case '칼슘': return 'bone';
    case '철': return 'activity';
    case '물': return 'droplet';
    default: return 'door-closed';
  }
}

// CLASSIFICATION VALIDATION
function validateClassification(food, portal, room) {
  const isCorrectPortal = food.mappings[portal] !== undefined;
  const isCorrectRoom = food.mappings[portal] === room;

  closeSecretRooms();

  if (isCorrectPortal && isCorrectRoom) {
    handleSuccess(food, portal, room);
  } else {
    handleFailure(food, portal, room);
  }
}

function handleSuccess(food, portal, room) {
  sfx.playSuccess();
  spawnScoreEffect(100);

  // Score Calculations
  let pointsGained = 100;
  
  // Synergy System Check
  // Synergy: Vitamin D (shiitake/egg yolk) -> Calcium (anchovy/milk/cheese)
  const isCalcium = (portal === '무기질 & 물' && room === '칼슘');
  const wasVitaminD = (gameState.lastSubcategory === 'D');
  
  if (wasVitaminD && isCalcium) {
    pointsGained += 500;
    triggerSynergyEffect();
  }

  // Combo Calculation
  if (gameState.lastSubcategory === room) {
    gameState.comboCount++;
    if (gameState.comboCount >= 3) {
      pointsGained *= 2; // Double score buff for combo matches!
      triggerComboEffect(portal);
    }
  } else {
    gameState.comboCount = 1;
    dom.comboBuffGlow.classList.add('hidden');
  }

  gameState.score += pointsGained;
  gameState.lastSubcategory = room;
  gameState.lastSuccessfulFoodId = food.id;

  // Add to correctly matched plate
  gameState.correctList.push({
    ...food,
    matchedPortal: portal,
    matchedSub: room
  });

  updateHUD();
  
  // Small explosion of particles at portal area
  spawnParticles(portal, '#22c55e');

  // Spawn next card
  spawnNextFood();
}

function handleFailure(food, portal, room) {
  sfx.playError();
  triggerShake(dom.fallingZone);
  
  const isTransFatOrSugar = (food.mappings['지방'] === '트랜스지방' || food.mappings['탄수화물'] === '당');
  
  // Decrease life
  gameState.lives--;
  gameState.comboCount = 0;
  dom.comboVal.textContent = '0';
  dom.comboBuffGlow.classList.add('hidden');

  // Log to Incorrect Answers
  gameState.incorrectList.push({
    food: food,
    portal: `${portal} (${room})`,
    correctPortal: Object.keys(food.mappings).join(' 또는 '),
    correctSub: Object.entries(food.mappings).map(([k,v]) => `${k}(${v})`).join(', ')
  });

  // Debuff System (Room Contamination!)
  if (isTransFatOrSugar) {
    triggerContaminationDebuff(portal);
  }

  updateHUD();

  if (gameState.lives <= 0) {
    endGame();
  } else {
    spawnNextFood();
  }
}

// COMBO AND SYNERGY TRIGGERS
function triggerComboEffect(portal) {
  sfx.playCombo();
  dom.comboBuffGlow.classList.remove('hidden');
  
  let comboMessage = "콤보 보너스! ⚡";
  switch(portal) {
    case '탄수화물': comboMessage = "탄수화물 파워! ⚡"; break;
    case '지방': comboMessage = "지방 부스터! 🔋"; break;
    case '단백질': comboMessage = "단백질 머슬 업! 💪"; break;
    case '비타민': comboMessage = "비타민 바이탈리티! 🌟"; break;
    case '무기질 & 물': comboMessage = "무기질 에너지! 💧"; break;
  }
  
  dom.comboAlert.textContent = comboMessage;
  dom.comboAlert.classList.remove('hidden');
  dom.comboAlert.classList.add('animate-bounce');
  
  setTimeout(() => {
    dom.comboAlert.classList.add('hidden');
    dom.comboAlert.classList.remove('animate-bounce');
  }, 2500);
}

function triggerSynergyEffect() {
  sfx.playSynergy();
  dom.synergyAlert.classList.remove('hidden');
  
  // Spawn particle sparkles
  for (let i = 0; i < 20; i++) {
    createTrophyParticle();
  }

  setTimeout(() => {
    dom.synergyAlert.classList.add('hidden');
  }, 3500);
}

// DEBUFF - PORTAL CONTAMINATION LOCK
function triggerContaminationDebuff(portal) {
  // Lock for 3 seconds
  const endTimestamp = Date.now() + 3000;
  gameState.lockedPortals[portal] = endTimestamp;
  
  renderPortals();
  
  // Show error text
  dom.comboAlert.textContent = `⚠️ 방 오염! [${portal}] 포털이 3초간 잠깁니다!`;
  dom.comboAlert.classList.remove('hidden');
  
  setTimeout(() => {
    dom.comboAlert.classList.add('hidden');
  }, 3000);
}

// UTILITY VISUAL EFFECTS
function spawnScoreEffect(pts) {
  const scoreBadge = document.createElement('div');
  scoreBadge.className = 'absolute text-3xl font-black text-emerald-500 font-game z-50 pointer-events-none animate-bounce';
  scoreBadge.style.left = '50%';
  scoreBadge.style.top = '40%';
  scoreBadge.style.transform = 'translate(-50%, -50%)';
  scoreBadge.textContent = `+${pts}`;
  
  dom.fallingZone.appendChild(scoreBadge);
  setTimeout(() => scoreBadge.remove(), 1000);
}

function triggerShake(element) {
  element.classList.add('animate-lock-shake');
  setTimeout(() => {
    element.classList.remove('animate-lock-shake');
  }, 500);
}

function spawnParticles(portalName, color) {
  const portalEl = dom.portalsContainer.querySelector(`[data-portal="${portalName}"]`);
  if (!portalEl) return;
  
  const rect = portalEl.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;
  
  for (let i = 0; i < 15; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = `${originX}px`;
    p.style.top = `${originY}px`;
    p.style.backgroundColor = color;
    p.style.width = `${Math.random() * 8 + 4}px`;
    p.style.height = p.style.width;
    p.style.borderRadius = '50%';
    
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 80 + 30;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance - 40; // upward bias
    
    p.style.setProperty('--x', `${x}px`);
    p.style.setProperty('--y', `${y}px`);
    
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 800);
  }
}

function createTrophyParticle() {
  const p = document.createElement('div');
  p.className = 'particle text-2xl';
  p.style.left = `${Math.random() * window.innerWidth}px`;
  p.style.top = `${Math.random() * (window.innerHeight - 300) + 100}px`;
  p.innerHTML = ['✨', '🦴', '🥛', '💪', '🦷'][Math.floor(Math.random() * 5)];
  
  const x = (Math.random() - 0.5) * 100;
  const y = -100 - Math.random() * 150;
  
  p.style.setProperty('--x', `${x}px`);
  p.style.setProperty('--y', `${y}px`);
  
  document.body.appendChild(p);
  setTimeout(() => p.remove(), 1000);
}

// UPDATE HUD
function updateHUD() {
  dom.scoreVal.textContent = gameState.score;
  dom.timerVal.textContent = gameState.timer;
  dom.comboVal.textContent = gameState.comboCount;
  
  // Render Hearts
  dom.livesContainer.innerHTML = '';
  for (let i = 0; i < 5; i++) {
    const heart = document.createElement('i');
    heart.setAttribute('data-lucide', 'heart');
    heart.className = `w-7 h-7 ${i < gameState.lives ? 'text-red-500 fill-red-500 animate-pulse' : 'text-slate-300'}`;
    dom.livesContainer.appendChild(heart);
  }
  lucide.createIcons();
}

// END GAME & REPORT COMPILATION
function endGame() {
  gameState.isPlaying = false;
  gameState.isGameOver = true;
  clearInterval(gameState.gameInterval);
  
  dom.gameScreen.classList.add('hidden');
  dom.resultScreen.classList.remove('hidden');
  
  sfx.playSynergy();
  
  // Calculate statistics
  dom.totalScoreVal.textContent = gameState.score;
  
  const totalAttempts = gameState.correctList.length + gameState.incorrectList.length;
  const accuracy = totalAttempts > 0 ? Math.round((gameState.correctList.length / totalAttempts) * 100) : 0;
  dom.accuracyVal.textContent = `${accuracy}%`;

  // Save score & render leaderboard
  const nameToSave = gameState.playerName || '익명';
  const entrySaved = saveLeaderboard(nameToSave, gameState.score, accuracy);
  renderLeaderboard(entrySaved);

  renderNutritionPlate();
  renderIncorrectNotes();
}

// RENDER TODAY'S LUNCH PLATE (오늘의 영양 식판)
function renderNutritionPlate() {
  dom.nutritionPlate.innerHTML = '';
  
  // Define compartments
  const compartments = {
    rice: { title: '🍚 주식 (녹말)', matches: (item) => item.matchedSub === '녹말', desc: '현미, 고구마, 감자' },
    soup: { title: '💧 국/수분 (물/수분)', matches: (item) => ['물', '수박', '오이'].includes(item.id), desc: '물, 오이, 수박' },
    meat: { title: '🥩 단백질 & 지방 반찬', matches: (item) => item.matchedPortal === '단백질' || ['포화지방', '불포화지방'].includes(item.matchedSub), desc: '달걀, 생선, 살코기' },
    veg: { title: '🥗 비타민 (채소반찬)', matches: (item) => item.matchedPortal === '비타민', desc: '시금치, 당근' },
    mineral: { title: '🥛 무기질 (유제품/멸치)', matches: (item) => item.matchedSub === '칼슘' || item.matchedSub === '철', desc: '치즈, 멸치, 우유' },
  };

  Object.entries(compartments).forEach(([key, config]) => {
    const matchedItems = gameState.correctList.filter(config.matches);
    
    const compEl = document.createElement('div');
    compEl.className = 'tray-compartment rounded-2xl p-4 flex flex-col justify-between min-h-[140px]';
    
    let itemsHTML = '';
    if (matchedItems.length > 0) {
      // Show unique list with quantities
      const counts = {};
      matchedItems.forEach(item => { counts[item.name] = (counts[item.name] || 0) + 1; });
      
      itemsHTML = `
        <div class="flex flex-wrap gap-2 overflow-y-auto max-h-24">
          ${Object.entries(counts).map(([name, count]) => {
            const food = matchedItems.find(i => i.name === name);
            return `
              <div class="flex items-center gap-1 bg-white border border-slate-200 px-2 py-1 rounded-xl shadow-sm text-xs font-semibold">
                <span>${food.emoji}</span>
                <span>${name}</span>
                <span class="bg-indigo-100 text-indigo-700 text-[10px] px-1.5 rounded-full font-bold">x${count}</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      itemsHTML = `
        <div class="text-slate-400 text-xs text-center my-auto italic flex flex-col items-center justify-center">
          <span>비어 있음</span>
          <span class="text-[9px] text-slate-300 mt-1">추천: ${config.desc}</span>
        </div>
      `;
    }

    compEl.innerHTML = `
      <div class="text-xs font-black text-slate-700 border-b border-slate-200/60 pb-1.5 mb-2">${config.title}</div>
      ${itemsHTML}
    `;
    
    dom.nutritionPlate.appendChild(compEl);
  });
}

// RENDER INCORRECT REVIEW NOTES (오답 노트)
function renderIncorrectNotes() {
  dom.incorrectNotes.innerHTML = '';
  
  if (gameState.incorrectList.length === 0) {
    dom.incorrectNotes.innerHTML = `
      <div class="bg-emerald-50 border border-emerald-100 text-emerald-800 p-6 rounded-2xl text-center font-bold">
        🎉 완벽해요! 단 하나의 오답도 없이 백점을 기록했습니다! 최고의 영양 마스터입니다!
      </div>
    `;
    return;
  }

  // Display top unique incorrect items
  const uniqueIncs = {};
  gameState.incorrectList.forEach(item => {
    const key = `${item.food.id}-${item.portal}`;
    uniqueIncs[key] = {
      ...item,
      count: (uniqueIncs[key]?.count || 0) + 1
    };
  });

  Object.values(uniqueIncs).forEach(inc => {
    const card = document.createElement('div');
    card.className = 'bg-white border-l-4 border-red-500 p-4 rounded-xl shadow-sm flex items-start gap-3 justify-between';
    
    card.innerHTML = `
      <div class="flex items-center gap-3">
        <div class="text-4xl p-2 bg-slate-50 rounded-xl">${inc.food.emoji}</div>
        <div>
          <div class="font-black text-slate-800 text-base">
            ${inc.food.name} <span class="text-xs font-normal text-red-500 bg-red-50 px-2 py-0.5 rounded-full font-game">틀린 횟수: ${inc.count}회</span>
          </div>
          <div class="text-xs text-slate-400 mt-1">내가 선택한 오답: <strong class="text-red-500 font-bold">${inc.portal}</strong></div>
        </div>
      </div>
      <div class="text-right max-w-xs">
        <div class="text-xs font-extrabold text-slate-500">올바른 분류 가이드</div>
        <div class="text-xs text-indigo-600 font-bold mt-1 bg-indigo-50/50 px-2.5 py-1.5 rounded-lg border border-indigo-100/40 inline-block">
          ${inc.correctSub}
        </div>
      </div>
    `;
    
    dom.incorrectNotes.appendChild(card);
  });
}

// HELPER: Shuffle array
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// LOCAL LEADERBOARD SYSTEM
function saveLeaderboard(name, score, accuracy) {
  try {
    const rawData = localStorage.getItem('nutrient_master_leaderboard');
    let list = rawData ? JSON.parse(rawData) : [];
    
    const entry = {
      name: name,
      score: score,
      accuracy: accuracy,
      date: Date.now()
    };
    list.push(entry);
    
    // Sort descending by score, then accuracy, then date descending (newest first)
    list.sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      if (b.accuracy !== a.accuracy) {
        return b.accuracy - a.accuracy;
      }
      return b.date - a.date;
    });
    
    // Limit to top 10 elements in storage to keep storage clean
    list = list.slice(0, 10);
    
    localStorage.setItem('nutrient_master_leaderboard', JSON.stringify(list));
    return entry;
  } catch (err) {
    console.error('Failed to save leaderboard:', err);
    return null;
  }
}

function renderLeaderboard(currentEntry = null) {
  try {
    const rawData = localStorage.getItem('nutrient_master_leaderboard');
    const list = rawData ? JSON.parse(rawData) : [];
    
    dom.leaderboardBody.innerHTML = '';
    
    if (list.length === 0) {
      dom.leaderboardBody.innerHTML = `
        <tr>
          <td colspan="4" class="p-6 text-center text-slate-400 font-bold">
            아직 기록이 없습니다. 첫 번째 영양 마스터가 되어보세요!
          </td>
        </tr>
      `;
      return;
    }
    
    // Display top 5
    const displayList = list.slice(0, 5);
    
    displayList.forEach((entry, idx) => {
      const isCurrent = currentEntry && 
                        entry.name === currentEntry.name && 
                        entry.score === currentEntry.score && 
                        entry.date === currentEntry.date;
      
      const row = document.createElement('tr');
      row.className = isCurrent 
        ? 'bg-amber-100 border-b-4 border-[#1e293b] text-[#1e293b] font-black' 
        : 'border-b-2 border-[#1e293b] hover:bg-slate-100 transition-colors text-[#1e293b]';
        
      let rankText = `${idx + 1}위`;
      if (idx === 0) rankText = '🥇 1위';
      else if (idx === 1) rankText = '🥈 2위';
      else if (idx === 2) rankText = '🥉 3위';
      
      row.innerHTML = `
        <td class="p-3 text-center border-r-2 border-[#1e293b] font-black font-game text-sm">${rankText}</td>
        <td class="p-3 border-r-2 border-[#1e293b] font-bold text-sm">${escapeHTML(entry.name)}</td>
        <td class="p-3 text-center border-r-2 border-[#1e293b] font-bold text-sm">${entry.accuracy}%</td>
        <td class="p-3 text-right font-black font-game text-sm text-indigo-600">${entry.score.toLocaleString()} 점</td>
      `;
      
      dom.leaderboardBody.appendChild(row);
    });
  } catch (err) {
    console.error('Failed to render leaderboard:', err);
  }
}

function escapeHTML(str) {
  if (!str) return '';
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
