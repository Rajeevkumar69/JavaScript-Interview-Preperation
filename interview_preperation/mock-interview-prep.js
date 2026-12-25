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