const cart = [];

const buttons = document.querySelectorAll(".add-btn");
const countEl = document.querySelector("#cart-count");
const listEl = document.querySelector("#cart-list");
const totalEl = document.querySelector("#cart-total");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    cart.push({
      name: button.dataset.name,
      price: Number(button.dataset.price)
    });
    showCart();
  });
});

function showCart() {
  listEl.innerHTML = "";
  let total = 0;

  cart.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = item.name + " - Tk " + item.price.toLocaleString("en-US");
    listEl.appendChild(li);
    total = total + item.price;
  });

  countEl.textContent = cart.length;
  totalEl.textContent = total.toLocaleString("en-US");
}