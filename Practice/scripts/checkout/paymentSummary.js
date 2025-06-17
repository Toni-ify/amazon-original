import { cart } from "../../../data/cart.js";
import { getProduct } from "../../../data/products.js";
import { getDeliveryOption } from "../../../data/deliveryOptions.js";
import { formatCurrency } from "../utils/money.js";
import { addOrder } from "../../../data/orders.js";

export function renderPaymentSummary() {
  let productPriceCents = 0;

  let shippingPriceCents = 0;

  let totalQuantity = 0;

  cart.forEach((cartItem) => {
    const deliveryOptionId = cartItem.deliveryOptionId;

    const deliveryOption = getDeliveryOption(deliveryOptionId);
    shippingPriceCents += deliveryOption.priceCents;

    const productId = cartItem.productId;

    const product = getProduct(productId);

    const quantity = cartItem.quantity;

    const price = product.priceCents;

    const cost = quantity * price;

    productPriceCents += cost;

    totalQuantity += quantity;
  });

  const totalBeforeTaxCents = productPriceCents + shippingPriceCents;
  const taxCents = (10 / 100) * totalBeforeTaxCents;
  const totalCents = totalBeforeTaxCents + taxCents;

  const html = `
          <div class="payment-summary-title">Order Summary</div>

          <div class="payment-summary-info">
            <div class="payment-summary-row">
              <div>Items (${totalQuantity}):</div>
              <div class="payment-summary-money">$${formatCurrency(
                productPriceCents
              )}</div>
            </div>

            <div class="payment-summary-row">
              <div>Shipping &amp; handling:</div>
              <div class="payment-summary-money">$${formatCurrency(
                shippingPriceCents
              )}</div>
            </div>

            <div class="payment-summary-row subtotal-row">
              <div>Total before tax:</div>
              <div class="payment-summary-money">$${formatCurrency(
                totalBeforeTaxCents
              )}</div>
            </div>

            <div class="payment-summary-row">
              <div>Estimated tax (10%):</div>
              <div class="payment-summary-money">$${formatCurrency(
                taxCents
              )}</div>
            </div>

            <div class="payment-summary-row total-payment">
              <div>Order total:</div>
              <div class="payment-summary-money">$${formatCurrency(
                totalCents
              )}</div>
            </div>

            <button class="place-your-order-btn js-place-order">Place your order</button>
          </div>`;

  document.querySelector(".js-payment-summary").innerHTML = html;

  document
    .querySelector(".js-place-order")
    .addEventListener("click", async () => {
      try {
        const response = await fetch("https://supersimplebackend.dev/orders", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            cart: cart,
          }),
        });

        const order = await response.json();
        addOrder(order);
      } catch (error) {
        console.log("Unexpected error. Try again later.");
      }

      window.location.href = "orders.html";
    });
}
