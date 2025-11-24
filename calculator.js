/**
 * KALKULATOR INTERAKTIF MODERN
 * Demonstrasi Karakteristik JavaScript:
 * 1. Interpreted Language - Tidak perlu kompilasi, langsung dijalankan browser
 * 2. Dynamic Typing - Tipe data variabel ditentukan saat runtime
 * 3. Event-Driven - Merespons event user dan browser
 * 4. Object-Based - Menggunakan objek dan metode
 * 5. Cross-Platform - Berjalan di berbagai browser dan OS
 */

// =============================================
// 1. INTERPRETED LANGUAGE - Langsung dijalankan browser
// =============================================
console.log('=== KALKULATOR INTERAKTIF MODERN ===');
console.log('JavaScript dijalankan secara interpreted oleh browser');

// =============================================
// 2. DYNAMIC TYPING - Tipe data ditentukan runtime
// =============================================
let displayValue = '0'; // Awalnya string
let firstOperand = null; // Bisa null, number, atau string
let operator = null; // Bisa null atau string
let waitingForSecondOperand = false; // Boolean
let memoryValue = 0; // Number
let calculationHistory = []; // Array
let isDarkTheme = true; // Boolean

// Demonstrasi Dynamic Typing
console.log('=== DEMONSTRASI DYNAMIC TYPING ===');
let dynamicVar = 'Hello'; // String
console.log('dynamicVar:', dynamicVar, 'Tipe:', typeof dynamicVar);

dynamicVar = 42; // Sekarang number
console.log('dynamicVar:', dynamicVar, 'Tipe:', typeof dynamicVar);

dynamicVar = true; // Sekarang boolean
console.log('dynamicVar:', dynamicVar, 'Tipe:', typeof dynamicVar);

// =============================================
// 3. EVENT-DRIVEN - Menangani event user
// =============================================

// Fungsi untuk inisialisasi event listeners
function initializeEventListeners() {
    console.log('Menginisialisasi event listeners...');
    
    // Event listeners untuk tombol angka
    const numberButtons = document.querySelectorAll('.number');
    numberButtons.forEach(button => {
        if (button.id !== 'backspace') {
            button.addEventListener('click', handleNumberClick);
        }
    });

    // Event listeners untuk tombol operator
    const operatorButtons = document.querySelectorAll('.operator');
    operatorButtons.forEach(button => {
        if (button.id !== 'equals') {
            button.addEventListener('click', handleOperatorClick);
        }
    });

    // Event listener untuk tombol equals
    document.getElementById('equals').addEventListener('click', handleEqualsClick);

    // Event listeners untuk tombol khusus
    document.getElementById('decimal').addEventListener('click', handleDecimalClick);
    document.getElementById('backspace').addEventListener('click', handleBackspaceClick);
    document.getElementById('clear').addEventListener('click', handleClearClick);
    document.getElementById('clear-entry').addEventListener('click', handleClearEntryClick);

    // Event listeners untuk tombol memori
    document.getElementById('m-plus').addEventListener('click', handleMemoryAdd);
    document.getElementById('m-minus').addEventListener('click', handleMemorySubtract);
    document.getElementById('mr').addEventListener('click', handleMemoryRecall);
    document.getElementById('mc').addEventListener('click', handleMemoryClear);

    // Event listener untuk tombol tema
    document.getElementById('theme-toggle').addEventListener('click', handleThemeToggle);

    // Event listener untuk keyboard (CROSS-PLATFORM)
    document.addEventListener('keydown', handleKeyboardEvent);
}

// =============================================
// 4. OBJECT-BASED - Menggunakan objek dan metode
// =============================================

// Objek untuk operasi kalkulator
const CalculatorOperations = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '×': (a, b) => a * b,
    '÷': (a, b) => {
        if (b === 0) throw new Error('Division by zero');
        return a / b;
    }
};

