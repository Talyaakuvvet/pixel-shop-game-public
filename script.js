const STORAGE_KEY = 'didi-petshop-v2';

const startBtn = document.getElementById('start-button');
const startCard = document.getElementById('startCard');
const marketShop = document.getElementById('marketShop');
const thaliaShop = document.getElementById('thaliaShop');
const marketGrid = document.getElementById('marketGrid');
const thaliaGrid = document.getElementById('thaliaGrid');
const moneyEl = document.getElementById('money');
const categoryBar = document.getElementById('categoryBar');

let money = 500;
let currentCategory = 'all';

let items = [
  { id: 'dry-food', name: '乾糧', category: '食品', price: 120, img: 'buy-sell/books.png', stock: 5, myStock: 0 },
  { id: 'wet-food', name: '罐頭', category: '食品', price: 90, img: 'buy-sell/headset.png', stock: 5, myStock: 0 },
  { id: 'cat-litter', name: '貓砂', category: '清潔', price: 150, img: 'buy-sell/computer.png', stock: 4, myStock: 0 },
  { id: 'leash', name: '牽繩', category: '外出', price: 80, img: 'buy-sell/joystick.png', stock: 6, myStock: 0 },
  { id: 'toy-ball', name: '玩具球', category: '玩具', price: 60, img: 'buy-sell/speaker.png', stock: 8, myStock: 0 },
  { id: 'pet-bed', name: '寵物窩', category: '居家', price: 220, img: 'buy-sell/tv.png', stock: 3, myStock: 0 },
  { id: 'scratcher', name: '貓抓板', category: '居家', price: 110, img: 'buy-sell/phone.png', stock: 5, myStock: 0 },
  { id: 'carrier', name: '外出提籠', category: '外出', price: 260, img: 'buy-sell/kitchenAid.png', stock: 2, myStock: 0 }
];

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ money, items }));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (typeof data.money === 'number') money = data.money;
    if (Array.isArray(data.items)) {
      const byId = new Map(data.items.map((x) => [x.id, x]));
      items = items.map((it) => ({ ...it, ...(byId.get(it.id) || {}) }));
    }
  } catch (_) {}
}

function resetState() {
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

function renderCategories() {
  const categories = ['all', ...new Set(items.map((x) => x.category))];
  categoryBar.innerHTML = '';
  categories.forEach((c) => {
    const btn = document.createElement('button');
    btn.className = `cat-btn ${currentCategory === c ? 'active' : ''}`;
    btn.textContent = c === 'all' ? '全部' : c;
    btn.addEventListener('click', () => {
      currentCategory = c;
      renderCategories();
      renderMarket();
    });
    categoryBar.appendChild(btn);
  });

  const resetBtn = document.createElement('button');
  resetBtn.className = 'cat-btn reset';
  resetBtn.textContent = '重置存檔';
  resetBtn.addEventListener('click', resetState);
  categoryBar.appendChild(resetBtn);
}

startBtn.addEventListener('click', () => {
  document.body.classList.add('game-started');
  startCard.classList.add('hidden');
  marketShop.classList.remove('hidden');
  renderCategories();
  renderMarket();
});

document.querySelector('.go-shop-btn').addEventListener('click', () => {
  marketShop.classList.add('hidden');
  thaliaShop.classList.remove('hidden');
  renderThaliaShop();
});

document.querySelector('.go-market-btn').addEventListener('click', () => {
  thaliaShop.classList.add('hidden');
  marketShop.classList.remove('hidden');
  renderCategories();
  renderMarket();
});

function renderMarket() {
  marketGrid.innerHTML = '';
  moneyEl.textContent = money;

  const visible = currentCategory === 'all' ? items : items.filter((i) => i.category === currentCategory);

  visible.forEach((item) => {
    const div = document.createElement('div');
    div.className = 'item';

    const disabled = item.stock === 0 || money < item.price;

    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div class="item-name">${item.name}</div>
      <div class="item-cat">${item.category}</div>
      <div>💰 ${item.price}</div>
      <div>庫存：${item.stock}</div>
      <button ${disabled ? 'disabled' : ''}>進貨</button>
    `;

    div.querySelector('button').addEventListener('click', () => buyItem(item.id));
    marketGrid.appendChild(div);
  });
}

function renderThaliaShop() {
  thaliaGrid.innerHTML = '';

  const ownedItems = items.filter((item) => item.myStock > 0);

  if (ownedItems.length === 0) {
    thaliaGrid.innerHTML = '<p>目前店內還沒有商品 🧺</p>';
    return;
  }

  ownedItems.forEach((item) => {
    const div = document.createElement('div');
    div.className = 'item';

    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div class="item-name">${item.name}</div>
      <div class="item-cat">${item.category}</div>
      <div>店內：${item.myStock}</div>
      <button class="sell-btn">販售</button>
      <div class="sell-panel hidden">
        <input type="number" min="1" placeholder="售價">
        <button class="confirm-sell">確認</button>
      </div>
    `;

    div.querySelector('.sell-btn').addEventListener('click', () => {
      div.querySelector('.sell-panel').classList.toggle('hidden');
    });

    div.querySelector('.confirm-sell').addEventListener('click', () => {
      const input = div.querySelector('input');
      const price = Number(input.value);
      if (!price || price <= 0) return;
      sellItem(item.id, price);
    });

    thaliaGrid.appendChild(div);
  });
}

function buyItem(itemId) {
  const item = items.find((i) => i.id === itemId);
  if (!item || item.stock === 0 || money < item.price) return;

  money -= item.price;
  item.stock -= 1;
  item.myStock += 1;
  saveState();
  renderMarket();
}

function sellItem(itemId, price) {
  const item = items.find((i) => i.id === itemId);
  if (!item || item.myStock <= 0) return;

  money += price;
  item.myStock -= 1;
  saveState();
  renderThaliaShop();
}

loadState();
