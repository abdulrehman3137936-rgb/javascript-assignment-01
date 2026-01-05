                         // Question 1: Variable Declarations and Initialization
var productName = "Laptop";
var price = 999.99;
var inStock = true;
console.log(productName, price, inStock);

                            // Question 2: Mathematical Operations
console.log(27 % 4);    
console.log(12 ** 2);  
var a = 8; a++;        
console.log(a);
var b = 15; b -= 2; 
console.log(b);




                        // Question 3: String Concatenation and Case Conversion
var firstName = "alex";
var lastName = "SMITH";

var fullName = firstName + " " + lastName;
var properCaseName = fullName.charAt(0).toUpperCase()
 + fullName.slice(1).toLowerCase();

var nameLength = fullName.length;

console.log(properCaseName);
console.log(nameLength);

                        // Question 4: if-else Conditional Logic

var temperature = 25;

if (temperature > 30) {
    console.log("Hot day");
} else if (temperature >= 20 && temperature <= 30) {
    console.log("Pleasant day");
} else {
    console.log("Cold day");

}


                          // Question 5: Comparison Operators
var check1 = (15 === "15");
var check2 = (20 > 15 && 20 < 25);
var check3 = (10 != 10 || 5 > 3);

console.log(check1);
console.log(check2);
console.log(check3);

                        // Question 6: Array Manipulation - Basics

var colors = ["red", "green", "blue"];

colors.push("yellow");         
colors.shift();               
colors.splice(1, 0, "purple"); 

console.log(colors);
console.log(colors.length);

                      // Question 7: Array Manipulation - splice()

var fruits = ["apple", "banana", "cherry", "date", "elderberry"];

fruits.splice(2, 1);

fruits.splice(2, 1, "dragonfruit");

var middleElements = fruits.splice(0, 3);

console.log(middleElements);
console.log(fruits);

                       // Question 8: for Loop - Number Sequence

var sum = 0;

for (var i = 1; i <= 10; i++) {
    if (i === 5) {
        continue; 
    }
    if (i === 8) {
        break; 
    }
    console.log(i);
    sum += i;
}

console.log("Sum:", sum);

                        // Question 9: Nested for Loop - Pattern

for (var i = 1; i <= 5; i++) {
    let pattern = "";
    for (var j = 1; j <= i; j++) {
        pattern += "*";
    }
    console.log(pattern);
}

                     // Question 10: String Methods - Search and Extract

var text = "The quick brown fox jumps over the lazy dog";

var position = text.indexOf("fox");

var extracted = text.slice(10, 19);

var containsDog = text.includes("dog");

var charAt10 = text.charAt(10);

console.log(position);
console.log(extracted);
console.log(containsDog);
console.log(charAt10);

                              // Question 11: String Replacement

var sentence = "I love JavaScript and JavaScript is awesome";

var firstReplace = sentence.replace("JavaScript", "coding");

var replaceAll = sentence.replaceAll("JavaScript", "JS");

var finalSentence = sentence.replace("awesome", "AWESOME");

console.log(firstReplace);
console.log(replaceAll);
console.log(finalSentence);
                             
                          //Question 12: Number Rounding and Formatting

var num = 123.456789;

var roundTwo = num.toFixed(2); 
console.log("2 Decimal Places:", roundTwo); 

var nearestInt = Math.round(num);
console.log("Nearest Integer:", nearestInt); 

var floorVal = Math.floor(num);
console.log("Floor Value:", floorVal); 

var ceilVal = Math.ceil(num);
console.log("Ceiling Value:", ceilVal); 

var fourDecimal = num.toFixed(4);
console.log("Exactly 4 Decimals:", fourDecimal);

                              // Question 13: Random Number Generation


var randomInt100 = Math.floor(Math.random() * 100) + 1;
console.log("Random Integer (1-100):", randomInt100);

var randomDec = Math.random().toFixed(3);
console.log("Random Decimal (3 places):", randomDec);

var randomRange = Math.floor(Math.random() * (75 - 50 + 1)) + 50;
console.log("Random Number (50-75):", randomRange);

                               //Question 14: Type Conversion


var str1 = "123";
var num1 = Number(str1);
console.log(num1);

var str2 = "45.67";
var num2 = parseFloat(str2);
console.log(num2); 


var num3 = 789;
var str3 = num3.toString();
console.log(str3);


var strBool = "true";
var myBool = (strBool === "true"); 
console.log(typeof myBool);

                            //Question 15: Date and Time Operations

var now = new Date();

var year = now.getFullYear();
var month = now.getMonth(); 
var day = now.getDate();
console.log("Year:", year, "Month:", month, "Day:", day);

var hours = now.getHours();
console.log("Hours (24-hour format):", hours);

var formattedDate = year + "-" + (month + 1) + "-" + day;
console.log("Formatted Date:", formattedDate);

var specificDate = new Date(2024, 11, 25);
console.log("Specific Date:", specificDate.toDateString());
                           
                            // Question 16: Function - Basic Calculator

function calculate(num1, num2, operator) {
    var result;

    if (operator === "+") {
        result = num1 + num2;
    } 
    else if (operator === "-") {
        result = num1 - num2;
    } 
    else if (operator === "*") {
        result = num1 * num2;
    } 
    else if (operator === "/") {
       
        if (num2 === 0) {
            return "Error: Division by zero";
        }
        result = num1 / num2;
    } 
    else {
        return "Invalid Operator";
    }

    return result;
}

