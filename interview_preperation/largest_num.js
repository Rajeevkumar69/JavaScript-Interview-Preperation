const arr = [75, 3, 6, 5, 18];

let largest_num = arr[0];

for (let i = 1; i < arr.length; i++) {
     if (arr[i] > largest_num) {
          largest_num = arr[i]
     }
}

console.log(largest_num);