// 1. Factorial (n!)
function factorial(n) {
    if (n < 0) return "Undefined";
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
}

// 2. Prime Number Check
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// 3. Fibonacci Sequence (Generates n terms)
function generateFibonacci(n) {
    let sequence = [0, 1];
    if (n <= 0) return [];
    if (n === 1) return [0];
    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence;
}

// Test checks
console.log(factorial(5)); // 120
console.log(isPrime(7)); // true
console.log(generateFibonacci(8)); // [0, 1, 1, 2, 3, 5, 8, 13]