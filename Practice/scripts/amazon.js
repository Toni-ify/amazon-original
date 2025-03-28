function renderProductsHtml() {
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
                src="/images/ratings/rating-${product.rating.stars * 10}.png"
                alt="rating-image"
                class="rating"
              />
            </div>
            <div class="count">${product.rating.count}</div>
          </div>

          <div class="price">$${(product.priceCents / 100).toFixed(2)}</div>

          <div class="product-quantity-container">
            <select
              class="js-quantity-selector"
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
        <div
          class="hidden-added-to-cart js-added-to-cart"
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
}

renderProductsHtml();

const addBtnList = document.querySelectorAll(".js-cart-btn");

addBtnList.forEach((button, index) => {
  button.addEventListener("click", () => {
    const cartCountEle = document.querySelector(".js-cart-count");
    const { productId } = button.dataset;

    // Get the value inside the selector element via the DOM.
    let itemQnt;
    const quantitySelectorEle = document.querySelectorAll(
      ".js-quantity-selector"
    );
    quantitySelectorEle.forEach((qtySelecttorHtml, index2) => {
      if (index === index2) {
        itemQnt = Number(qtySelecttorHtml.value);
      }
    });

    // Check if product in cart.
    let matchingItem;
    cart.forEach((item) => {
      if (item.productId === productId) {
        matchingItem = item;
      }
    });

    // If product in cart, update the quantity or add new product if not found.
    if (matchingItem) {
      matchingItem.quantity += 1;
    } else {
      cart.push({
        productId: productId,
        quantity: itemQnt,
      });
    }

    // Sum total product quantities in the cart list.
    let totalProductQty = 0;
    cart.forEach((productQtyObj) => {
      totalProductQty += productQtyObj.quantity;
    });

    // Show the total product quantity on the web page via DOM.
    cartCountEle.innerText = totalProductQty;

    // Show 'Added' content on the web page when 'Add to Cart' button is clicked.
    const addedCartEle = document.querySelectorAll(".js-added-to-cart");
    addedCartEle.forEach((html, index1) => {
      const name = html.dataset.productName;
      if (index === index1) {
        // Show content
        html.style.opacity = 1;

        // Hide it after 1 second
        setTimeout(() => {
          html.style.opacity = 0;
        }, 1000);
      }
    });
  });
});
