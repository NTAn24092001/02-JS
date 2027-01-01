// 1. map(): tạo 1 mảng mới dựa trên từng phần tử của mảng gốc
const arr = [1, 2, 3, 4, 5];
console.log(map(arr, (item) => item * 2)); // [2, 4, 6, 8, 10]

function map(arr, callback) {
    const newArr = [];
    for (let i = 0; i < arr.length; i++) {
        newArr[i] = callback(arr[i], i, arr);
    }
    return newArr;
}

// 2. filter(): tạo ra 1 mảng mới chứa các phần tử thỏa mãn điều kiện trong hàm
const newArr = filter(arr, (item) => item % 2 === 0);
console.log(newArr); // [2, 4]

function filter(arr, callback) {
    const newArr = [];
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            newArr[newArr.length] = arr[i];
        }
    }
    return newArr;
}

// 3. find(): trả về giá trị của phần tử đầu tiên của mảng thỏa mãn điều kiện trong hàm, nếu không phần tử nào thỏa mãn thì nó trả undefined
function find(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            return arr[i];
        }
    }
    return undefined;
}
const foundItem = find(arr, (item) => item % 2 === 0);
console.log(foundItem);

// 4. reduce(): trả về 1 giá trị duy nhất (từ trái qua phải)
function reduce(arr, callback, initialValue) {
    let accumulator = initialValue;
    for (let i = 0; i < arr.length; i++) {
        accumulator = callback(accumulator, arr[i], i, arr);
    }
    return accumulator;
}
const sum = reduce(arr, (accumulator, currentValue) => accumulator + currentValue, 0);
console.log(sum); // 15

// 5. some(): kiểm tra xem có ít nhất 1 phần tử trong mảng thỏa mãn điều kiện trong hàm hay không, trả về true/false
function some(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            return true;
        }
    }
    return false;
}
const hasEvenNumber = some(arr, (item) => item % 2 !== 0);
console.log(hasEvenNumber); // true

// 6. every(): kiểm tra tất cả các phần tử trong mảng có thỏa mãn không, trả về true/false
function every(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
        if (!callback(arr[i], i, arr)) {
            return false;
        }
    }
    return true;
}
const allEvenNumbers = every(arr, (item) => item % 2 === 0);
console.log(allEvenNumbers); // false

// 7. push(): thêm 1 hoặc nhiều phần tử vào cuối mảng, trả về độ dài mới của mảng
function push(arr, ...elements) {
    for (let i = 0; i < elements.length; i++) {
        arr[arr.length] = elements[i];
    }
    return arr.length;
}
const newLength = push(arr, 6, 7, 8);
console.log(newLength);

// 8. shift(): loại bỏ phần tử đầu tiên của mảng và trả về phần tử đã bị loại bỏ
function shift(arr) {
    if (arr.length === 0) {
        return undefined;
    }
    const firstElement = arr[0];
    for (let i = 1; i < arr.length; i++) {
        arr[i - 1] = arr[i];
    }
    arr.length--;
    return firstElement;
}
const firstElement = shift(arr);
console.log(firstElement);

// 9. sort(): sắp xếp các phần tử của mảng theo thứ tự tăng dần/ giảm dần
function sort(arr, compareFunction) {
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (compareFunction(arr[i], arr[j]) > 0) {
                const temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
    }
    return arr;
}
const sortedArr = sort(arr, (a, b) => a - b);
console.log(sortedArr);