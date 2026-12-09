import { capitalise, reverseString } from "./functions.js";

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

test('takes a calculator object and returns calculations of basic operations', () => {
    let testCases = [
        {
            obj: new Calculator(1, 2),
            expectedSum: 3,
            expectedDifference: -1,
            expectedProduct: 2,
            expectedQuotient: 0.5
        },
        {
            obj: new Calculator(2, 5),
            expectedSum: 7,
            expectedDifference: -3,
            expectedProduct: 10,
            expectedQuotient: 0.4
        },
        {
            obj: new Calculator(3, 3),
            expectedSum: 6,
            expectedDifference: 0,
            expectedProduct: 9,
            expectedQuotient: 1
        },
        {
            obj: new Calculator(1, 0),
            expectedSum: 1,
            expectedDifference: 1,
            expectedProduct: 0,
            expectedQuotient: NaN
        },
        {
            obj: new Calculator(1, 3),
            expectedSum: 4,
            expectedDifference: -2,
            expectedProduct: 3,
            expectedQuotient: 0.3
        }
    ];
    testCases.forEach(t => {
        let calculator = t.obj;
        expect(calculator.add()).toEqual(t.expectedSum);
        expect(calculator.subtract()).toEqual(t.expectedDifference);
        expect(calculator.multiply()).toEqual(t.expectedProduct);
        expect(calculator.divide()).toBeCloseTo(t.expectedQuotient);
    });
});