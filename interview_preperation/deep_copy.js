const user = {
     name: "John",
     age: 25
};

// const newUser = { ...user }; // Shallow Copy
// console.log(newUser);
// console.log(user);

const deep_new_user = JSON.parse(JSON.stringify(user)); // Deep Copy
// const deep_new_user = structuredClone(user);

console.log(deep_new_user);
console.log(user)
