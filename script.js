function greet(name) {
    console.log("Hello " + name + "!");
}
function isEven(n) {
  if (n % 2 === 0) {
    return "even";
  } else {
    return "odd";
  }
}
console.log(isEven(8));   // even
console.log(isEven(7));   // odd
function fizzBuzz(n) {
  if (n % 3 === 0) {
    return "fizz";
  } else if (n % 5 === 0) {
    return "buzz";
  } else {
    return n;
  }
}
function double(n) {
  console.log(n * 2);
}
function double(n) {
  return n * 2;
}
names.forEach(function(name) {
    console.log(name);
}
for (let i = 0; i < names.length; i++) {
    console.log(names[i]);
} 
names.forEach(function(name) {
    if (name.length > 4 ) {
        console.log("Hello " + name + "!");
    }
});
for (let i = 0; i <prices.length; i++) {
    console.log(prices);
}
let total = 0;
prices.forEach(function(price) {
    total = total + price;
});