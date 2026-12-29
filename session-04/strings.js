// const customer = "  Johan Botha  ";
// const  plate = "ABC 123 NC";
// const name = customer.trim();

// console.log(name);
// console.log(name.length);
// console.log(name[0]);
// console.log(name.toUpperCase());
// console.log(plate.includes("NC"));
// console.log(plate.slice(0, 3));
// console.log(plate.replace("NC", "GP"));
// console.log(plate);
// console.log(`Customer ${name} has plate ${plate}`);

// const labourHours = 3.5;
// const rate = 450;
// const total = labourHours * rate;

// console.log(total);
// console.log(total / 4);
// console.log(17 % 5);
// console.log(Math.round(2.5));
// console.log((1000 / 3).toFixed(2));
// console.log(typeof (1000 / 3).toFixed(2));
// console.log(Number("abc"));

// ############################################

const firstName = "Stefan";
const lastName = "Visser";
const fullName = `${firstName} ${lastName}`;

console.log(fullName);
console.log(fullName.length);

const vin = "1hgcm82633a004352";

console.log(vin.toUpperCase());
console.log(vin.slice(-5));

const price = 349.99;
const quantity = 3;
const vatRate = 0.15;
const subtotal = price * quantity;
const total = subtotal * (1 + vatRate);

// console.log("Total: R", total.toFixed(2));  << Wrong, it makes space between R and the total
console.log(`Total: R${total.toFixed(2)}`);


console.log(17 % 2);
console.log(18 % 2);
// Odd number gets a 1 and an even number gets a 0