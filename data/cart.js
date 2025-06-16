export let cart;

loadFromStorage();

export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem("cart"));

  if (cart === null) {
    cart = [
      {
        productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        quantity: 2,
        deliveryOptionId: "1",
      },
      {
        productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity: 1,
        deliveryOptionId: "2",
      },
    ];
  }
}

//  {
//       productId: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
//       quantity: 1,
//     },

export function saveToStorage() {
  // Store cart item(s) in local storage.
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function addToCart(productId) {
  // Check if product in cart.
  let matchingItem;
  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      matchingItem = cartItem;
    }
  });

  // If product in cart, update the quantity or add new product if not found.
  if (matchingItem) {
    matchingItem.quantity += 1;
  } else {
    cart.push({
      productId: productId,
      quantity: 1,
    });
  }

  saveToStorage();
}

export function removeFromCart(productId) {
  cart.forEach((cartItem, index) => {
    if (cartItem.productId === productId) {
      cart.splice(index, 1);
    }
  });
  saveToStorage();
}

export function calculateCartQuantity() {
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
}

export function updateQuantity(productId) {
  const productQuantity = document.querySelector(
    `.js-product-qnty-${productId}`
  );
  const inputEle = document.querySelector(`.js-quantity-input-${productId}`);

  const newQuantity = Number(inputEle.value);
  const oldQuantity = Number(productQuantity.textContent);
  const sumQuantity = oldQuantity + newQuantity;
  productQuantity.textContent = sumQuantity;

  // addToCart(productId, newQuantity);
  updateCartProductQuantity(productId, newQuantity);

  inputEle.value = "";
}

export function updateCartProductQuantity(productId, quantity) {
  // Check if product in cart.
  let matchingItem;
  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      matchingItem = cartItem;
    }
  });

  // If product in cart, update the quantity or add new product if not found.
  if (matchingItem) {
    matchingItem.quantity += quantity;
  }
  saveToStorage();
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  let matchingItem;
  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      matchingItem = cartItem;
    }
  });

  matchingItem.deliveryOptionId = deliveryOptionId;

  saveToStorage();
}

export function loadCart(fun) {
  const xhr = new XMLHttpRequest();

  xhr.addEventListener("load", () => {
    console.log(xhr.response);

    fun();
  });

  xhr.open("GET", "https://supersimplebackend.dev/cart");
  xhr.send();
}
