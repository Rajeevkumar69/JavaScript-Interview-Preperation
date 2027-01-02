// HOF:- Higher Order Functions, A function that takes a
//       function as an argunamnt called as HOF

// A callback function is a function that's passed as an
// argunment to the another function & later we use it

function add(a, b, cb) {
     let result = a + b;
     cb(result);
}

add(2, 3, val => console.log(val));

// To resolve the issue of callback-hell Promise gets introduced
/*
Use of call back function
* API Call
* timer
* file reading
* data base queries
*/