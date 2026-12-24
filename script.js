console.log("script loaded", document.querySelectorAll(".card button").length);



const cartCount = document.querySelector("#cart-count");
const buttons = document.querySelectorAll(".card button");

let count = 0;

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    count = count + 1;
    cartCount.textContent = count;
      
    button.textContent = "Added ✓";

    setTimeout(function () {
      button.textContent = "Add to cart";
    }, 1000);
  });
});

