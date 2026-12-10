export function capitalise(str) {
  return str.length <= 0 ? str : str.charAt(0).toUpperCase() + str.slice(1);
}

export function reverseString(str) {
  const arr = str.split("");
  const reversed = arr.reverse();
  return reversed.join("");
}

export const calculator = {
  add: (a, b) => {
    return a + b;
  },
  subtract: (a, b) => {
    return a - b;
  },
  multiply: (a, b) => {
    return a * b;
  },
  divide: (a, b) => {
    if (b === 0) {
      return Infinity;
    }
    return a / b;
  },
};

// analyseArray and helpers
export function analyseArray(array) {
  const average = averageArray(array);
  const min = minArray(array);
  const max = maxArray(array);
  const length = array.length;
  return { average, min, max, length };
}

function averageArray(array) {
  if (array.length <= 0) return 0;
  return array.reduce((a, b) => a + b) / array.length;
}

function minArray(array) {
  if (array.length <= 0) return 0;
  let min = array[0];
  for (let i = 0; i < array.length; i++) {
    if (array[i] < min) {
      min = array[i];
    }
  }
  return min;
}

function maxArray(array) {
  if (array.length <= 0) return 0;
  let max = array[0];
  for (let i = 0; i < array.length; i++) {
    if (array[i] > max) {
      max = array[i];
    }
  }
  return max;
}

/** caesarCipher and helpers **/
// converts a string to an array of each character's ascii value
function stringToNum(str) {
  const numArr = [];
  for (let i = 0; i < str.length; i++) {
    let num = str.charCodeAt(i);
    numArr.push(num);
  }
  return numArr;
}

// wraps a character back around the alphabet when character goes past z
function wrapAround(charNum, key) {
  // works on the assumption that a : 0, ... z : 25
  return (charNum + key) % 26;
}

// meat and bones; shifts each character by given key
function shiftNumArr(numArr, key) {
  const shiftedArr = [];
  for (let i = 0; i < numArr.length; i++) {
    let c = numArr[i];

    if (65 <= c && c <= 90) {
      c = shiftChar(c, 65, key);
    }

    if (97 <= c && c <= 122) {
      c = shiftChar(c, 97, key);
    }

    shiftedArr.push(c);
  }
  return shiftedArr;
}

// determines whether to wrap around or shift a character by a key
function shiftChar(char, factor, key) {
  // normalises an ascii value to be between 0 and 25
  let c = char - factor;
  if (c + key > 25) {
    c = wrapAround(c, key);
  } else {
    c = c + key;
  }
  // converts c back to a valid alphabetical ascii value
  c = c + factor;
  return c;
}

// converts an array of ascii values to characters
function numToString(numArr) {
  let charArr = [];
  for (let i = 0; i < numArr.length; i++) {
    const c = String.fromCharCode(numArr[i]);
    charArr.push(c);
  }
  return charArr;
}

export function caesarCipher(str, key) {
  const numArr = stringToNum(str);
  const shifted = shiftNumArr(numArr, key);
  const shiftedCharArr = numToString(shifted);
  return shiftedCharArr.join("");
}
