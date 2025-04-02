import { cart, removeFromCart, updateQuantity } from "../../data/cart.js";
import { products } from "../../data/products.js";
import { formatCurrency } from "./utils/money.js";

function renderCheckoutHtml() {
  // Check if item in cart matches product in products list. if true use the data in product to generate the checkout html.
  let checkoutHTML = "";
  cart.forEach((cartItem) => {
    let matchingProduct;
    products.forEach((product) => {
      if (product.id === cartItem.productId) {
        matchingProduct = product;
      }
    });

    checkoutHTML += `<div class="cart-container js-cart-container-${
      matchingProduct.id
    }">
                <div class="delivery-date-title">
                  Delivery date: Friday, 4 April
                </div>
    
                <div class="product-details-container">
                  <div class="product-img-container">
                    <img
                      src="/${matchingProduct.image}"
                      class="product-img"
                    />
                  </div>
    
                  <div class="product-info">
                    <div class="product-name margin-bottom">
                      ${matchingProduct.name}
                    </div>
                    <div class="product-price margin-bottom">$${formatCurrency(
                      matchingProduct.priceCents
                    )}</div>
                    <div
                      class="quantity-update-delete js-product-quantity-${
                        matchingProduct.id
                      }"
                    >
                      Qantity:
                      <span
                        class="product-qnty js-product-qnty-${
                          matchingProduct.id
                        }"
                        >${cartItem.quantity}</span
                      >
                      <span
                        class="update-link link js-update-link" data-product-id="${
                          matchingProduct.id
                        }"
                    
                        >Update</span
                      >
                      <input
                        class="quantity-input js-quantity-input-${
                          matchingProduct.id
                        }"
                      />
                      <span
                        class="save-quantity-link js-save-quantity-link-${
                          matchingProduct.id
                        } js-save-quantity"
                        
                        data-product-id="${matchingProduct.id}">Save</span
                      >
                      <span
                        class="delete-link link js-delete-link" data-product-id= "${
                          matchingProduct.id
                        }"
                        
                        >Delete</span
                      >
                    </div>
                  </div>
    
                  <div class="delivery-options">
                    <div class="delivery-option-title">
                      Choose a delivery option:
                    </div>
    
                    <div
                      class="delivery-option js-delivery-option"
                      data-product-id="e43638ce-6aa0-4b85-b27f-e1d07eb678c6"
                      data-delivery-option-id="1"
                    >
                      <input
                        type="radio"
                        name="delivery-option-${matchingProduct.id}"
                        checked=""
                        class="delivery-option-input"
                      />
                      <div>
                        <div class="delivery-date">Friday, 4 April</div>
                        <div class="delivery-price">FREE Shipping</div>
                      </div>
                    </div>
                    <div
                      class="delivery-option js-delivery-option"
                      data-product-id=""
                      data-delivery-option-id="2"
                    >
                      <input
                        type="radio"
                        name="delivery-option-${matchingProduct.id}"
                        class="delivery-option-input"
                      />
                      <div>
                        <div class="delivery-date">Monday, 31 March</div>
                        <div class="delivery-price">$4.99 - Shipping</div>
                      </div>
                    </div>
                    <div
                      class="delivery-option js-delivery-option"
                      data-product-id=""
                      data-delivery-option-id="3"
                    >
                      <input
                        type="radio"
                        name="delivery-option-${matchingProduct.id}"
                        class="delivery-option-input"
                      />
                      <div>
                        <div class="delivery-date">Thursday, 27 March</div>
                        <div class="delivery-price">$9.99 - Shipping</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>`;
  });
  document.querySelector(".js-order-summary").innerHTML = checkoutHTML;
}

renderCheckoutHtml();

function updateCartQuantity() {
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  document.querySelector(
    ".js-round-bracket"
  ).innerHTML = ` (<a href="/Practice/tracking.html" class="items-count js-items-count"
            >${cartQuantity} items</a
          >)`;
}

updateCartQuantity();

// Select all the 'Update' element from the web page via DOM.
const updateEle = document.querySelectorAll(".js-update-link");

updateEle.forEach((update) => {
  update.addEventListener("click", () => {
    const { productId } = update.dataset;

    const cartContainer = document.querySelector(
      `.js-cart-container-${productId}`
    );
    const saveEle = document.querySelector(
      `.js-save-quantity-link-${productId}`
    );

    cartContainer.classList.add("is-editing-quantity");

    saveEle.addEventListener("click", () => {
      updateQuantity(productId);
      updateCartQuantity();
      cartContainer.classList.remove("is-editing-quantity");
    });

    const inputEle = document.querySelector(`.js-quantity-input-${productId}`);

    inputEle.addEventListener("keyup", (event) => {
      if (event.key === "Enter") {
        updateQuantity(productId);
        updateCartQuantity();
        cartContainer.classList.remove("is-editing-quantity");
      }
    });
  });
});

// Select all the 'Delete' element from the web page via DOM.
const deleteEle = document.querySelectorAll(".js-delete-link");

deleteEle.forEach((deletehtml) => {
  deletehtml.addEventListener("click", () => {
    const { productId } = deletehtml.dataset;

    removeFromCart(productId);
    const container = document.querySelector(`.js-cart-container-${productId}`);
    container.remove();
    updateCartQuantity();
  });
});
