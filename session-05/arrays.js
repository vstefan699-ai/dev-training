const services = ["oil change", "brake pads", "wheel alignment"];

console.log(services);
console.log(services.length);
console.log(services[0]);
console.log(services[3]);
console.log(services[services.length -1]);

services.push("battery test");
console.log(services);
console.log(services.length);

const removed = services.pop();
console.log(removed);
console.log(services);

services[1] = "brake discs";
console.log(services);

console.log(services.includes("oil change"));
console.log(services.indexOf("wheel alignment"));
console.log(services.indexOf("aircon regas"));
console.log(services.join(" | "));
console.log(services.slice(0, 2));
console.log(services);
console.log(typeof services);

// ######################################

const customers = ["Pete", "Mary", "John"];
console.log(customers[1]);

customers.push("Elton");
customers.shift();

console.log(customers);
console.log(`We have ${customers.length} customers`);
console.log(customers[customers.length - 1]);

const prices = [450, 1200, 89.5];
console.log(prices[0] + prices[2]);
