// Import the credit card function for testing
const obscureCreditCard = require('./creditCard');
// Positive tests: check valid credit card lengths and characters
test('Obscures a valid 12-character credit card', () => {
    expect(obscureCreditCard("123456789012"))
        .toBe("********9012");
});
test('Obscures a valid 14-character credit card', () => {
    expect(obscureCreditCard("12345678901234"))
        .toBe("**********1234");
});

test('Obscures a valid 16-character credit card', () => {
    expect(obscureCreditCard("1234567890123456"))
        .toBe("************3456");
});

test('Accepts non-numeric characters', () => {
    expect(obscureCreditCard("abcdefghijkl"))
        .toBe("********ijkl");
        
});

// Negative tests: check invalid credit card lengths
test('Rejects a credit card shorter than 12 characters', () => {
    expect(obscureCreditCard("12345678901"))
        .toBe("Invalid Credit Card");
});

test('Rejects a credit card longer than 16 characters', () => {
    expect(obscureCreditCard("12345678901234567"))
        .toBe("Invalid Credit Card");
});

test('Rejects an empty string', () => {
    expect(obscureCreditCard(""))
        .toBe("Invalid Credit Card");
});