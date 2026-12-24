// Remove duplicate from array

const arr = [2, 3, 6, 2, 4, 3];

const new_arr = [...new Set(arr)];

console.log(new_arr);

const newArr = [];

for (let i = 0; i < arr.length; i++) {
     if (!newArr.includes(arr[i])) {
          newArr.push(arr[i]);
     }
}

console.log(newArr);