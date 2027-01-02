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

// how do you read the textbox value on button click

<div class="mb-3">
     <textarea class="form-control" id="textbox" rows="3"></textarea>
     <button onclick="getData('textbox')">Get Data</button>
</div>

function getData(elementId) {
     let elementId = document.getElementById(elementId);
     console.log(elementId.value)
}
