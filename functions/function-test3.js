/*
applyDiscount(x) → subtract 10%
addTax(x) → add 20%

*/
function applyDiscount(x) {
  return x - 0.1;
}
function addTax(y) {
  return y + 0.2;
}
let price = 100;
let final = addTax(applyDiscount(price));
console.log(final);