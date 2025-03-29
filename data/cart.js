export let cart = JSON.parse(localStorage.getItem("cart"));

if (cart === null) {
  cart = [
    { productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6", quantity: 1 },
    { productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d", quantity: 1 },
    { productId: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e", quantity: 1 },
  ];
}

export function getProduct(productId) {
  // Check if product in cart.
  let matchingItem;
  cart.forEach((item) => {
    if (item.productId === productId) {
      matchingItem = item;
    }
  });

  return matchingItem;
}

export function saveToStorage() {
  // Store cart item(s) in local storage.
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function updateCart(matchingItem, productId, itemQnt) {
  // If product in cart, update the quantity or add new product if not found.
  if (matchingItem) {
    matchingItem.quantity += 1;
    saveToStorage();
  } else {
    cart.push({
      productId: productId,
      quantity: itemQnt,
    });
    saveToStorage();
  }
}

export function sumCartQuantity() {
  // Sum total product quantities in the cart list.
  let cartQuantity = 0;
  cart.forEach((item) => {
    cartQuantity += item.quantity;
  });

  return cartQuantity;
}
