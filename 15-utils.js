// 1. trim(): dùng để loại bỏ khoảng trắng
let str = "    Javascript is awesome    ";
function trim(str) {
    return str.trim();
}
console.log(trim(str)); // "Javascript is awesome"

// 2. toLowerCase(): dùng để chuyển đổi chuỗi thành chữ thường
function toLowerCase(str) {
    return str.toLowerCase();
}
function toUpperCase(str) {
    return str.toUpperCase();
}
console.log(toLowerCase(str)); // "    javascript is awesome    "
console.log(toUpperCase(str)); // "    JAVASCRIPT IS AWESOME    "

// 3. include(): trả về true/false, dùng để kiểm tra xem chuỗi có chứa chuỗi con hay không
function include(str, substring) {
    return str.includes(substring);
}
console.log(include(str, "awesome")); // true
console.log(include(str, "Awesome")); // false

// 4. replace(): dùng để thay thế 1 chuỗi bằng chuỗi khác
function replace(str, oldSubstring, newSubstring) {
    return str.replace(oldSubstring, newSubstring);
}
console.log(replace(str, "awesome", "fun")); // "    Javascript is fun    "

// 5. split(): chia 1 chuỗi thành 1 array các chuỗi con dựa trên ký tự phân cách
function split(str, separator) {
    return str.split(separator);
}
console.log(split(str, " ")); // ["    Javascript", "is", "awesome    "]

const email = "emailA@gmail.com, emailB@gmail.com";
let newEmail = email.split(", ");
console.log(newEmail); // ["emailA@gmail.com", "emailB@gmail.com"]

let newEmail2 = email.split("a");
console.log(newEmail2);

// 6. substring(): trả về 1 phần của chuỗi, bắt đầu từ index được chỉ định hoặc đến cuối chuỗi
function substring(str, start, end) {
    return str.substring(start, end);
}
console.log(substring(str, 4, 15)); // "Javascript"
console.log(substring(str, 5)); // "avascript is awesome    "

// 7. indexOf(): trả về vị trí xuất hiện đầu tiên của chuỗi, nếu không tìm thấy nó thì trả về -1
function indexOf(str, substring) {
    return str.indexOf(substring);
}

console.log(indexOf(str, "awesome")); // 17
console.log(indexOf(str, "Awesome")); // -1

for (let i = 0; i < str.length; i++) {
    if (str[i] === "w") {
        console.log(i);
    }
}