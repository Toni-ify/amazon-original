import { formatCurrency } from "../../scripts/utils/money.js";

// NOTE: Each situation you test is called 'test case'.

// Group of related tests is called 'test suite'.

console.log("test suite: formatCurrency");

console.log("converts cents into dollars");

// Basic test case
if (formatCurrency(2095) === "20.95") {
  console.log("passed");
} else {
  console.log("failed");
}

console.log("works with 0");

// Edge test case
if (formatCurrency(0) === "0.00") {
  console.log("passed");
} else {
  console.log("failed");
}

console.log("rounds up to the nearest cent");

// Edge test case
if (formatCurrency(2000.5) === "20.01") {
  console.log("passed");
} else {
  console.log("failed");
}

console.log("rounds down to the nearest cent");

// Edge test case
if (formatCurrency(2000.4) === "20.00") {
  console.log("passed");
} else {
  console.log("failed");
}
