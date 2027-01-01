// let firstName = "John";
// firstName = 123; // Reassigning the value of firstName
// console.log(firstName); // Output: 123

// // Hậu tố
// // student1
// const nameStudent1 = "Alice";
// const cityStudent1 = "New York";

// // student2
// const nameStudent2 = "Bob";
// const cityStudent2 = "Los Angeles";

// // Object
// const student1 = {
//     name: "Alice",
//     city: "New York"
// };

// const student2 = {
//     name: "Bob",
//     city: "Los Angeles"
// };

// Dùng tới Class
// Pascal Case
class Student {
    // hàm khởi tạo
    constructor(name, city) {
        this.name = name;
        this.city = city;
    }
    sayMyName() {
        console.log(`My name is ${this.name}`);
    }
    saySomething(message) {
        if (message) {
            console.log(`${this.name} says: ${message}`);
        } else {
            console.log("Nothing");
        }
    }
}

const student1 = new Student("Alice", "New York");
const student2 = new Student("Bob", "Los Angeles");
student1.sayMyName(); // Output: My name is Alice
student2.sayMyName(); // Output: My name is Bob
student1.saySomething(); // Output: Nothing
student1.saySomething("Hello, everyone!"); // Output: Alice says: Hello, everyone!
student2.saySomething("Hi there!"); // Output: Bob says: Hi there!
console.log(student1); // Student { name: 'Alice', city: 'New York' }
console.log(student2); // Student { name: 'Bob', city: 'Los Angeles' }