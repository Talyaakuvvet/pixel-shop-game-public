// --------------------
// ELEMENTLER
// --------------------
const startBtn = document.getElementById("start-button");
const startCard = document.getElementById("startCard");
const marketShop = document.getElementById("marketShop");
const shopTitle = document.getElementById("shopTitle");
const itemsGrid = document.getElementById("itemsGrid");
const moneyEl = document.getElementById("money");
const sellCard = document.getElementById("thaliaShop")

// --------------------
// GAME STATE
// --------------------
let money = 300;

let items = [
  { id: "tv", name: "TV", price: 120, img: "buy-sell/tv.png", owned: false, stock: 2, myStock:0 },
  { id: "joystick", name: "Joystick", price: 80, img: "buy-sell/joystick.png", owned: false, stock: 2, myStock:0  },
  { id: "headset", name: "Headset", price: 100, img: "buy-sell/headset.png", owned: false, stock: 2, myStock:0 },
  { id: "books", name: "Books", price: 60, img: "buy-sell/books.png", owned: false, stock: 2, myStock:0 },
  { id: "phone", name: "Phone", price: 200, img: "buy-sell/phone.png", owned: false, stock: 2, myStock:0 },
  { id: "computer", name: "Computer", price: 300, img: "buy-sell/computer.png", owned: false, stock: 2, myStock:0 },
  { id: "speaker", name: "Speaker", price: 90, img: "buy-sell/speaker.png", owned: false, stock: 2, myStock:0 },
  { id: "kitchenAid", name: "KitchenAid", price: 250, img: "buy-sell/kitchenAid.png", owned: false, stock: 2, myStock:0 },
];

// --------------------
// START GAME
// --------------------
startBtn.addEventListener("click", () => {
  document.body.classList.add("game-started");

  startCard.classList.add("hidden");
  marketShop.classList.remove("hidden");

  renderMarket();
});

document.querySelector(".go-shop-btn").addEventListener("click", () => {
  marketShop.classList.add("hidden");
  thaliaShop.classList.remove("hidden");

  renderThaliaShop();

});

document.querySelector(".go-market-btn").addEventListener("click", () => {
  document.body.classList.add("game-started");

  thaliaShop.classList.add("hidden");
  marketShop.classList.remove("hidden");

  renderMarket();
});

// --------------------
// RENDER MARKET
// --------------------
function renderMarket() {
  marketGrid.innerHTML = "";
  moneyEl.textContent = money;

  items.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "item";

    const disabled = item.stock == 0 || money < item.price

    div.innerHTML = `
      <img src="${item.img}">
      <div>${item.name}</div>
      <div>💰 ${item.price}</div>
      <div>stock: ${item.stock}</div>
      <button ${disabled ? "disabled" : ""}>Buy</button>
    `;

    div.querySelector("button").addEventListener("click", () => {
      buyItem(index);
    });

    marketGrid.appendChild(div);
  });
}
// --------------------
// RENDER THALIA'S SHOP
// --------------------
function renderThaliaShop() {
  thaliaGrid.innerHTML = "";

  const ownedItems = items.filter(item => item.owned);

  if (ownedItems.length === 0) {
    thaliaGrid.innerHTML = "<p>No items yet 🧺</p>";
    return;
  }

  ownedItems.forEach(item => {
    const div = document.createElement("div");
    div.className = "item";

    div.innerHTML = `
      <img src="${item.img}">
      <div>${item.name}</div>
      <div>stock: ${item.myStock}</div>
      <button class="sell-btn">Sell</button>

      <div class="sell-panel hidden">
        <input type="number" min="1" placeholder="Set price">
        <button class="confirm-sell">Confirm</button>
      </div>
    `;

    // SELL BUTTON
    div.querySelector(".sell-btn").addEventListener("click", () => {
      div.querySelector(".sell-panel").classList.toggle("hidden");
    });

    // CONFIRM SELL
    div.querySelector(".confirm-sell").addEventListener("click", () => {
      const input = div.querySelector("input");
      const price = Number(input.value);

      if (!price || price <= 0) return;

      sellItem(item.id, price);
    });

    thaliaGrid.appendChild(div);
  });
}



// --------------------
// BUY ITEM
// --------------------
function buyItem(index) {
  const item = items[index];

  if (item.stock == 0 || money < item.price) return;
  money -= item.price;
  item.owned = true;
  item.stock -= 1;
  item.myStock += 1;
  renderMarket();
}


// --------------------
// SELL ITEM
// ----------------
function sellItem(itemId, price) {
  const item = items.find(i => i.id === itemId);
  if (!item || !item.owned) return;

  money += price;
  item.owned = false;

  renderMarket();
}

