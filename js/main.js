let counter = +prompt("Please enter the number of elements:");
let dataArray = [];

for (let i = 0; i < counter; i++) {
  let data = prompt("Enter element:");
  dataArray.push(data);
}
let res = prompt("Search for element:");

let equal = false;

for (let [index, value] of dataArray.entries()) {
  if (value === res) {
    document.write(`<h1> ${res}  is in the array at index  ${index}</h1>`);
    equal = true;
    break; 
  }
}

if (!equal) {
  document.write(`<h1 class="red"> ${res} is NOT in the array</h1> `);
}
