// 1. Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}

// 2. Count Characters
function countCharacters(str) {
    return str.length;
}

// 3. Capitalize the first letter of each word
function capitalizeWords(sentence) {
    return sentence.split(" ").map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(" ");
}

// Test checks
console.log(reverseString("hello")); // "olleh"
console.log(countCharacters("JavaScript")); // 10
console.log(capitalizeWords("hello world from gemini")); // "Hello World From Gemini"