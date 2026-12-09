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
