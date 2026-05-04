/*You are given this code:



let r1 = n1 % 2 === 0 ? n1 / 2 : n1 * 2;
let r2 = n2 % 2 === 0 ? n2 / 2 : n2 * 2;
let r3 = n3 % 2 === 0 ? n3 / 2 : n3 * 2;
Task
Convert this into a function
Use that function to compute r1, r2, r3
*/
let n1 = 5;
let n2 = 8;
let n3 = 3;
function reuse(x) {
  if(x% 2 === 0) {
    return x/2;
  } else {
    return x*2;
  }
}
let r1 = reuse(n1);
let r2 = reuse(n2);
let r3 = reuse(n3);