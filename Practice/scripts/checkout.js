import { cart } from "../../data/cart.js";
import { products } from "../../data/products.js";

function renderCheckoutHtml() {
  // Check if item in cart matches product in products list. if true use the data in product to generate the checkout html.
  let checkoutHTML = "";
  cart.forEach((item) => {
    let matchingProduct;
    products.forEach((product) => {
      if (product.id === item.productId) {
        matchingProduct = product;
      }
    });

    checkoutHTML += `<div class="cart-container js-cart-container">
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
                    <div class="product-price margin-bottom">$${(
                      matchingProduct.priceCents / 100
                    ).toFixed(2)}</div>
                    <div
                      class="quantity-update-delete js-product-quantity"
                    >
                      Qantity:
                      <span
                        class="product-qnty js-product-qnty"
                        >${item.quantity}</span
                      >
                      <span
                        class="update-link link js-update-link"
                    
                        >Update</span
                      >
                      <input
                        class="quantity-input js-quantity-input"
                      />
                      <span
                        class="save-quantity-link js-save-quantity-link js-save-quantity"
                        
                        >Save</span
                      >
                      <span
                        class="delete-link link js-delete-link"
                        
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
                        name="delivery-option-e43638ce-6aa0-4b85-b27f-e1d07eb678c6"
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
                      data-product-id="e43638ce-6aa0-4b85-b27f-e1d07eb678c6"
                      data-delivery-option-id="2"
                    >
                      <input
                        type="radio"
                        name="delivery-option-e43638ce-6aa0-4b85-b27f-e1d07eb678c6"
                        class="delivery-option-input"
                      />
                      <div>
                        <div class="delivery-date">Monday, 31 March</div>
                        <div class="delivery-price">$4.99 - Shipping</div>
                      </div>
                    </div>
                    <div
                      class="delivery-option js-delivery-option"
                      data-product-id="e43638ce-6aa0-4b85-b27f-e1d07eb678c6"
                      data-delivery-option-id="3"
                    >
                      <input
                        type="radio"
                        name="delivery-option-e43638ce-6aa0-4b85-b27f-e1d07eb678c6"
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
