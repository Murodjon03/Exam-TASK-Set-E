let numbers = [10, 20, 30, 40, 50];

// Task 1: Reverse a string
function reverseString() {
  const val = document.getElementById("reverseInput").value;
  document.getElementById("reverseResult").innerText = val.split("").reverse().join("");
}

// Task 2: Extract 3rd and 4th characters
function extractChars() {
  const val = document.getElementById("extractInput").value;
  document.getElementById("extractResult").innerText = val.slice(2, 4);
}

// Task 3: Find longest word
function findLongestWord() {
  const val = document.getElementById("longestInput").value;
  const words = val.split(" ");
  let longest = "";
  words.forEach(w => { if (w.length > longest.length) longest = w; });
  document.getElementById("longestResult").innerText = longest;
}

// Task 4: Convert to lowercase
function toLower() {
  const val = document.getElementById("lowerInput").value;
  document.getElementById("lowerResult").innerText = val.toLowerCase();
}

// Task 5: Convert to uppercase
function toUpper() {
  const val = document.getElementById("upperInput").value;
  document.getElementById("upperResult").innerText = val.toUpperCase();
}

// Task 6: Count words + special symbols
function countWordsSymbols() {
  const val = document.getElementById("countInput").value;
  const wordCount = val.trim().split(/\s+/).length;
  const symbolCount = val.replace(/[a-zA-Z0-9\s]/g, "").length;
  document.getElementById("countResult").innerText =
    `Words: ${wordCount}, Special Symbols: ${symbolCount}`;
}

// Task 7: Create array of numbers
function createArray() {
  numbers = [10, 20, 30, 40, 50];
  document.getElementById("arrayResult").innerText = numbers.join(", ");
}

// Task 8: Display third element
function showThird() {
  document.getElementById("thirdResult").innerText =
    numbers.length >= 3 ? numbers[2] : "Array too short!";
}

// Task 9: Find last element (popup)
function showLast() {
  if (numbers.length > 0) {
    alert("Last element: " + numbers[numbers.length - 1]);
  } else {
    alert("Array is empty!");
  }
}

// Task 10: Find 10th character (popup)
function showTenth() {
  const str = prompt("Enter a string:");
  if (str && str.length >= 10) {
    alert("10th character: " + str[9]);
  } else {
    alert("String too short!");
  }
}

// Task 11: Double elements with map()
function doubleArray() {
  const doubled = numbers.map(n => n * 2);
  document.getElementById("mapResult").innerText = doubled.join(", ");
}

// Task 12: Splice delete elements
function spliceDelete() {
  let arr = [1, 2, 3, 4, 5, 6];
  arr.splice(2, 2); // delete 3rd and 4th
  document.getElementById("spliceResult").innerText = arr.join(", ");
}

// Task 13: Arithmetic operations
function calculate() {
  const a = parseFloat(document.getElementById("num1").value);
  const b = parseFloat(document.getElementById("num2").value);
  const op = document.getElementById("operation").value;
  let result;
  switch (op) {
    case "add": result = a + b; break;
    case "sub": result = a - b; break;
    case "mul": result = a * b; break;
    case "div": result = b !== 0 ? a / b : "Cannot divide by zero"; break;
  }
  document.getElementById("calcResult").innerText = result;
}

// Task 14: Add two numbers
function addNumbers() {
  const a = parseFloat(document.getElementById("add1").value);
  const b = parseFloat(document.getElementById("add2").value);
  document.getElementById("addResult").innerText = a + b;
}

// Task 15: Multiply two numbers
function multiplyNumbers() {
  const a = parseFloat(document.getElementById("mul1").value);
  const b = parseFloat(document.getElementById("mul2").value);
  document.getElementById("mulResult").innerText = a * b;
}

// Task 16: Divide two numbers
function divideNumbers() {
  const a = parseFloat(document.getElementById("div1").value);
  const b = parseFloat(document.getElementById("div2").value);
  document.getElementById("divResult").innerText =
    b !== 0 ? a / b : "Cannot divide by zero";
}

// Task 17: Check even/odd
function checkEvenOdd() {
  const num = parseInt(document.getElementById("evenInput").value);
  document.getElementById("evenResult").innerText =
    num % 2 === 0 ? "Even" : "Odd";
}

// Task 18: Display form data
function displayFormData() {
  const form = document.getElementById("formData");
  let result = "";
  for (let el of form.elements) {
    if (el.name && el.value) {
      result += `${el.name}: ${el.value} | `;
    }
  }
  document.getElementById("formResult").innerText = result;
}

// Task 19: Count filled fields
function countFields() {
  const form = document.getElementById("formData");
  let count = 0;
  for (let el of form.elements) {
    if (el.name && el.value.trim() !== "") count++;
  }
  document.getElementById("fieldCount").innerText = `Filled fields: ${count}`;
}

// Task 20: Create person object
function createPerson() {
  const person = { name: "Ali", age: 25, gender: "Male" };
  document.getElementById("personResult").innerText =
    `Name: ${person.name}, Age: ${person.age}, Gender: ${person.gender}`;
}
