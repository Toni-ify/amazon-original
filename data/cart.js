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
  } else {
    cart.push({
      productId: productId,
      quantity: itemQnt,
    });
  }

  saveToStorage();
}

export function removeFromCart(productId) {
  cart.forEach((cartItem, index) => {
    if (cartItem.productId === productId) {
      cart.splice(index, 1);
    }
  });
  saveToStorage();
}

export function calculateCartQuantity() {
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
}

export function updateQuantity(productId) {
  const productQuantity = document.querySelector(
    `.js-product-qnty-${productId}`
  );
  const inputEle = document.querySelector(`.js-quantity-input-${productId}`);

  const newQuantity = Number(inputEle.value);
  const oldQuantity = Number(productQuantity.textContent);
  const sumQuantity = oldQuantity + newQuantity;
  productQuantity.textContent = sumQuantity;

  addToCart(productId, newQuantity);

  inputEle.value = "";
}

function calculateDeliveryDate(deliveryDay) {
  let day = deliveryDay;
  let deliveryDate = "";
  let increaseMonth = 0;
  for (let i = 0; i <= day; i++) {
    const currentDate = new Date();

    let currentMonthDay = currentDate.getDate() + increaseMonth;
    increaseMonth++;
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();

    const nextDate = new Date(currentYear, currentMonth, currentMonthDay);

    let monthDay = nextDate.getDate();
    let month = nextDate.getMonth();
    let year = nextDate.getFullYear();
    let day = nextDate.getDay();

    if (day === 5) {
      increaseMonth += 2;
    } else if (day === 6) {
      increaseMonth += 1;
    }

    const date = new Date(year, month, monthDay);

    const formatCurrentDate = date.toLocaleDateString("en-GB", {
      month: "long",
      day: "numeric",
      weekday: "long",
    });
    const formattedDate = formatCurrentDate;
    const dateArray = formattedDate.split(" ");
    let formatWeekDay = "";
    let formatMonthDay = "";
    let formatMonth = "";
    dateArray.forEach((item, index) => {
      if (index === 0) {
        formatWeekDay = item;
      } else if (index === 1) {
        formatMonthDay = item;
      } else if (index === 2) {
        formatMonth = item;
      }
    });

    deliveryDate = `${formatWeekDay}, ${formatMonthDay} ${formatMonth}`;
  }
  return deliveryDate;
}
