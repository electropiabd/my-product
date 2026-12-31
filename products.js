
const products = [
  {
    name: "Hisense 1.5 Ton Inverter AC",
    image: "product.jpg",
    mrp: 78990,
    price: 49500,
    offerNote: "Free installation",
    description: "An energy-saving air conditioner for medium-sized rooms.",
    features: ["Inverter compressor", "Fast cooling", "Remote control"]
  },
  {
    name: "Haier Vacuum Cleaner",
    image: "product2.jpg",
    mrp: 82500,
    price: 54900,
    description: "A practical vacuum cleaner for everyday home cleaning."
  },
  {
    name: "Gree Microwave Oven",
    image: "product3.jpg",
    mrp: 89900,
    price: 59500,
    description: "A convenient microwave oven for everyday cooking and reheating."
  }
];

const productsEl = document.querySelector(".products");

products.forEach(function (product) {
  const card = document.createElement("div");
  card.className = "card";

  let note = "";
  if (product.offerNote) {
    note = `<p class="offer">${product.offerNote}</p>`;
  }

  let features = "";
  if (product.features) {
    features = "<ul>" + product.features.map(function (f) {
      return `<li>${f}</li>`;
    }).join("") + "</ul>";
  }

  card.innerHTML = `
    <h1>${product.name}</h1>
    <img src="${product.image}" alt="${product.name}" width="300">
    <p class="mrp"><del>MRP: Tk ${product.mrp.toLocaleString("en-US")}</del></p>
    <p class="offer">Offer Price: Tk ${product.price.toLocaleString("en-US")}</p>
    ${note}
    <p>${product.description}</p>
    ${features}
    <p><a href="https://www.electropia.com">Visit our store</a></p>
    <button class="add-btn" data-name="${product.name}" data-price="${product.price}">Add to cart</button>
  `;

  productsEl.appendChild(card);
});