console.log(calculate(10, 5, "+"));
console.log(calculate(10, 0, "/"));  
console.log(calculate(4, 3, "*"));  

                                    // Question 17: Function - Local vs Global Variables

var globalCounter = 0;

function incrementCounter() {
   
    var globalCounter = 0; 
    
    globalCounter++;
    
   
    window.globalCounter++;

    console.log("Local Counter value: " + globalCounter);
}

incrementCounter();
incrementCounter();

console.log("Final Global Counter value: " + globalCounter);                               
                            
                                // Question 18: switch Statement - Day of Week

function getDayName(dayNumber) {
    let day;

    switch (dayNumber) {
        case 0:
            day = "Sunday";
            break;
        case 1:
            day = "Monday";
            break;
        case 2:
            day = "Tuesday";
            break;
        case 3:
            day = "Wednesday";
            break;
        case 4:
            day = "Thursday";
            break;
        case 5:
            day = "Friday";
            break;
        case 6:
            day = "Saturday";
            break;
        default:
            day = "Invalid number! Please enter a number between 0 and 6.";
    }

    return day;
}

console.log(getDayName(0)); 
console.log(getDayName(3)); 
console.log(getDayName(7));                            
 
                                // Question 19: while Loop - Countdown

console.log(" Countdown Start ");
var count = 10;

while (count >= 1) {
    console.log(count);
    count--; 
}
console.log("Blast off!");

console.log(" Factorial Calculation ");
var num = 5;
var factorial = 1;
var i = num;

while (i > 0) {
    factorial *= i;
    i--;
}

console.log("Factorial of 5 is: " + factorial);

                                //Question 20: do...while Loop - User Input Simulation

var enteredPassword = "";
var attempts = 0;

do {
    enteredPassword = prompt("Enter Password:");
    attempts = attempts + 1; 

    if (enteredPassword === "secret123") {
        alert("Success!");
        break; 
    }

} while (attempts < 5);

if (enteredPassword !== "secret123") {
    alert("Attempts Finished!");
// }                            

                                //   Question 21: Array Methods with for Loop

var numbers = [12, 45, 78, 23, 56, 89, 34];

var max = numbers[0];
for (var i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
    }
}
console.log("Maximum Value: " + max);

var sum = 0;
for (var i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
}
var average = sum / numbers.length;
console.log("Average: " + average);

var greaterThan50 = [];
for (var i = 0; i < numbers.length; i++) {
    if (numbers[i] > 50) {
        greaterThan50.push(numbers[i]);
    }
}
console.log("Numbers > 50: " + greaterThan50);

var reversedArray = [];
for (var i = numbers.length - 1; i >= 0; i--) {
    reversedArray.push(numbers[i]);
}
console.log("Reversed Array: " + reversedArray);  
}      

                                // Question 22: Event Handling Simulation

function handleClick() {
    
    var userField = document.getElementById("username");
    var name = userField.value;

    if (name === "") {
        alert("Please enter a name!");
    } else {
        
        document.getElementById("greeting").innerText = "Welcome, " + name + "!";
        
       
        userField.value = "";
    }    

                                    //   Question 23: Form Validation Function

function validateForm(email, password) {
    
    if (email.indexOf("@") !== -1 && password.length >= 8) {
        console.log("Validation Successful!");
        return true;
    }
    else {
        if (email.indexOf("@") === -1) {
            console.log("Error: Invalid Email (Must contain '@')");
        }
        if (password.length < 8) {
            console.log("Error: Password is too short (Minimum 8 characters)");
        }
        return false;
    }
}

// --- Test Cases ---
console.log("Test 1: " + validateForm("test@gmail.com", "pass12345")); 
console.log("Test 2: " + validateForm("testgmail.com", "pass12345"));  
console.log("Test 3: " + validateForm("test@gmail.com", "123"));      

                                // Question 24: Temperature Converter


function convertTemperature(temp, unit) {
    var result;

    if (unit === "C") {
        result = (temp * 9 / 5) + 32;
        return result.toFixed(1) + "°F";
    } 
    else if (unit === "F") {
        result = (temp - 32) * 5 / 9;
        return result.toFixed(1) + "°C";
    } 
    else {
        return "Invalid Unit! Use 'C' or 'F'.";
    }
}

// --- Test Cases ---
console.log(convertTemperature(37, "C")); 
console.log(convertTemperature(100, "F")); 

                                //  Question 25: Shopping Cart Array Operations

var cart = []; 

function addItem(name, price) {
    var item = { name: name, price: price };
    cart.push(item);
}
function removeItem(name) {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart.splice(i, 1);
            break;
        }
    }
}

function calculateTotal() {
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        total = total + cart[i].price;
    }
    return total;
}
function applyDiscount(percent) {
    var total = calculateTotal();
    return total - (total * percent / 100);
}
function listItems() {
    var names = [];
    for (var i = 0; i < cart.length; i++) {
        names.push(cart[i].name);
    }
    return names;
}

addItem("Mobile", 15000);
addItem("Watch", 3000);
addItem("Bag", 2000);

console.log("Cart me ye items hain: " + listItems()); 
console.log("Total Bill: " + calculateTotal()); 
console.log("10% Discount ke baad: " + applyDiscount(10)); 

removeItem("Watch");
console.log("Hataane ke baad items: " + listItems());
console.log("Naya Total: " + calculateTotal());
}

                                