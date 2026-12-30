const student = {
    id: 1,
    name: "Alex",
    age: 18
};
for (const property in student) {
    console.log(property);
    console.log(student[property]);
}