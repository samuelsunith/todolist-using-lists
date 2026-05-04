function inc(x) {
  return x + 1;
}

function double(x) {
  return x * 2;
}

function compute(x) {
  return inc(double(inc(x)));
}

console.log(compute(3));
/*
3 ispassed to inc(x) function. it becomes 4 and passed to double() and it becomes 8. and it returns to inc() so it becomes 9. so this line inc(double(inc(x))) replaces with 9.so using console.log() it displays 9. 

*/