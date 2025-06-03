export function getDeliveryOption(deliveryOptionId) {
  let deliveryOption;

  deliveryOptions.forEach((option) => {
    if (option.id === deliveryOptionId) {
      deliveryOption = option;
    }
  });

  return deliveryOption || deliveryOptions[0];
}

export const deliveryOptions = [
  {
    id: "1",
    deliveryDays: "7",
    priceCents: 0,
  },
  {
    id: "2",
    deliveryDays: "3",
    priceCents: 499,
  },
  {
    id: "3",
    deliveryDays: "1",
    priceCents: 999,
  },
];

export function calculateDeliveryDate(deliveryDay) {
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
