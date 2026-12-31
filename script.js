const cart = JSON.parse(localStorage.getItem("cart-v2")) || [];

const buttons = document.querySelectorAll(".add-btn");
const countEl = document.querySelector("#cart-count");
const listEl = document.querySelector("#cart-list");
const totalEl = document.querySelector("#cart-total");
const clearBtn = document.querySelector("#clear-cart");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const name = button.dataset.name;
    const found = cart.find(function (item) {
      return item.name === name;
    });

    if (found) {
      found.qty = found.qty + 1;
    } else {
      cart.push({ name: name, price: Number(button.dataset.price), qty: 1 });
    }
    showCart();
  });
});

clearBtn.addEventListener("click", function () {
  cart.length = 0;
  showCart();
});

function makeButton(label, onClick) {
  const btn = document.createElement("button");
  btn.textContent = label;
  btn.addEventListener("click", onClick);
  return btn;
}

function showCart() {
  listEl.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach(function (item, index) {
    const subtotal = item.price * item.qty;
    const li = document.createElement("li");
    li.textContent = item.name + " x " + item.qty + " - Tk " + subtotal.toLocaleString("en-US");

    li.appendChild(makeButton("-", function () {
      item.qty = item.qty - 1;
      if (item.qty === 0) {
        cart.splice(index, 1);
      }
      showCart();
    }));

    li.appendChild(makeButton("+", function () {
      item.qty = item.qty + 1;
      showCart();
    }));

    li.appendChild(makeButton("Remove", function () {
      cart.splice(index, 1);
      showCart();
    }));

    listEl.appendChild(li);
    total = total + subtotal;
    count = count + item.qty;
  });

  countEl.textContent = count;
  totalEl.textContent = total.toLocaleString("en-US");
  localStorage.setItem("cart-v2", JSON.stringify(cart));
}

showCart();