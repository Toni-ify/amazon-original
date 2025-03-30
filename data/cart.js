export let cart = JSON.parse(localStorage.getItem("cart"));

if (cart === null) {
  cart = [
    { productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6", quantity: 1 },
    { productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d", quantity: 1 },
    { productId: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e", quantity: 1 },
  ];
}

export function saveToStorage() {
  // Store cart item(s) in local storage.
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function addToCart(productId, itemQnt) {
  // Check if product in cart.
  let matchingItem;
  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      matchingItem = cartItem;
    }
  });

  // If product in cart, update the quantity or add new product if not found.
  if (matchingItem) {
    matchingItem.quantity += itemQnt;
    saveToStorage();
  } else {
    cart.push({
      productId: productId,
      quantity: itemQnt,
    });
    saveToStorage();
  }
}

export function updateCartQuantity() {
  // Sum total product quantities in the cart list.
  let cartQuantity = 0;
  cart.forEach((item) => {
    cartQuantity += item.quantity;
  });

  return cartQuantity;
}

export function showHiddenContent(productId) {
  // Get the hidden content element via DOM.
  const hiddenContent = document.querySelector(
    `.js-added-to-cart-${productId}`
  );

  // Show 'Added' content on the web page when 'Add to Cart' button is clicked.
  hiddenContent.style.opacity = 1; // Show content
  setTimeout(() => {
    hiddenContent.style.opacity = 0;
  }, 1000); // Hide it after 1 second
  console.log(cart);
}
