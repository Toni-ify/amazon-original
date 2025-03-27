function renderProductsHtml() {
  const productsEle = document.querySelector(".js-products-container");
  let html = "";
  products.forEach((value) => {
    html += `<div class="product">
        <div class="product-img-container">
          <img
            src="../${value.image}"
            class="product-img"
          />
        </div>

        <div class="product-details">
          <div class="product-name">
            ${value.name}
          </div>
          <div class="rating-and-count">
            <div class="rating-container">
              <img
                src="/images/ratings/rating-${value.rating.stars * 10}.png"
                alt="rating-image"
                class="rating"
              />
            </div>
            <div class="count">${value.rating.count}</div>
          </div>

          <div class="price">$${value.priceCents / 100}</div>

          <div class="product-quantity-container">
            <select
              class="js-quantity-selector-e43638ce-6aa0-4b85-b27f-e1d07eb678c6"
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
          class="hide-added-to-cart js-added-to-cart js-added-to-cart-e43638ce-6aa0-4b85-b27f-e1d07eb678c6"
        >
          <img src="/images/icons/checkmark.png" />
          Added
        </div>
        <div class="cart-btn-container">
          <button
            class="cart-btn js-cart-btn"
            data-product-id="e43638ce-6aa0-4b85-b27f-e1d07eb678c6"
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
let cartCount = 0;
addBtnList.forEach((addBtnHtml) => {
  addBtnHtml.addEventListener("click", () => {
    const cartCountEle = document.querySelector(".js-cart-count");
    // const addedEle = document.querySelector(".js-added-to-cart");
    // addedEle.classList.add(".show-added-to-cart");
    cartCount++;
    cartCountEle.innerText = cartCount;
    console.log("add");
  });
});
