test('capitalises the first letter of a string', () => {
    expect(capitalise('alfie')).toBe('Alfie');
    expect(capitalise('Nina')).toBe('Nina');
    expect(capitalise('JUDY')).toBe('Judy');
})