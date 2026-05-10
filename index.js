// Task 1: Initialize the Array
// 1. Create an array with a size of seven
let greetingArray = Array(7);

// 2. Fill all slots with the string "Hello" using .fill
greetingArray.fill("Hello");

// 3. Log your array and confirm it has seven elements
console.log("Task 1 - Full Array:", greetingArray);


// Task 2: Update the Array
// 1. Fill only part of the array with a different string (e.g., "Goodbye")
// Changing indices 0 - 3 to "Goodbye"
greetingArray.fill("Goodbye", 0, 3);

// 2. Log your new changes
console.log("Task 2 - Partial Update:", greetingArray);


// Task 3: Populate the Array with a for loop
// 1. Create a new array with a size of five
let numericArray = Array(5);

// 2. Using a for loop, assign each slot a numeric value
for (let i = 0; i < numericArray.length; i++) {
    numericArray[i] = i * 10;
}

// 3. Log results to confirm values: 0, 10, 20, 30, 40
console.log("Task 3 - For Loop Array:", numericArray);