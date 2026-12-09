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
