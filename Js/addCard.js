const wishlistBtns = document.querySelectorAll(".wishlist-card");
const addToCartBtns = document.querySelectorAll(".add-to-card-btn");

const cardItemsDiv = document.getElementById("card-Items");
const cardCount = document.getElementById("card-Count");
const totalPrice = document.getElementById("totl-Price");
const wishlistCount = document.getElementById("wishlist-Count");

let wishlistCounter = 0;
let cart = [];

wishlistBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    wishlistCounter++;
    wishlistCount.innerText = wishlistCounter;
  });
});

addToCartBtns.forEach((btn) => {
  btn.addEventListener("click", function (event) {
    const productCard = event.target.closest(".product-Card");

    const productName = productCard.querySelector(".product-name").innerText;

    const productPrice = parseInt(
      productCard.querySelector(".prduct-price").innerText.replace("$", ""),
    );

    const categoryName = productCard.querySelector(".catagory-name").innerText;

    const product = {
      name: productName,
      price: productPrice,
      category: categoryName,
      quantity: 1,
    };

    addToCart(product);
  });
});

function addToCart(product) {
  const existingItem = cart.find((item) => item.name === product.name);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push(product);
  }

  updateCart();
}

function updateCart() {
  cardItemsDiv.innerHTML = "";

  let total = 0;
  let totalItems = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;
    totalItems += item.quantity;

    const div = document.createElement("div");
    div.classList.add("flex", "justify-between", "items-center", "mb-2", "b-2");

    div.innerHTML = `
      <div class="pb-5 flex items-center justify-between">
        <div>
          <h4>${item.name}</h4>
          <p>$${item.price} x ${item.quantity}</p>
        </div>
      </div>
    `;

    cardItemsDiv.appendChild(div);
  });

  cardCount.innerText = totalItems;
  totalPrice.innerText = "$" + total;
}


