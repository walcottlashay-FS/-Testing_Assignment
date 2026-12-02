// Obscures a credit card number except for the last four characters
function obscureCreditCard(cardNumber) {
// Check if the credit card length is valid
    if (cardNumber.length < 12 || cardNumber.length > 16) {
        return "Invalid Credit Card";
    }
// Keep the last four characters and mask the remaining characters ***
    const lastFour = cardNumber.slice(-4);
    const hiddenNumbers = "*".repeat(cardNumber.length - 4);

    return hiddenNumbers + lastFour;
}

module.exports = obscureCreditCard;