// Objek untuk konfigurasi tema
const ThemeConfig = {
    dark: {
        '--dark': '#2d2b55',
        '--darker': '#1e1e3f',
        '--display-bg': '#1a1a2e'
    },
    light: {
        '--dark': '#e0e0e0',
        '--darker': '#f5f5f7',
        '--display-bg': '#ffffff'
    }
};

// =============================================
// 5. CROSS-PLATFORM - Berjalan di berbagai browser
// =============================================

// Fungsi universal untuk update CSS variables
function updateCSSVariables(variables) {
    for (const [key, value] of Object.entries(variables)) {
        document.documentElement.style.setProperty(key, value);
    }
}

// Fungsi untuk mendapatkan simbol operator
function getOperatorSymbol(operator) {
    const symbolMap = {
        'add': '+',
        'subtract': '-',
        'multiply': '×',
        'divide': '÷'
    };
    return symbolMap[operator] || operator;
}

// =============================================
// FUNGSI UTAMA KALKULATOR
// =============================================

function updateDisplay() {
    const displayElement = document.getElementById('display');
    displayElement.textContent = displayValue;
    
    // Animasi
    displayElement.classList.add('pulse');
    setTimeout(() => {
        displayElement.classList.remove('pulse');
    }, 300);
    
    updateMemoryIndicator();
}

function updateMemoryIndicator() {
    const memoryIndicator = document.getElementById('memory-indicator');
    if (memoryValue !== 0) {
        memoryIndicator.innerHTML = `<i class="fas fa-save"></i> Nilai Tersimpan: ${memoryValue}`;
    } else {
        memoryIndicator.innerHTML = '';
    }
}

function inputDigit(digit) {
    if (waitingForSecondOperand) {
        displayValue = digit;
        waitingForSecondOperand = false;
    } else {
        displayValue = displayValue === '0' ? digit : displayValue + digit;
    }
}

function inputDecimal() {
    if (waitingForSecondOperand) {
        displayValue = '0.';
        waitingForSecondOperand = false;
        return;
    }
    
    if (!displayValue.includes('.')) {
        displayValue += '.';
    }
}

function backspace() {
    if (displayValue.length > 1) {
        displayValue = displayValue.slice(0, -1);
    } else {
        displayValue = '0';
    }
}

function performCalculation() {
    const inputValue = parseFloat(displayValue);
    
    if (!CalculatorOperations[operator]) {
        return inputValue;
    }
    
    try {
        return CalculatorOperations[operator](firstOperand, inputValue);
    } catch (error) {
        return 'Error';
    }
}

function addToHistory(calculation) {
    calculationHistory.unshift(calculation);
    if (calculationHistory.length > 5) {
        calculationHistory.pop();
    }
    updateHistoryList();
}

function updateHistoryList() {
    const historyList = document.getElementById('history-list');
    historyList.innerHTML = '';
    
    calculationHistory.forEach(item => {
        const [expression, result] = item.split(' = ');
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.innerHTML = `
            <span>${expression}</span>
            <span class="history-result">${result}</span>
        `;
        historyList.appendChild(historyItem);
    });
}

function resetCalculator() {
    displayValue = '0';
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
    document.getElementById('history').textContent = '';
}

function clearEntry() {
    displayValue = '0';
}

// =============================================
// EVENT HANDLERS
// =============================================

function handleNumberClick(event) {
    inputDigit(event.target.textContent);
    updateDisplay();
}

function handleOperatorClick(event) {
    const nextOperator = getOperatorSymbol(event.target.id);
    const inputValue = parseFloat(displayValue);
    
    if (operator && waitingForSecondOperand) {
        operator = nextOperator;
        document.getElementById('history').textContent = `${firstOperand} ${operator}`;
        return;
    }
    
    if (firstOperand === null) {
        firstOperand = inputValue;
    } else if (operator) {
        const result = performCalculation();
        if (result === 'Error') {
            displayValue = 'Error';
            updateDisplay();
            setTimeout(() => {
                resetCalculator();
                updateDisplay();
            }, 1500);
            return;
        }
        displayValue = `${parseFloat(result.toFixed(7))}`;
        firstOperand = parseFloat(displayValue);
    }
    
    waitingForSecondOperand = true;
    operator = nextOperator;
    document.getElementById('history').textContent = `${firstOperand} ${operator}`;
}

