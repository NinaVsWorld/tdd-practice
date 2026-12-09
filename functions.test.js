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

test('takes an array of numbers and returns obj with avg, min, max, length', () => {
    let testCases = [
        {
            array: [1,8,3,4,2,6],
            expectedAvg: 4,
            expectedMin: 1,
            expectedMax: 8,
            expectedLength: 6
        }, 
        {
            array: [0,0,0],
            expectedAvg: 0,
            expectedMin: 0,
            expectedMax: 0,
            expectedLength: 3
        },
        {
            array: [1,3,5,7],
            expectedAvg: 4,
            expectedMin: 1,
            expectedMax: 7,
            expectedLength: 4
        },
        {
            array: [0,1,0],
            expectedAvg: 0.33,
            expectedMin: 0,
            expectedMax: 1,
            expectedLength: 3
        },
        {
            array: [],
            expectedAvg: 0,
            expectedMin: 0,
            expectedMax: 0,
            expectedLength: 0
        }
    ];
    testCases.forEach(obj => {
        let result = analyseArray(obj.array);
        let avg = obj.expectedAvg;
        let min = obj.expectedMin;
        let max = obj.expectedMax;
        let len = obj.expectedLength;
        expect(result.average).toBeCloseTo(avg);
        expect(result.min).toEquals(min);
        expect(result.max).toEquals(max);
        expect(result.len).toEquals(len);
    });
});