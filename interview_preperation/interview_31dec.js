// Return an array where each item is the product of all the other items,
// without division.
// • [1,2,3,4]

function productExceptSelf(nums) {
     const n = nums.length;
     const result = new Array(n).fill(1);

     let prefix = 1;
     for (let i = 0; i < n; i++) {
          result[i] = prefix;
          prefix *= nums[i];
     }

     let suffix = 1;
     for (let i = n - 1; i >= 0; i--) {
          result[i] *= suffix;
          suffix *= nums[i];
     }

     return result;
}

console.log(productExceptSelf([1, 2, 3, 4]));
