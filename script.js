let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetDisplay = false;

const mainDisplay = document.getElementById('main-display');
const historyDisplay = document.getElementById('history-display');

function updateDisplay() {
mainDisplay.innerText = currentInput === '0' && !currentInput.includes('.') ? '0' : currentInput;
mainDisplay.style.opacity = '0.7';
setTimeout(() => {
mainDisplay.style.opacity = '1';
}, 50);
}

function appendNumber(num) {
if (currentInput === '0' || shouldResetDisplay) {
currentInput = num;
shouldResetDisplay = false;
} else {
if (currentInput.length < 12) {
currentInput += num;
}
}
updateDisplay();
}

function appendDecimal() {
if (shouldResetDisplay) {
currentInput = '0.';
shouldResetDisplay = false;
} else if (!currentInput.includes('.')) {
currentInput += '.';
}
updateDisplay();
}

function clearDisplay() {
currentInput = '0';
previousInput = '';
operator = null;
historyDisplay.innerText = '';
updateDisplay();
}

function toggleSign() {
if (currentInput !== '0') {
currentInput = (parseFloat(currentInput) * -1).toString();
updateDisplay();
}
}

function percentage() {
currentInput = (parseFloat(currentInput) / 100).toString();
updateDisplay();
}

function setOperator(op) {
if (operator !== null && !shouldResetDisplay) {
calculate();
}
previousInput = currentInput;
operator = op;
shouldResetDisplay = true;
const opSymbol = op === '*' ? '×' : op === '/' ? '÷' : op;
historyDisplay.innerText = `${previousInput} ${opSymbol}`;
}

function calculate() {
if (operator === null || shouldResetDisplay) return;
let result;
const prev = parseFloat(previousInput);
const current = parseFloat(currentInput);
switch (operator) {
case '+': result = prev + current; break;
case '-': result = prev - current; break;
case '*': result = prev * current; break;
case '/':
result = current === 0 ? 'Error' : prev / current;
break;
default: return;
}
const opSymbol = operator === '*' ? '×' : operator === '/' ? '÷' : operator;
historyDisplay.innerText = `${previousInput} ${opSymbol} ${currentInput} =`;
if (typeof result === 'number') {
currentInput = result.toString().length > 12 ? result.toPrecision(8).toString() : result.toString();
} else {
currentInput = result;
}
operator = null;
shouldResetDisplay = true;
updateDisplay();
}

window.addEventListener('keydown', (e) => {
if (e.key >= 0 && e.key <= 9) appendNumber(e.key);
if (e.key === '.') appendDecimal();
if (e.key === '=' || e.key === 'Enter') calculate();
if (e.key === 'Backspace') {
currentInput = currentInput.slice(0, -1);
if (currentInput === '' || currentInput === '-') currentInput = '0';
updateDisplay();
}
if (e.key === 'Escape') clearDisplay();
if (['+', '-', '*', '/'].includes(e.key)) setOperator(e.key);
});