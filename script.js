let currentInput = "0";
let previousValue = null;
let currentOperator = null;
let shouldResetInput = false;

const displayEl = document.getElementById("display");

function updateDisplay() {
    displayEl.textContent = currentInput;
}

function handleDigit(digit) {
    if (shouldResetInput) {
        currentInput = digit === "." ? "0." : digit;
        shouldResetInput = false;
        updateDisplay();
        return;
    }

    if (digit === "." && currentInput.includes(".")) return;

    if (currentInput === "0" && digit !== ".") {
        currentInput = digit;
    } else {
        currentInput += digit;
    }
    updateDisplay();
}

function calculateBinary(a, b, operator) {
    switch (operator) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            if (b === 0) return Infinity;
            return a / b;
        default:
            return b;
    }
}

function handleOperator(operator) {
    const inputValue = parseFloat(currentInput);

    if (previousValue === null) {
        previousValue = inputValue;
    } else if (!shouldResetInput) {
        previousValue = calculateBinary(previousValue, inputValue, currentOperator);
        currentInput = String(previousValue);
        updateDisplay();
    }

    currentOperator = operator;
    shouldResetInput = true;
}

function handleEquals() {
    if (currentOperator === null || previousValue === null) return;

    const inputValue = parseFloat(currentInput);
    const result = calculateBinary(previousValue, inputValue, currentOperator);

    currentInput = String(result);
    previousValue = null;
    currentOperator = null;
    shouldResetInput = true;
    updateDisplay();
}

function handleClear() {
    currentInput = "0";
    previousValue = null;
    currentOperator = null;
    shouldResetInput = false;
    updateDisplay();
}

function handleBackspace() {
    if (shouldResetInput) {
        currentInput = "0";
        shouldResetInput = false;
        updateDisplay();
        return;
    }

    if (currentInput.length <= 1) {
        currentInput = "0";
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
}

function handleNegate() {
    if (currentInput === "0") return;
    if (currentInput.startsWith("-")) {
        currentInput = currentInput.slice(1);
    } else {
        currentInput = "-" + currentInput;
    }
    updateDisplay();
}

function handleAdvanced(type) {
    const value = parseFloat(currentInput);
    let result = value;

    switch (type) {
        case "sqrt":
            result = value < 0 ? NaN : Math.sqrt(value);
            break;
        case "square":
            result = value * value;
            break;
        case "inverse":
            result = value === 0 ? Infinity : 1 / value;
            break;
        case "percent":
            result = value / 100;
            break;
    }

    currentInput = String(result);
    shouldResetInput = true;
    updateDisplay();
}

document.addEventListener("click", (event) => {
    const target = event.target;
    if (!target.classList.contains("btn")) return;

    const digit = target.getAttribute("data-digit");
    const operator = target.getAttribute("data-operator");
    const advanced = target.getAttribute("data-advanced");
    const action = target.getAttribute("data-action");

    if (digit !== null) {
        handleDigit(digit);
    } else if (operator !== null) {
        handleOperator(operator);
    } else if (advanced !== null) {
        handleAdvanced(advanced);
    } else if (action === "equals") {
        handleEquals();
    } else if (action === "clear") {
        handleClear();
    } else if (action === "backspace") {
        handleBackspace();
    } else if (action === "negate") {
        handleNegate();
    }
});
