// Problem 1 - Reverse A String
function reverseString(str) {
  var reversed = "";

  for (var i = 0; i < str.length; i++) {
    reversed = str[i] + reversed;
  }

  return reversed;
}

//Problem 2 -Count Vowels in a string
function countVowels(str) {
  var count = 0;

  for (var i = 0; i < str.length; i++) {
    if (str[i] === "a" || str[i] === "e" || str[i] === "i" || str[i] === "o" || str[i] === "u") {
      count++;
    }
  }

  return count;
}

// Problem 3 -Check for Palindrome
function palindrome(str) {
  var reversed = "";

  for (var i = 0; i < str.length; i++) {
    reversed = str[i] + reversed;
  }

  if (str === reversed) {
    return true;
  } else {
    return false;
  }
}

// Problem 4 - Find the Maximum Number
function maxNumber(arr) {
  var max = arr[0];

  for (var i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}

// Problem 5 - remove duplicates
function removeDuplicates(arr) {
  var result = [];

  for (var i = 0; i < arr.length; i++) {
    var exists = false;

    for (var j = 0; j < result.length; j++) {
      if (arr[i] === result[j]) {
        exists = true;
        break;
      }
    }

    if (exists === false) {
      result.push(arr[i]);
    }
  }

  return result;
}

// Problem 6 - sum of array
function sum(arr) {
  var sum = 0;

  for (var i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }

  return sum;
}

// Prolem 7 - find ever numbers
function findEvenNumbers(arr) {
  var evenNumbers = [];

  for (var i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evenNumbers.push(arr[i]);
    }
  }

  return evenNumbers;
}

// Problem 8 - capitalize first letter
function capitalizeWords(str) {
  var words = str.split(" ");
  var result = "";

  for (var i = 0; i < words.length; i++) {
    var word = words[i];
    var capitalWord = word[0].toUpperCase() + word.slice(1);
    result = result + capitalWord + " ";
  }

  return result.trim();
}

// Problem 9 - Factorial of number
function factorial(num) {
  var result = 1;

  for (let i = 1; i <= num; i++) {
    result = result * i;
  }

  return result;
}

// Problem 10 - Ping Pong challenge
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}
