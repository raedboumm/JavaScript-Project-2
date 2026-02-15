// 1. Find Max and Min
function findMax(arr) {
    return Math.max(...arr);
}

function findMin(arr) {
    return Math.min(...arr);
}

// 2. Sum of Array
function sumArray(arr) {
    return arr.reduce((total, num) => total + num, 0);
}

// 3. Filter Array (Example: Filter out numbers less than 10)
function filterArray(arr, condition) {
    return arr.filter(condition);
}

// Test checks
const nums = [5, 12, 8, 20, 3];
console.log(findMax(nums)); // 20
console.log(sumArray(nums)); // 48
console.log(filterArray(nums, x => x > 10)); // [12, 20]