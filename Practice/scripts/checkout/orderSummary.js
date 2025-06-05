import {
  cart,
  removeFromCart,
  updateQuantity,
  updateDeliveryOption,
} from "../../../data/cart.js";
import { products, getProduct } from "../../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import {
  deliveryOptions,
  calculateDeliveryDate,
  getDeliveryOption,
} from "../../../data/deliveryOptions.js";
import { renderPaymentSummary } from "./paymentSummary.js";

export function renderOrderSummary() {
  // Check if item in cart matches product in products list. if true use the data in product to generate the checkout html.
  let checkoutHTML = "";
  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    let matchingProduct = getProduct(productId);

    // Check if 'deliveryOptionId' is in cartItems using deliveryOptions.
    const deliveryOptionId = cartItem.deliveryOptionId;

    const deliveryOption = getDeliveryOption(deliveryOptionId);

    checkoutHTML += `
      <div class="cart-container js-cart-container js-cart-container-${
        matchingProduct.id
      }">
      <div class="delivery-date-title">Delivery date: ${calculateDeliveryDate(
        deliveryOption.deliveryDays
      )}</div>

      <div class="product-details-container">
        <div class="product-img-container">
          <img src="/${matchingProduct.image}" class="product-img" />
        </div>

        <div class="product-info">
          <div class="product-name margin-bottom">${matchingProduct.name}</div>
          <div class="product-price margin-bottom">
            $${formatCurrency(matchingProduct.priceCents)}
          </div>
          <div class="quantity-update-delete  js-product-quantity-${
            matchingProduct.id
          }">
                <span>
                  Quantity:
                  <span class="product-qnty js-product-qnty-${
                    matchingProduct.id
                  }"
                    >${cartItem.quantity}
                  </span>
                </span>
                <span class="update-link link js-update-link" data-product-id="${
                  matchingProduct.id
                }">
                    Update
                </span>
                <input class="quantity-input js-quantity-input-${
                  matchingProduct.id
                }"/>
                <span class="save-quantity-link js-save-quantity-link-${
                  matchingProduct.id
                } js-save-quantity"
                data-product-id="${matchingProduct.id}">
                  Save
                </span>
                <span
                  class="delete-link link js-delete-link js-delete-link-${
                    matchingProduct.id
                  }"
                  data-product-id="${matchingProduct.id}">
                    Delete
                  </span>
          </div>
        </div>

        <div class="delivery-options">
          <div class="delivery-option-title">Choose a delivery option:</div>
          ${deliveryOptionsHtml(matchingProduct, cartItem)}
           
        </div>
      </div>
    </div>
              `;
  });
  document.querySelector(".js-order-summary").innerHTML = checkoutHTML;

  function deliveryOptionsHtml(matchingProduct, cartItem) {
    let html = "";

    deliveryOptions.forEach((deliveryOption) => {
      const deliveryPrice =
        deliveryOption.priceCents === 0
          ? "FREE Shipping"
          : `$${formatCurrency(deliveryOption.priceCents)} - Shipping`;
      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

      html += ` 
      <div class="delivery-option js-delivery-option"
      data-product-id="${matchingProduct.id}"
      data-delivery-option-id="${deliveryOption.id}"> 
        <input
          type="radio"
          name="delivery-option-${matchingProduct.id}"
          ${isChecked ? "checked" : ""}
          class="delivery-option-input"
        />
        <div>
          <div class="delivery-date">${calculateDeliveryDate(
            deliveryOption.deliveryDays
          )}</div>
          <div class="delivery-price">${deliveryPrice}</div>
        </div>
       </div> `;
    });

    return html;
  }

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

  // updateCartQuantity();

  // Select all the 'Update' elements from the web page via DOM.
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
        renderOrderSummary();
        renderPaymentSummary();
      });

      const inputEle = document.querySelector(
        `.js-quantity-input-${productId}`
      );

      inputEle.addEventListener("keyup", (event) => {
        if (event.key === "Enter") {
          updateQuantity(productId);
          updateCartQuantity();
          cartContainer.classList.remove("is-editing-quantity");
          renderOrderSummary();
          renderPaymentSummary();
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
      const container = document.querySelector(
        `.js-cart-container-${productId}`
      );
      container.remove();
      // updateCartQuantity();
      renderOrderSummary();
      renderPaymentSummary();
    });
  });

  // Add event listener to all the delivery options.
  document.querySelectorAll(".js-delivery-option").forEach((element) => {
    element.addEventListener("click", () => {
      const { productId, deliveryOptionId } = element.dataset;
      updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummary();
      renderPaymentSummary();
    });
  });
}
