function f(x) { return x + 10;}
function g(x) { return x * 2;}
console.log(g(f(5)));
console.log(f(g(5)));
/*
when this g(f(5)) is called the value 5 is passed to f(x) function. and gets executed which becomes 15; and 15 is passed to g(x) function so it becomes 30 and 30 is returned to calling function and replaces it and using console.log() it displays 30. 
when this f(g(5)) is called the value 5 is passed to g(x) function. and gets executed which becomes 10; and 10 is passed to f(x) function so it becomes 20 and 20 is returned to calling function and replaces it and using console.log() it displays 20. 
so one is 30. next one is 20.
*/