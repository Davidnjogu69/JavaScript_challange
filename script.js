/**
 * Performs basic arithmetic operations.
 * @param {number} num1 - The first operand.
 * @param {number} num2 - The second operand.
 * @param {string} operator - The operation symbol (+, -, *, /).
 */
function calculate(num1, num2, operator) {
    let result;

    // 1. Check for valid number inputs
    if (typeof num1 !== 'number' || typeof num2 !== 'number') {
        return "Error: Please provide valid numbers.";
    }

    // 2. Use switch to determine the operation
    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            // 3. Conditional to handle division by zero
            if (num2 === 0) {
                return "Error: Cannot divide by zero.";
            }
            result = num1 / num2;
            break;
        default:
            return `Error: '${operator}' is not a valid operator.`;
    }

    // 4. Proper formatting of the output
    return `Result: ${num1} ${operator} ${num2} = ${result.toLocaleString()}`;
}

// --- Test Cases ---
console.log(calculate(10, 5, '+'));  // Addition
console.log(calculate(20, 4, '/'));  // Division
console.log(calculate(5, 0, '/'));   // Error handling: Divide by zero
console.log(calculate(10, 5, '%'));  // Error handling: Invalid operator