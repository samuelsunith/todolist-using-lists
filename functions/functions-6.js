function test(a) {
  if (a > 5) {
    return a * 2;
  }
  return a * 3;
}

console.log(test(10));
console.log(test(2));
/*
10 is passed to test() function and from if statement 10>5 so it gets executed and returns 20 to calling function and replaces calling function. so it logs 20
2 is passed to test() function and from if statement,it fails so it goes to next line which is return a*3 and it gets executed here. and replaces calling function with 30. so it logs 30
*/