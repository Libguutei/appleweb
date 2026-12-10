let products = [
  { name: "Vaseline Lip Therapy", category: "lips", image: "img/vaseline.jpg", desc: "Rosy Lips, 20г. Хорчийсон уруулыг зөөлрүүлнэ.", price: 67900 },
  { name: "Golden Rose Plumped Lips", category: "lips", image: "img/lipgloss.jpg", desc: "Гялтайсан будаг.", price: 18900 },
  { name: "Улаан уруулын будаг", category: "lips", image: "img/lipstick.jpg", desc: "Тод, сонгодог улаан өнгө.", price: 24900 },
  { name: "Maybelline Lash Sensational", category: "eyes", image: "img/mascara.jpg", desc: "Сормуус нь дэвбэл нислээ. Үндэсний брэнд, урбан үнэ 29900.", price: 29900 },
  { name: "Нүдний сүүдэр", category: "eyes", image: "img/eyeshadow.jpg", desc: "Олон өнгөтэй палетк, багстайгаа.", price: 35900 },
  { name: "Крем хацрын будаг", category: "face", image: "img/blush.jpg", desc: "Хацарт байгалийн туяа өгнө.", price: 19900 },
  { name: "Нүүрний пудра", category: "face", image: "img/powder.jpg", desc: "Арьсыг гөлгөр харагдуулна.", price: 22900 },
  { name: "Чийгшүүлэх тос", category: "skin", image: "img/cream.jpg", desc: "Хуурай арьсанд зориулсан өдрийн тос.", price: 27900 },
  { name: "Гар нүүрний тос", category: "skin", image: "img/cream2.jpg", desc: "Хөнгөн, хурдан шингэдэг.", price: 15900 },
  { name: "Ягаан хумсны будаг", category: "nails", image: "img/nail-pink.jpg", desc: "Гялалзсан ягаан өнгө.", price: 9900 },
  { name: "Гялтгануурт хумсны будаг", category: "nails", image: "img/nail-glitter.jpg", desc: "Баярын өдөрт зориулсан гялтгануур.", price: 11900 },
  { name: "Сонгодог үнэртэн", category: "perfume", image: "img/perfume.jpg", desc: "Цэцгийн зөөлөн үнэр.", price: 89900 },
  { name: "Үнэртний багц", category: "perfume", image: "img/perfume2.jpg", desc: "Бэлэгт тохиромжтой багц.", price: 119900 },
  { name: "Dove шампунь", category: "hair", image: "img/shampoo.jpg", desc: "Үсийг зөөлөн, чийглэг болгоно.", price: 16900 },
  { name: "Үсний сам", category: "hair", image: "img/hairbrush.jpg", desc: "Үсийг тасдахгүй самнана.", price: 12900 },
  { name: "Будалтын багс", category: "tools", image: "img/brushes.jpg", desc: "Нүүрний будалтын багсны багц.", price: 25900 },
  { name: "Мэргэжлийн багсны багц", category: "tools", image: "img/brushes2.jpg", desc: "Нүүр, нүдний будалтад бүгдэд нь.", price: 45900 }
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
          <p class="desc">${p.desc}</p>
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
