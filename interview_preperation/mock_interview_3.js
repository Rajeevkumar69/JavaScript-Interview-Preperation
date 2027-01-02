// HOF:- Higher Order Functions, A function that takes a
//       function as an argunamnt called as HOF

function add(a, b, cb) {
     let result = a + b;
     cb(result);
}

add(2, 3, val => console.log(val));

// To resolve the issue of callback-hell Promise gets introduced