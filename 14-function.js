// function sayHello() {
//     console.log("Hello");
// }

// sayHello();
// sayHello();
// sayHello();

// In 2 lần: 1 -> 10, say Hello
// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }

// console.log("Hello");

// dùng function
// function printNumber() {
//     for (let i = 1; i <= 10; i++) {
//         console.log(i);
//     }
// }

// printNumber();
// console.log("Hello");
// printNumber();
// console.log("Hello");

// parameter
// function printNumber(n) {
//     for (let i = 1; i <= n; i++) {
//         console.log(i);
//     }
// }

// printNumber(5);
// printNumber(10);
// printNumber(15);

// return value
function getMax(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}

let max = getMax(10, 15);
console.log(max);