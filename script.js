const startBtn = document.getElementById('start-button');
const startCard = document.getElementById('startCard');
const marketShop = document.getElementById('marketShop');
const thaliaShop = document.getElementById('thaliaShop');
const marketGrid = document.getElementById('marketGrid');
const thaliaGrid = document.getElementById('thaliaGrid');
const moneyEl = document.getElementById('money');

let money = 500;

let items = [
  { id: 'dry-food', name: '乾糧', price: 120, img: 'buy-sell/books.png', owned: false, stock: 5, myStock: 0 },
  { id: 'wet-food', name: '罐頭', price: 90, img: 'buy-sell/headset.png', owned: false, stock: 5, myStock: 0 },
  { id: 'cat-litter', name: '貓砂', price: 150, img: 'buy-sell/computer.png', owned: false, stock: 4, myStock: 0 },
  { id: 'leash', name: '牽繩', price: 80, img: 'buy-sell/joystick.png', owned: false, stock: 6, myStock: 0 },
  { id: 'toy-ball', name: '玩具球', price: 60, img: 'buy-sell/speaker.png', owned: false, stock: 8, myStock: 0 },
  { id: 'pet-bed', name: '寵物窩', price: 220, img: 'buy-sell/tv.png', owned: false, stock: 3, myStock: 0 },
  { id: 'scratcher', name: '貓抓板', price: 110, img: 'buy-sell/phone.png', owned: false, stock: 5, myStock: 0 },
  { id: 'carrier', name: '外出提籠', price: 260, img: 'buy-sell/kitchenAid.png', owned: false, stock: 2, myStock: 0 },
];

startBtn.addEventListener('click', () => {
  document.body.classList.add('game-started');
  startCard.classList.add('hidden');
  marketShop.classList.remove('hidden');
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
  renderMarket();
});

function renderMarket() {
  marketGrid.innerHTML = '';
  moneyEl.textContent = money;

  items.forEach((item, index) => {
    const div = document.createElement('div');
    div.className = 'item';

    const disabled = item.stock === 0 || money < item.price;

    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div>${item.name}</div>
      <div>💰 ${item.price}</div>
      <div>庫存：${item.stock}</div>
      <button ${disabled ? 'disabled' : ''}>進貨</button>
    `;

    div.querySelector('button').addEventListener('click', () => buyItem(index));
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
      <div>${item.name}</div>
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

function buyItem(index) {
  const item = items[index];
  if (!item || item.stock === 0 || money < item.price) return;

  money -= item.price;
  item.stock -= 1;
  item.myStock += 1;
  item.owned = item.myStock > 0;

  renderMarket();
}

function sellItem(itemId, price) {
  const item = items.find((i) => i.id === itemId);
  if (!item || item.myStock <= 0) return;

  money += price;
  item.myStock -= 1;
  item.owned = item.myStock > 0;

  renderThaliaShop();
}
