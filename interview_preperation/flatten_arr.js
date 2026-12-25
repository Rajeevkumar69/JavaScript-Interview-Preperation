// Flatten a nested array without using flat method

function flatten(arr, result = []) {
     for (let item of arr) {
          if (Array.isArray(item)) {
               flatten(item, result);
          } else {
               result.push(item);
          }
     }
     return result;
}

const data = [1, [2, [3, 4], 5], 6];
console.log(flatten(data));