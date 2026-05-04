function multiply(a, b) {
  return a * b;
}

function process(x) {
  let y = multiply(x, 2);
  return y + 1;
}

let result = process(5);
console.log(result);
/*
from process(5) , the value 5 is passed to process() function. and from process() function it is passed to multiply function along with 2.  and now 5,2 is passed to multiply function and gets executed and returns 10. and 10 is passed on to caller function which is multiply(x,2 ) and the value from multiply(x,2) is 10. so 10 is stored in y and next line y+1 gets executed which is 11; so 11 is returned to caller function which is process(5) and let result = process(5); becomes let result = 11; and this line :console.log(result); logs 11 or displays 11 on screen. 

*/