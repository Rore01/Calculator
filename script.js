const buttons = document.querySelectorAll('.cell');
const inputLine = document.querySelector('.input-line');
const resultLine = document.querySelector('.result-line');

let currentInput = '';
let operator = '';
let firstOperand = '';
let resetNext = false;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (!isNaN(value) || value === '.') {
            handleNumber(value);
        } else if (value === '+' || value === '-' || value === 'x' || value === '÷' || value === '%') {
            handleOperator(value);
        } else if (value === '=') {
            calculate();
        } else if (value === 'AC') {
            clearAll();
        } else if (value === 'Clear') {
            backspace();
        }
    });
});

function handleNumber(num) {
    if (resetNext && !operator) {
        currentInput = num;
        firstOperand = '';
        inputLine.textContent = currentInput;
        resultLine.textContent = '0';
        resetNext = false;
        return;
    }

    currentInput += num;

    if (operator) {
        inputLine.textContent = firstOperand + operator + currentInput;
    } else {
        inputLine.textContent = currentInput;
        resultLine.textContent = '0';
    }
}

function handleOperator(op) {
    if (!currentInput && !firstOperand) return;

    if (!currentInput && firstOperand) {
        operator = op;
        inputLine.textContent = firstOperand + operator;
        return;
    }

    if (firstOperand && currentInput) {
        calculate();
    } else if (currentInput) {
        firstOperand = currentInput;
    }

    operator = op;
    currentInput = '';
    inputLine.textContent = firstOperand + operator;
    resetNext = false;
}

function calculate() {
    if (!firstOperand || !operator || !currentInput) return;

    const a = parseFloat(firstOperand);
    const b = parseFloat(currentInput);
    let result;

    switch (operator) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case 'x': result = a * b; break;
        case '÷': result = b !== 0 ? a / b : 'Error'; break;
        case '%': result = a % b; break;
        default: return;
    }

    if (typeof result === 'number') result = parseFloat(result.toFixed(3));

    resultLine.textContent = result;
    firstOperand = result;
    operator = '';
    currentInput = '';
    resetNext = true;
}

function clearAll() {
    currentInput = '';
    firstOperand = '';
    operator = '';
    inputLine.textContent = '';
    resultLine.textContent = '0';
    resetNext = false;
}

function backspace() {
    if (resetNext) {
        currentInput = '';
        resetNext = false;
        inputLine.textContent = '';
        resultLine.textContent = '0';
        return;
    }

    currentInput = currentInput.slice(0, -1);

    if (operator) {
        inputLine.textContent = firstOperand + operator + currentInput;
    } else {
        inputLine.textContent = currentInput;
        resultLine.textContent = '0';
    }
}
