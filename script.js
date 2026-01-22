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
const basketDiv = document.querySelector(".cart-items");
const totalPrice = document.querySelector(".total-price");
const yourCartTotal = document.querySelector(".your-cart");

function calculateFinalPrice() {
  let total = selectedProducts.reduce((acc, item) => {
    return (acc = acc + item.price * item.quantity);
  }, 0);

  totalPrice.textContent = "ჯამი: $" + total.toFixed(2);
}

function calculateFinalQuantity() {
  let total = selectedProducts.reduce((acc, item) => {
    return (acc = acc + item.quantity);
  }, 0);

  yourCartTotal.textContent = "your cart (" + total + ")";
}

function renderBasket() {
  let basketString = ``;

  selectedProducts.forEach((item) => {
    let selectedProdTemplate = `
 <div class="selected-product">
          <h3 class="span1">${item.name}</h3>
          <div class="span-div">
            <span class="span2">რ/ბა: ${item.quantity}X</span>
            <span class="span3">ფასი: $${item.price.toFixed(2)}</span>
            <span class="span4">ჯამი: $${(item.quantity * item.price).toFixed(
              2
            )}</span>
             
          </div>
        </div>
`;

    basketString = basketString + selectedProdTemplate;
  });

  basketDiv.innerHTML = basketString;

  calculateFinalPrice();
  calculateFinalQuantity();
}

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

// putting all of data into HTML
cardsDiv.innerHTML = finalString;

// saving every add to cart button in var
const addToCart = document.querySelectorAll(".add-to-cart");

for (let item of addToCart) {
  item.addEventListener("click", () => {
    // new button on click, old disappears
    item.classList.add("hidden");
    item.nextElementSibling.classList.remove("hidden");

    // putting parent div of button into var
    let parentCard = item.parentElement;
    // getting name and price from parent div of button into var
    let productName = parentCard.querySelector("h3").textContent;
    let productPrice = +parentCard
      .querySelector("h4")
      .textContent.replace("$", "");
    // default quantity is 1 on click
    let productQuantity = 1;

    // putting clicked divs name price and quantity of 1 into object
    let newObject = {
      name: productName,
      price: productPrice,
      quantity: productQuantity,
    };

    // adding all objects into new selected var
    selectedProducts.push(newObject);

    renderBasket();

    console.log(selectedProducts);
  });
}

// new button var
const quantityButton = document.querySelectorAll(".quantity-button");

// cycle of new button
for (let item of quantityButton) {
  // adding button's content into var
  const decrementButton = item.querySelector(".decrement");
  const incrementButton = item.querySelector(".increment");
  const quantitySpan = item.querySelector(".quantity");

  // making same, new quantity locally
  let quantity = 1;

  // getting parent div and the name
  let parentCard = item.parentElement;
  let productName = parentCard.querySelector("h3").textContent;

  // click event on + button
  incrementButton.addEventListener("click", () => {
    // quantity increases by 1
    quantity++;
    // span element in html changes with click ++
    quantitySpan.textContent = quantity;

    // in the new array this increases quantity
    selectedProducts.map((item) => {
      item.name === productName && item.quantity++;

      renderBasket();
      console.log(selectedProducts);

      if (quantity == 10) {
        incrementButton.classList.add("hidden");
      }
    });
  });

  // click event on - button
  decrementButton.addEventListener("click", () => {
    // if quantity is 1 on the next click button will change
    // back to add to cart button
    if (quantity === 1) {
      item.classList.add("hidden");
      item.previousElementSibling.classList.remove("hidden");
      // when button disappears this removes object from the new array
      selectedProducts = selectedProducts.filter((item) => {
        return item.name !== productName;
      });

      renderBasket();
      // new button resets to 1 quantity
      console.log(selectedProducts);
      return;
    }
    // quantity changes in the array if we click on -
    selectedProducts.map((item) => {
      item.name === productName && item.quantity--;
      console.log(item);
      console.log(selectedProducts);
    });

    renderBasket();
    // new quantity is written in HTML
    quantity--;
    quantitySpan.textContent = quantity;

    if (quantity == 9) {
      incrementButton.classList.remove("hidden");
    }
  });
}
