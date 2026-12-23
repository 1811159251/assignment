function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }
    return n * factorial(n - 1);
}
console.log(factorial(5)); // Output: 120
 function countdown(n) {
    if (n < 0) {
        return;
    }
    console.log(n);
    countdown(n - 1);
}
countdown(5); 
 
function sumTo(n) {
    if (n === 0) {
        return 0;
    }
    return n + sumTo(n - 1);
}
console.log(sumTo(5)); 