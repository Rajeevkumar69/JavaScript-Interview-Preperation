// Combine 2 array

const arr1 = [1, 2, 3];
const arr2 = [2, 6, 5];

// const arr3 = arr1.concat(arr2);
const arr3 = [...arr1, ...arr2];
console.log(arr3);

// Destructuring
const user = {
     name: "Aarav",
     role: "Developer",
     address: { city: "Bengaluru" }
};

const { name, role, address: { city } } = user;
console.log(name);
