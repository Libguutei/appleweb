let products = [
  { name: "Vaseline Lip Therapy", category: "lips", image: "img/vaseline.jpg", price: 67900 },
  { name: "Golden Rose Plumped Lips", category: "lips", image: "img/lipgloss.jpg", price: 18900 },
  { name: "Red Lipstick", category: "lips", image: "img/lipstick.jpg", price: 24900 },
  { name: "Maybelline Lash Sensational", category: "eyes", image: "img/mascara.jpg", price: 29900 },
  { name: "Eyeshadow Palette", category: "eyes", image: "img/eyeshadow.jpg", price: 35900 },
  { name: "Cream Blush", category: "face", image: "img/blush.jpg", price: 19900 },
  { name: "Face Powder", category: "face", image: "img/powder.jpg", price: 22900 },
  { name: "Moisturizing Cream", category: "skin", image: "img/cream.jpg", price: 27900 },
  { name: "Hand & Face Cream", category: "skin", image: "img/cream2.jpg", price: 15900 },
  { name: "Pink Nail Polish", category: "nails", image: "img/nail-pink.jpg", price: 9900 },
  { name: "Glitter Nail Polish", category: "nails", image: "img/nail-glitter.jpg", price: 11900 },
  { name: "Classic Perfume", category: "perfume", image: "img/perfume.jpg", price: 89900 },
  { name: "Perfume Set", category: "perfume", image: "img/perfume2.jpg", price: 119900 },
  { name: "Dove Shampoo", category: "hair", image: "img/shampoo.jpg", price: 16900 },
  { name: "Hairbrush", category: "hair", image: "img/hairbrush.jpg", price: 12900 },
  { name: "Makeup Brushes", category: "tools", image: "img/brushes.jpg", price: 25900 },
  { name: "Pro Brush Set", category: "tools", image: "img/brushes2.jpg", price: 45900 }
];

let counts = [];
for (let i = 0; i < products.length; i++) {
  counts.push(0);
}

function money(number) {
  return number.toLocaleString("en-US") + "₮";
}

function showProducts(category) {
  let html = "";

  for (let i = 0; i < products.length; i++) {
    let p = products[i];

    if (category === "all" || p.category === category) {
      html += `
        <div class="card">
          <img src="${p.image}" alt="${p.name}">
          <h3>${p.name}</h3>
          <p class="price">${money(p.price)}</p>
          <div class="counter">
            <button onclick="change(${i}, -1)">-</button>
            <span id="count${i}">${counts[i]}</span>
            <button onclick="change(${i}, 1)">+</button>
          </div>
        </div>
      `;
    }
  }

  document.getElementById("cards").innerHTML = html;

  let buttons = document.querySelectorAll(".filter");
  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].dataset.category === category) {
      buttons[i].classList.add("active");
    } else {
      buttons[i].classList.remove("active");
    }
  }
}

function change(number, amount) {
  counts[number] = counts[number] + amount;

  if (counts[number] < 0) {
    counts[number] = 0;
  }

  document.getElementById("count" + number).textContent = counts[number];
  updateTotal();
}

function getTotal() {
  let total = 0;
  for (let i = 0; i < products.length; i++) {
    total = total + counts[i] * products[i].price;
  }
  return total;
}

function updateTotal() {
  let items = 0;
  for (let i = 0; i < counts.length; i++) {
    items = items + counts[i];
  }

  document.getElementById("total").textContent = money(getTotal());
  document.getElementById("cartCount").textContent = items;
}

function order() {
  let total = getTotal();

  if (total === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Order placed! Total: " + money(total));

  for (let i = 0; i < counts.length; i++) {
    counts[i] = 0;
  }

  let current = document.querySelector(".filter.active").dataset.category;
  showProducts(current);
  updateTotal();
}

let start = location.hash.replace("#", "");
if (document.querySelector('.filter[data-category="' + start + '"]') === null) {
  start = "all";
}
showProducts(start);
