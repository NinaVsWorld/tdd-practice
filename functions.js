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
