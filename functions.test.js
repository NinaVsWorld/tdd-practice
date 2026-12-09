import { capitalise } from "./functions.js";

test('capitalises the first letter of a string', () => {
    expect(capitalise('alfie')).toBe('Alfie');
    expect(capitalise('')).toBe('');
    expect(capitalise('Nina')).toBe('Nina');
})