let data = [
  {
    image: {
      thumbnail: "./assets/images/image-waffle-thumbnail.jpg",
      mobile: "./assets/images/image-waffle-mobile.jpg",
      tablet: "./assets/images/image-waffle-tablet.jpg",
      desktop: "./assets/images/image-waffle-desktop.jpg",
    },
    name: "Waffle with Berries",
    category: "Waffle",
    price: 6.5,
  },
  {
    image: {
      thumbnail: "./assets/images/image-creme-brulee-thumbnail.jpg",
      mobile: "./assets/images/image-creme-brulee-mobile.jpg",
      tablet: "./assets/images/image-creme-brulee-tablet.jpg",
      desktop: "./assets/images/image-creme-brulee-desktop.jpg",
    },
    name: "Vanilla Bean Crème Brûlée",
    category: "Crème Brûlée",
    price: 7.0,
  },
  {
    image: {
      thumbnail: "./assets/images/image-macaron-thumbnail.jpg",
      mobile: "./assets/images/image-macaron-mobile.jpg",
      tablet: "./assets/images/image-macaron-tablet.jpg",
      desktop: "./assets/images/image-macaron-desktop.jpg",
    },
    name: "Macaron Mix of Five",
    category: "Macaron",
    price: 8.0,
  },
  {
    image: {
      thumbnail: "./assets/images/image-tiramisu-thumbnail.jpg",
      mobile: "./assets/images/image-tiramisu-mobile.jpg",
      tablet: "./assets/images/image-tiramisu-tablet.jpg",
      desktop: "./assets/images/image-tiramisu-desktop.jpg",
    },
    name: "Classic Tiramisu",
    category: "Tiramisu",
    price: 5.5,
  },
  {
    image: {
      thumbnail: "./assets/images/image-baklava-thumbnail.jpg",
      mobile: "./assets/images/image-baklava-mobile.jpg",
      tablet: "./assets/images/image-baklava-tablet.jpg",
      desktop: "./assets/images/image-baklava-desktop.jpg",
    },
    name: "Pistachio Baklava",
    category: "Baklava",
    price: 4.0,
  },
  {
    image: {
      thumbnail: "./assets/images/image-meringue-thumbnail.jpg",
      mobile: "./assets/images/image-meringue-mobile.jpg",
      tablet: "./assets/images/image-meringue-tablet.jpg",
      desktop: "./assets/images/image-meringue-desktop.jpg",
    },
    name: "Lemon Meringue Pie",
    category: "Pie",
    price: 5.0,
  },
  {
    image: {
      thumbnail: "./assets/images/image-cake-thumbnail.jpg",
      mobile: "./assets/images/image-cake-mobile.jpg",
      tablet: "./assets/images/image-cake-tablet.jpg",
      desktop: "./assets/images/image-cake-desktop.jpg",
    },
    name: "Red Velvet Cake",
    category: "Cake",
    price: 4.5,
  },
  {
    image: {
      thumbnail: "./assets/images/image-brownie-thumbnail.jpg",
      mobile: "./assets/images/image-brownie-mobile.jpg",
      tablet: "./assets/images/image-brownie-tablet.jpg",
      desktop: "./assets/images/image-brownie-desktop.jpg",
    },
    name: "Salted Caramel Brownie",
    category: "Brownie",
    price: 4.5,
  },
  {
    image: {
      thumbnail: "./assets/images/image-panna-cotta-thumbnail.jpg",
      mobile: "./assets/images/image-panna-cotta-mobile.jpg",
      tablet: "./assets/images/image-panna-cotta-tablet.jpg",
      desktop: "./assets/images/image-panna-cotta-desktop.jpg",
    },
    name: "Vanilla Panna Cotta",
    category: "Panna Cotta",
    price: 6.5,
  },
];

let selectedProducts = [];

const cardsDiv = document.querySelector(".cards");

let finalString = ``;

for (let item of data) {
  const cardElement = `

<div class="card">
            <img src=${item.image.desktop} alt="${item.name}" />
            <div class="info">
              <p>${item.category}</p>
              <h3>${item.name}</h3>
              <h4>${"$" + item.price.toFixed(2)}</h4>
            </div>
            <button class="add-to-cart">
              <img src="./assets/images/icon-add-to-cart.svg" /> Add to Cart
            </button>
             <button class="hidden quantity-button">
        <img class="decrement" src="./assets/images/icon-decrement-quantity.svg" alt="">
        <span class="quantity">1</span>
        <img class="increment" src="./assets/images/icon-increment-quantity.svg" alt="">
      </button>
          </div>
`;

  finalString = finalString + cardElement;
}

cardsDiv.innerHTML = finalString;

// const hiddenButton = document.querySelectorAll(".hidden");
const addToCart = document.querySelectorAll(".add-to-cart");

for (let item of addToCart) {
  item.addEventListener("click", () => {
    item.classList.add("hidden");
    item.nextElementSibling.classList.remove("hidden");

    let parentCard = item.parentElement;
    let productName = parentCard.querySelector("h3").textContent;
    let productPrice = +parentCard
      .querySelector("h4")
      .textContent.replace("$", "");
    let productQuantity = 1;

    let newObject = {
      name: productName,
      price: productPrice,
      quantity: productQuantity,
    };

    selectedProducts.push(newObject);

    // console.log(parentCard);
    // console.log(productName);
    // console.log(productPrice);

    // console.log (newObject)
    console.log(selectedProducts)
  });
}

const quantityButton = document.querySelectorAll(".quantity-button");

for (let item of quantityButton) {
  const decrementButton = item.querySelector(".decrement");
  const incrementButton = item.querySelector(".increment");
  const quantitySpan = item.querySelector(".quantity");

  let quantity = 1;

  let parentCard = item.parentElement;
  let productName = parentCard.querySelector("h3").textContent;

  incrementButton.addEventListener("click", () => {
    quantity++;
    quantitySpan.textContent = quantity;

    // console.log(productName)
    selectedProducts.map((item) => {
      item.name === productName && item.quantity++;
      console.log(item);
      console.log(selectedProducts);
    });
  });

  decrementButton.addEventListener("click", () => {
    if (quantity === 1) {
      item.classList.add("hidden");
      item.previousElementSibling.classList.remove("hidden");

      selectedProducts = selectedProducts.filter((item) => {
        return item.name !== productName;
      });
      console.log(selectedProducts);
      return;
    }

    selectedProducts.map((item) => {
      item.name === productName && item.quantity--;
      console.log(item);
      console.log(selectedProducts);
    });

    quantity--;
    quantitySpan.textContent = quantity;
  });
}
