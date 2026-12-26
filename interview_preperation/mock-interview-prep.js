// 1. Guess the output

console.log('A');

setTimeout(() => {
     console.log('B');
}, 0);

['C', 'D'].forEach((x) => {
     console.log(x);
})

console.log('E');
// A C D E B

// Get the common element form both array in 1 array

let arr1 = [1, 2, 3, 4, 5, 6];
let arr2 = [2, 3, 5, 8, 9];

let arr3 = arr1.filter((item) => arr2.includes(item));
console.log(arr3);


//Operational Chaning

let name = "John";
console.log(name ? true : false);

/*
Promise:- Promise is use to make the code asynchrounous & make the code easy to read & debug.

Asynchrounous:- JavaScript is synchronous programming language by nature So it use to execute the code line by line.

So Promise use to make the JS code async to it doesn't wait for the any particular task like API fetching
& move to the next task after completing the next task then it'll execute the API code.

There're 3 states of Promise:- pending, fulfilled, rejected

We get the data from Promise using .then operator & catch the error using .catch operator
*/

/*
Polyfills In Angular:- Use to manage the different browser support settings
*/

const names = ['Alice', "Amanda", 'Bob', 'Charlie', 'Cigu', 'David', 'Eve'];

let groupByFirstLetter = Object.groupBy(names, name => name[0])
console.log(groupByFirstLetter);

// Map is use to transform the data suppose we have an array / object & want to loop over all the data & add +2 So in this case we can use map operator

// filter is use to filter out or get the all satisfied conditioned data. It return an array

// find:- it return the 1st element which satisfy the condition


// Practical of callback, promise, async/await , clousers, splice-slice, normal & arrow function
// call, apply & bind

const str = "Rajeev_Kumar";

let result = str.replace('_', " ").toUpperCase();
console.log(result);