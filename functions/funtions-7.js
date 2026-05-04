function calc(x) {
  if (x % 2 === 0) {
    return x / 2;
  }
  return x * 2;
}

let a = calc(4);
let b = calc(a);
let c = calc(b);

console.log(a, b, c);
/*
from calc(4) 4 is passed to functionand from if statement it becomes 2. 
from calc(a) 2 is passed to functionand from if statement it becomes 1. 
from calc(b) 1 is passed to functionand it doesnt satisfies if statement it becomes 2. 
all the values returned to calling functions and replaces calling functions and from using console.log(a,b,c); it becomes 2 1 2
*/