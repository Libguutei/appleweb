let prices = [67900, 18900, 29900];
let counts = [0, 0, 0];

function change(number, amount) {
  counts[number] = counts[number] + amount;

  if (counts[number] < 0) {
    counts[number] = 0;
  }

  document.getElementById("count" + number).textContent = counts[number];
  updateTotal();
}

function updateTotal() {
  let total = 0;
  let items = 0;

  for (let i = 0; i < counts.length; i++) {
    total = total + counts[i] * prices[i];
    items = items + counts[i];
  }

  document.getElementById("total").textContent = total.toLocaleString() + "₮";
  document.getElementById("cartCount").textContent = items;
}

function order() {
  let total = 0;

  for (let i = 0; i < counts.length; i++) {
    total = total + counts[i] * prices[i];
  }

  if (total === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Order placed! Total: " + total.toLocaleString() + "₮");

  for (let i = 0; i < counts.length; i++) {
    counts[i] = 0;
    document.getElementById("count" + i).textContent = 0;
  }
  updateTotal();
}
