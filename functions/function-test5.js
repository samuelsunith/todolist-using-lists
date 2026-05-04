function discount(x) {
  return x - x*0.2;
}

function tax(x) {
  return x + x*0.1
}

function process(x) {
  if(x>100) {
    return discount(x);
  } else {
    return tax(x);
  }
}
console.log(process(200));
console.log(process(50));