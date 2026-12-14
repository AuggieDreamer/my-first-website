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