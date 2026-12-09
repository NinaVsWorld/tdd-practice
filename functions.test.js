import { capitalise, reverseString, calculator } from "./functions.js";

test("capitalises the first letter of a string", () => {
  expect(capitalise("alfie")).toBe("Alfie");
  expect(capitalise("")).toBe("");
  expect(capitalise("Nina")).toBe("Nina");
});

test("reverses a string", () => {
  expect(reverseString("hello")).toBe("olleh");
  expect(reverseString("Hello!")).toBe("!olleH");
  expect(reverseString("")).toBe("");
});

test("takes a calculator object and returns calculations of basic operations", () => {
  let testCases = [
    {
      input1: 1,
      input2: 2,
      expectedSum: 3,
      expectedDifference: -1,
      expectedProduct: 2,
      expectedQuotient: 0.5,
    },
    {
      input1: 2,
      input2: 5,
      expectedSum: 7,
      expectedDifference: -3,
      expectedProduct: 10,
      expectedQuotient: 0.4,
    },
    {
      input1: 3,
      input2: 3,
      expectedSum: 6,
      expectedDifference: 0,
      expectedProduct: 9,
      expectedQuotient: 1,
    },
    {
      input1: 1,
      input2: 0,
      expectedSum: 1,
      expectedDifference: 1,
      expectedProduct: 0,
      expectedQuotient: Infinity,
    },
    {
      input1: 1,
      input2: 3,
      expectedSum: 4,
      expectedDifference: -2,
      expectedProduct: 3,
      expectedQuotient: 0.33,
    },
  ];
  testCases.forEach((t) => {
    let a = t.input1;
    let b = t.input2;
    expect(calculator.add(a, b)).toEqual(t.expectedSum);
    expect(calculator.subtract(a, b)).toEqual(t.expectedDifference);
    expect(calculator.multiply(a, b)).toEqual(t.expectedProduct);
    expect(calculator.divide(a, b)).toBeCloseTo(t.expectedQuotient);
  });
});

test("takes a string and shifts each character by a shift factor", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
  expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
