function Cart(localStorageKey) {
  const cart = {
    cartItems: undefined,

    loadFromStorage() {
      this.cartItems = JSON.parse(localStorage.getItem(localStorageKey));

      if (this.cartItems === null) {
        this.cartItems = [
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
    },

    saveToStorage() {
      // Store cart item(s) in local storage.
      localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
    },

    addToCart(productId) {
      // Check if product in cart.
      let matchingItem;
      this.cartItems.forEach((cartItem) => {
        if (cartItem.productId === productId) {
          matchingItem = cartItem;
        }
      });

      // If product in cart, update the quantity or add new product if not found.
      if (matchingItem) {
        matchingItem.quantity += 1;
      } else {
        this.cartItems.push({
          productId: productId,
          quantity: 1,
        });
      }

      this.saveToStorage();
    },

    removeFromCart(productId) {
      this.cartItems.forEach((cartItem, index) => {
        if (cartItem.productId === productId) {
          this.cartItems.splice(index, 1);
        }
      });
      this.saveToStorage();
    },

    calculateCartQuantity() {
      let cartQuantity = 0;
      this.cartItems.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
      });
    },

    updateQuantity(productId) {
      const productQuantity = document.querySelector(
        `.js-product-qnty-${productId}`
      );
      const inputEle = document.querySelector(
        `.js-quantity-input-${productId}`
      );

      const newQuantity = Number(inputEle.value);
      const oldQuantity = Number(productQuantity.textContent);
      const sumQuantity = oldQuantity + newQuantity;
      productQuantity.textContent = sumQuantity;

      // addToCart(productId, newQuantity);
      this.updateCartProductQuantity(productId, newQuantity);

      inputEle.value = "";
    },

    updateCartProductQuantity(productId, quantity) {
      // Check if product in cart.
      let matchingItem;
      this.cartItems.forEach((cartItem) => {
        if (cartItem.productId === productId) {
          matchingItem = cartItem;
        }
      });

      // If product in cart, update the quantity or add new product if not found.
      if (matchingItem) {
        matchingItem.quantity += quantity;
      }
      this.saveToStorage();
    },

    updateDeliveryOption(productId, deliveryOptionId) {
      let matchingItem;
      this.cartItems.forEach((cartItem) => {
        if (cartItem.productId === productId) {
          matchingItem = cartItem;
        }
      });

      matchingItem.deliveryOptionId = deliveryOptionId;

      this.saveToStorage();
    },
  };

  return cart;
}

const cart = Cart("cart-oop");
const businessCart = Cart("cart-business");

cart.loadFromStorage();

businessCart.loadFromStorage();

businessCart.addToCart("83d4ca15-0f35-48f5-b7a3-1ea210004f2e");

console.log(businessCart);
console.log(cart);