function handleEqualsClick() {
    if (operator && !waitingForSecondOperand) {
        const result = performCalculation();
        
        if (result === 'Error') {
            displayValue = 'Error';
            addToHistory(`${firstOperand} ${operator} ${parseFloat(displayValue)} = Error`);
        } else {
            const calculation = `${firstOperand} ${operator} ${parseFloat(displayValue)} = ${result}`;
            addToHistory(calculation);
            displayValue = `${parseFloat(result.toFixed(7))}`;
        }
        
        firstOperand = null;
        operator = null;
        waitingForSecondOperand = false;
        document.getElementById('history').textContent = '';
        updateDisplay();
    }
}

function handleDecimalClick() {
    inputDecimal();
    updateDisplay();
}

function handleBackspaceClick() {
    backspace();
    updateDisplay();
}

function handleClearClick() {
    resetCalculator();
    updateDisplay();
}

function handleClearEntryClick() {
    clearEntry();
    updateDisplay();
}

function handleMemoryAdd() {
    memoryValue += parseFloat(displayValue);
    updateMemoryIndicator();
}

function handleMemorySubtract() {
    memoryValue -= parseFloat(displayValue);
    updateMemoryIndicator();
}

function handleMemoryRecall() {
    displayValue = memoryValue.toString();
    updateDisplay();
}

function handleMemoryClear() {
    memoryValue = 0;
    updateMemoryIndicator();
}

function handleThemeToggle() {
    isDarkTheme = !isDarkTheme;
    const icon = document.querySelector('#theme-toggle i');
    
    if (isDarkTheme) {
        updateCSSVariables(ThemeConfig.dark);
        icon.className = 'fas fa-moon';
    } else {
        updateCSSVariables(ThemeConfig.light);
        icon.className = 'fas fa-sun';
    }
}

function handleKeyboardEvent(event) {
    const key = event.key;
    
    if (/[0-9]/.test(key)) {
        inputDigit(key);
        updateDisplay();
    } else if (key === '.') {
        inputDecimal();
        updateDisplay();
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        let operatorSymbol;
        if (key === '*') operatorSymbol = '×';
        else if (key === '/') operatorSymbol = '÷';
        else operatorSymbol = key;
        
        // Simulasikan click event
        const fakeEvent = {
            target: { id: operatorSymbol === '+' ? 'add' : 
                             operatorSymbol === '-' ? 'subtract' : 
                             operatorSymbol === '×' ? 'multiply' : 'divide' }
        };
        handleOperatorClick(fakeEvent);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        handleEqualsClick();
    } else if (key === 'Escape' || key === 'Delete') {
        handleClearClick();
    } else if (key === 'Backspace') {
        handleBackspaceClick();
    }
}

// =============================================
// INISIALISASI APLIKASI
// =============================================

// Event listener untuk memulai aplikasi saat DOM siap
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM siap, memulai kalkulator...');
    initializeEventListeners();
    updateDisplay();
    
    // Demonstrasi karakteristik JavaScript
    console.log('=== KARAKTERISTIK JAVASCRIPT YANG DITERAPKAN ===');
    console.log('1. Interpreted Language: ✓');
    console.log('2. Dynamic Typing: ✓');
    console.log('3. Event-Driven: ✓');
    console.log('4. Object-Based: ✓');
    console.log('5. Cross-Platform: ✓');
});

// Ekspor fungsi untuk testing (jika diperlukan)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        CalculatorOperations,
        performCalculation,
        inputDigit,
        inputDecimal
    };
}