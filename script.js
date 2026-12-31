const cart = JSON.parse(localStorage.getItem("cart")) || [];

const buttons = document.querySelectorAll(".add-btn");
const countEl = document.querySelector("#cart-count");
const listEl = document.querySelector("#cart-list");
const totalEl = document.querySelector("#cart-total");
const clearBtn = document.querySelector("#clear-cart");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    cart.push({
      name: button.dataset.name,
      price: Number(button.dataset.price)
    });
    showCart();
  });
});

clearBtn.addEventListener("click", function () {
  cart.length = 0;
  showCart();
});

function showCart() {
  listEl.innerHTML = "";
  let total = 0;

  cart.forEach(function (item, index) {
    const li = document.createElement("li");
    li.textContent = item.name + " - Tk " + item.price.toLocaleString("en-US") + " ";

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      cart.splice(index, 1);
      showCart();
    });

    li.appendChild(removeBtn);
    listEl.appendChild(li);
    total = total + item.price;
  });

  countEl.textContent = cart.length;
  totalEl.textContent = total.toLocaleString("en-US");
  localStorage.setItem("cart", JSON.stringify(cart));
}

showCart();