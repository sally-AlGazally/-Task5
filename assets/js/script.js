// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"


const reverseString = (str) => {
    let reversedStr = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversedStr += str[i];
    }
    return reversedStr;
};

console.log(reverseString("javascript")); 


// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

    const isPalindrome = (str) => {
        str = str.toLowerCase();
        for (let i = 0; i < str.length / 2; i++) {
            if (str[i] !== str[str.length - 1 - i]) {
                return false;
            }
        }
        return true ;
    };

    console.log(isPalindrome("Madam")); // true
    console.log(isPalindrome("hello")); // false    


// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

let maxNumber = (arr) => {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

console.log(maxNumber([1, 10, -8, 20, 2, 0 ]));



// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120


let factorial = (num) => {
    if (num < 0) {
        return "Factorial is not defined for negative numbers.";
    }
    let result = 1;
    for (let i = 2; i <= num; i++) {
        result *= i;
    }
    return result;
}

console.log(factorial(-5));



// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. 

// A prime number is a natural number greater than 1 that 

// has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

let isPrime = (num) => {
    if (num <= 1) {
        return false;
    }
    for (let i = 2; i * i <= num; i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

console.log(isPrime(7)); // true
console.log(isPrime(10)); // false  


// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]


let removeDuplicates = (arr) => {
    let uniqueArr = [];
    let exists = false;
    for (let j = 0; j < arr.length; j++) {
        exists = false;
        for (let k = 0; k < uniqueArr.length; k++) {
            if (uniqueArr[k] === arr[j]) {
                exists = true;
                break;
            }
        }
        if (!exists) {
            uniqueArr[uniqueArr.length] = arr[j];
        }
    }
    return uniqueArr;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); 



// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55


let findMissingNumber = (arr) => {
for (let target =1 ; target <= 100; target++) {
    let found = false;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            found = true;
            break;
        }
    }
    if (!found) {
        return target;
    }    
}   };

//test case
let testArr = [];
for (let n = 1; n <= 100; n++) {
    if (n !== 55) {
        testArr[testArr.length] = n;
    }
}

console.log(findMissingNumber(testArr)); 


// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"


let capitalizeFirstLetter = (sentence) => {
    let result = "";
    for (let i = 0; i < sentence.length; i++) {
        if (i === 0 || sentence[i - 1] === ' ') {
            result += sentence[i].toUpperCase();
        } else {
            result += sentence[i];
        }
    }
    return result;
}

console.log(capitalizeFirstLetter("hello world from javascript"));




// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

let areAnagrams = (str1, str2) => {
    if (str1.length !== str2.length) {
        return false;
    }
    let charCount = {};
    for (let i = 0; i < str1.length; i++) {
        charCount[str1[i]] = (charCount[str1[i]] || 0) + 1;
        charCount[str2[i]] = (charCount[str2[i]] || 0) - 1;
    }
    for (let key in charCount) {
        if (charCount[key] !== 0) {
            return false;
        }
    }
    return true;
}

console.log(areAnagrams("listen", "silent")); // true
console.log(areAnagrams("hello", "world")); // false



// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]



let chunkArray = (arr, size) => {
    let result = [];
    for (let i = 0; i < arr.length; i += size) {

        let chunk = [];
        for (let j = i; j < i + size && j < arr.length; j++) {
            chunk[chunk.length] = arr[j];
        }

        result[result.length] = chunk;

    }
    return result;
}

console.log(chunkArray([1, 2, 3, 4, 5, 6, 7], 3));


// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]


let findPairWithSum = (arr, target) => {
    for (let i = 0; i < arr.length; i++) {

        for (let j = i + 1; j < arr.length; j++) {

            if (arr[i] + arr[j] === target) {
                return [arr[i], arr[j]];
            }

        }
    }
    return null;
}

console.log(findPairWithSum([10, 5, 2, 7, 8, 3], 10)); 




// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]




let rotateArrayLeft = (arr, n) => {
    let length = arr.length;
    n = n % length;
    let rotatedArr = [];
    for (let i = 0; i < length; i++) {
        rotatedArr[i] = arr[(i + n) % length];
    }
    return rotatedArr;
}       




// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]



let findIntersection = (arr1, arr2) => {
    let intersection = [];
    for (let i = 0; i < arr1.length; i++) {
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                intersection[intersection.length] = arr1[i];
                break;
            }
        }
    }
    return intersection;
}

console.log(findIntersection([1, 2, 3, 4], [3, 4, 5, 6]));  




// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }




    let countCharacterFrequency = (str) => {
        let frequencyMap = {};
        for (let i = 0; i < str.length; i++) {
            let char = str[i];
            frequencyMap[char] = (frequencyMap[char] || 0) + 1;
        }
        return frequencyMap;
    }

    console.log(countCharacterFrequency("hello")); 


// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]




let flattenArray = (arr) => {
    let flatArr = [];
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            let nestedFlat = flattenArray(arr[i]);
            for (let j = 0; j < nestedFlat.length; j++) {
                flatArr[flatArr.length] = nestedFlat[j];
            }
        } else {
            flatArr[flatArr.length] = arr[i];
        }
    }
    return flatArr;
}

console.log(flattenArray([1, [2, 3], [4, [5, 6]]]));    




// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"



let findLongestWord = (sentence) => {
    let words = sentence.split(' ');
    let longestWord = "";
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longestWord.length) {
            longestWord = words[i];
        }
    }
    return longestWord;
}

console.log(findLongestWord("The quick brown fox jumped over the lazy dog"));   


// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'



let findMostFrequentElement = (arr) => {
    let frequencyMap = {};
    let maxCount = 0;
    let mostFrequentElement = null;

    for (let i = 0; i < arr.length; i++) {
        let element = arr[i];
        frequencyMap[element] = (frequencyMap[element] || 0) + 1;

        if (frequencyMap[element] > maxCount) {
            maxCount = frequencyMap[element];
            mostFrequentElement = element;
        }
    }

    return mostFrequentElement;
}

console.log(findMostFrequentElement([1, 2, 3, 2, 2, 4, 5, 2])); // Output: 2
console.log(findMostFrequentElement(['a', 'b', 'c', 'a', 'b', 'a'])); // Output: 'a'    



// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)


let sortByAge = (arr) => {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - 1 - i; j++) {
            if (arr[j].age > arr[j + 1].age) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}

console.log(sortByAge([{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]));   





// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)



let firstNonRepeatingCharacter = (str) => {
    let charCount = {};
    for (let i = 0; i < str.length; i++) {
        let char = str[i];
        charCount[char] = (charCount[char] || 0) + 1;
    }
    for (let i = 0; i < str.length; i++) {
        if (charCount[str[i]] === 1) {
            return str[i];
        }
    }
    return null;
}

console.log(firstNonRepeatingCharacter("swiss"));
console.log(firstNonRepeatingCharacter("aabbcc")); 



// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5] 

let symmetricDifference = (arr1, arr2) => {
    let result = []; 
    let exists = false;
    for (let i = 0; i < arr1.length; i++) {
        exists = false;
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                exists = true;
                break;
            }
        }
        if (!exists) {
            result[result.length] = arr1[i];
        }
    }
    for (let i = 0; i < arr2.length; i++) {
        exists = false;
        for (let j = 0; j < arr1.length; j++) {
            if (arr2[i] === arr1[j]) {
                exists = true;
                break;
            }
        }
        if (!exists) {
            result[result.length] = arr2[i];
        }
    }
    return result;
}       