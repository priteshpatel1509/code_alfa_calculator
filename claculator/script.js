const outputDisplay = document.getElementById('output');
const historyDisplay = document.getElementById('history');
let currentInput = '';
let trackingExpression = '';

function appendValue(value) {
    if (outputDisplay.textContent === '0' && !isNaN(value)) {
        currentInput = '';
    }
    currentInput += value;
    outputDisplay.textContent = currentInput;
}

function clearScreen() {
    currentInput = '';
    trackingExpression = '';
    outputDisplay.textContent = '0';
    historyDisplay.textContent = '';
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    outputDisplay.textContent = currentInput || '0';
}

function calculateResult() {
    try {
        if (!currentInput) return;
        historyDisplay.textContent = currentInput;
        // Evaluate the sanitized math string cleanly
        let result = eval(currentInput.replace(/&times;/g, '*').replace(/&divide;/g, '/'));
        
        // Handle decimals safely
        if (result % 1 !== 0) {
            result = parseFloat(result.toFixed(6));
        }
        
        currentInput = result.toString();
        outputDisplay.textContent = currentInput;
    } catch (error) {
        outputDisplay.textContent = 'Error';
        currentInput = '';
    }
}

// Keyboard Support Hook (Bonus Feature)
document.addEventListener('keydown', (e) => {
    if (!isNaN(e.key) || ['+', '-', '*', '/', '.', '%'].includes(e.key)) appendValue(e.key);
    if (e.key === 'Enter' || e.key === '=') calculateResult();
    if (e.key === 'Backspace') deleteLast();
    if (e.key === 'Escape') clearScreen();
});