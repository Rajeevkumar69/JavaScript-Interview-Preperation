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