// Reverse a string without using reverse

let name = "John Diago";

let reversed_name = "";

for (let i = name.length - 1; i >= 0; i--) {
     reversed_name += name[i];
}

console.log(reversed_name);