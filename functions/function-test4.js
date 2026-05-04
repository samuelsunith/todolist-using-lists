function process(x) {
  // if x > 100 → apply 20% discount
  if(x>100){
    return x - x*0.2;
  } else {
    return x + x*0.1;
  }
  // else → add 10% tax
}
console.log(process(200));
console.log(process(50));