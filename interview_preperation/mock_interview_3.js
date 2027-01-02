// HOF:- Higher Order Functions, A function that takes a
//       function as an argunamnt called as HOF

// A callback function is a function that's passed as an
// argunment to the another function & later we use it

/*
Callback:- call back it's a function that is passed as an argument to another function 
           they're used to handle asynchronous operations operations that may take a 
           variable amount of time such as reading a file Network requests or interacting with databases 
           we're not exactly sure when these processes are going to complete by using a callback 
           we can ensure that a function executes after these processes are complete and not before accidentally 
           all we're doing is using callback

           bro code
*/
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