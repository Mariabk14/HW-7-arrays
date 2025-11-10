const numbers = [1, 2, 3]
numbers[1] = 10
console.log(numbers)
    
// 2
const words = ["Hello", "Bye", "Thanks"]
words.push("Please")
console.log(words)

// 3
let nums = [1, 4, 8, 9];
let sum = 0;

for (let i = 0; i < nums.length; i+= 1) {
  sum += nums[i];
}
console.log("Sum:", sum); 

// 4
let arr = [3, 5, 98, 6, 37];

for (let m = 0; m < arr.length; m += 1) {
  console.log(arr[m]);
}

// 5
let speechs = ["Sun", "Water", "Programming", "Tree", "Elephant"];

for (let l = 0; l < speechs.length; l += 1) {
  if (speechs[l].length > 5) {
    console.log(speechs[l]);
  }
}

// 6


// 7
let evenNumbers = [11, 22, 33, 44, 55, 66, 77, 88, 99, 100];

for (let k = 0; k < evenNumbers.length; k += 1) {
  if (evenNumbers[k] % 2 === 0) {
    console.log(evenNumbers[k]);
  }
}
