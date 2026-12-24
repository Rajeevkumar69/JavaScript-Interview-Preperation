function sum(a) {

     return function (b) {
          return function (c) {
               return (a + b + c);
          }
     }
}

let total = sum(10)(20)(50);

console.log(total);
