import {
  cart,
  addToCart,
  updateCartProductQuantity,
  calculateCartQuantity,
} from "../../data/cart.js";
import { products, loadProducts } from "../../data/products.js";
import { formatCurrency } from "./utils/money.js";

loadProducts(renderProductsGrid);

function renderProductsGrid() {
  const productsEle = document.querySelector(".js-products-container");
  let html = "";
  products.forEach((product) => {
    html += `<div class="product">
        <div class="product-img-container">
          <img
            src="../${product.image}"
            class="product-img"
          />
        </div>

        <div class="product-details">
          <div class="product-name">
            ${product.name}
          </div>
          <div class="rating-and-count">
            <div class="rating-container">
              <img
                src="${product.getStarsUrl()}"
                alt="rating-image"
                class="rating"
              />
            </div>
            <div class="count">${product.rating.count}</div>
          </div>

          <div class="price">$${product.getPrice()}</div>

          <div class="product-quantity-container">
            <select
              class="js-quantity-selector-${product.id}"
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
            </select>
          </div>
        </div>

        ${product.extraInfoHTML()}
        <div
          class="hidden-added-to-cart js-added-to-cart-${product.id}"
        >
          <img src="/images/icons/checkmark.png" />
          Added
        </div>
        <div class="cart-btn-container">
          <button
            class="cart-btn js-cart-btn"
            data-product-id="${product.id}"
          >
            Add to Cart
          </button>
        </div>
      </div>`;
  });

  productsEle.innerHTML = html;

  function showHiddenContent(productId) {
    // Get the hidden content element via DOM.
    const hiddenContent = document.querySelector(
      `.js-added-to-cart-${productId}`
    );

    // Show 'Added' content on the web page when 'Add to Cart' button is clicked.
    hiddenContent.style.opacity = 1; // Show content
    setTimeout(() => {
      hiddenContent.style.opacity = 0;
    }, 1000); // Hide it after 1 second
  }

  function displayCartQuantity() {
    // Sum total product quantities in the cart list.
    let cartQuantity = 0;
    cart.forEach((cartItem) => {
      cartQuantity += cartItem.quantity;
    });

    // Show the total product quantity on the web page via DOM.
    document.querySelector(".js-cart-count").innerHTML = cartQuantity;
  }
  displayCartQuantity();

  const buttonElements = document.querySelectorAll(".js-cart-btn");

  buttonElements.forEach((button, index) => {
    button.addEventListener("click", () => {
      const { productId } = button.dataset;

      // Get the value inside the selector element via the DOM.
      let itemQnt;
      const quantitySelectorEle = document.querySelector(
        `.js-quantity-selector-${productId}`
      );
      itemQnt = Number(quantitySelectorEle.value);

      // Get item and add to cart.
      addToCart(productId);

      // updateCartProductQuantity(productId, itemQnt);

      showHiddenContent(productId);
      displayCartQuantity();
    });
  });
}

renderProductsGrid();
