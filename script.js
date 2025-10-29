class Calculator {
    constructor(previoustext, currenttext) {
        this.previoustext = previoustext
        this.currenttext = currenttext
        this.clear()
    }


    clear() {
        this.current = ''
        this.previous = ''
        this.operation = undefined
    }

    delete() {
        this.current = this.current.toString().slice(0, -1)
    }

    appendNumber(number) {
        if (number === '.' && this.current.includes('.')) return
        this.current = this.current.toString() + number.toString()
    }

    chooseOperation(operation) {
        if (this.current === '') return
        if (this.previous !== '') {
            this.compute()
        }
        this.operation = operation
        this.previous = this.current
        this.current = ''
    }

    compute() {
        let computation
        const prev = parseFloat(this.previous)
        const cur = parseFloat(this.current)
        if (isNaN(prev) || isNaN(cur)) return

        switch (this.operation) {
            case '+':
                computation = prev + cur
                break
            case '-':
                computation = prev - cur
                break
            case '*':
                computation = prev * cur
                break
            case '/':
                computation = cur === 0 ? 'Error' : prev / cur
                break
            default:
                return
        }
        this.current = computation
        this.operation = undefined
        this.previous = ''
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString()
        const integerDigits = parseFloat(stringNumber.split('.')[0])
        const decimalDigits = stringNumber.split('.')[1]
        let integerDisplay
        if (isNaN(integerDigits)) {
            integerDisplay = ''
        } else {
            integerDisplay = integerDigits.toLocaleString('en', {
                maximumFractionDigits: 0
            })
        }
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`
        } else {
            return integerDisplay
        }
    }

    updateDisplay() {
        this.currenttext.innerText = this.getDisplayNumber(this.current)
        if (this.operation != null) {
            this.previoustext.innerText = `${this.previous} ${this.operation}`
        } else {
            this.previoustext.innerText = ''
        }
    }
}

const numberButtons = document.querySelectorAll('[data-number]')
const operationButtons = document.querySelectorAll('[data-operation]')
const equalButtons = document.querySelector('[data-equals]')
const deleteButtons = document.querySelector('[data-delete]')
const allclearButtons = document.querySelector('[data-all-clear]')
const previoustext = document.querySelector('[data-previous]')
const currenttext = document.querySelector('[data-current]')

const calculator = new Calculator(previoustext, currenttext)

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.innerText)
        calculator.updateDisplay()
    })
})

operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.innerText)
        calculator.updateDisplay()
    })
})

equalButtons.addEventListener('click', () => {
    calculator.compute()
    calculator.updateDisplay()
})

allclearButtons.addEventListener('click', () => {
    calculator.clear()
    calculator.updateDisplay()
})

deleteButtons.addEventListener('click', () => {
    calculator.delete()
    calculator.updateDisplay()
})

// date
    function showDate() { 
    let today = new Date();
    let year = today.getFullYear();
    let month = today.getMonth() + 1;
    let weekday = today.toLocaleString('en-US', { weekday: 'long' });
    let day = today.getDate();
    let date = today.toLocaleDateString();

    document.getElementById('date').innerHTML =
        `  ${weekday} <br> ${day}/${month}/${year}`;
}

// Run once immediately
showDate();
// time
function showtime() {
    let today = new Date();
        let year=today.getFullYear();
        let month=today.getMonth();
        let weekday=today.getDay();
        let Day=today.getDate();
        let date=today.toLocaleDateString();
        let date2=today.toDateString();
    let time = today.toLocaleTimeString();
    
    document.getElementById('time').innerHTML =
    `${time}`;
}

setInterval(showtime, 1000);
function showGreeting() {
    let currenthour = new Date().getHours();
    let greeting;

    if (currenthour >= 0 && currenthour < 12) {
        greeting = 'Good Morning';
    } else if (currenthour >= 12 && currenthour < 16) {
        greeting = 'Good Afternoon';
    } else if (currenthour >= 16 && currenthour < 23) {
        greeting = 'Good Evening';
    } else {
        greeting = 'Good Night';
    }

    let name = prompt('Enter your name:');
    if (!name) name = 'Guest';

    const greetDiv = document.getElementById('greeting');
    greetDiv.innerText = `${greeting}, ${name}!`;

    // Step 1: Fade in greeting
    greetDiv.classList.add('show');

    // Step 2: Keep greeting visible for 10 seconds, then fade out
    setTimeout(() => {
        greetDiv.classList.remove('show');
        greetDiv.classList.add('hide');
    }, 10000);

    // Step 3: Optional – clear greeting after fade-out
    setTimeout(() => {
        greetDiv.innerText = '';
    }, 12000);
}

showGreeting();



//  KEYBOARD SUPPORT
document.addEventListener('keydown', function (event) {
    if (event.key >= '0' && event.key <= '9' || event.key === '.') {
        // Numbers and decimal point
        calculator.appendNumber(event.key);
        calculator.updateDisplay();
    }

    if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
        // Operations
        calculator.chooseOperation(event.key);
        calculator.updateDisplay();
    }

    if (event.key === 'Enter or Space' || event.key === '=') {
        // Compute
        event.preventDefault(); 
        calculator.compute();
        calculator.updateDisplay();
    }

    if (event.key === 'Delete') {
        // Delete last digit
        calculator.delete();
        calculator.updateDisplay();
    }

    if (event.key === 'Backspace' || event.key.toLowerCase() === 'c') {
        // Clear all
        calculator.clear();
        calculator.updateDisplay();
    }
});



// ========================
// HISTORY PANEL + MENU BAR
// ========================

// Get elements
// const menuBar = document.getElementById('menuBar');
// const historyPanel = document.getElementById('historyPanel');
// const historyList = document.getElementById('historyList');
// const clearHistoryBtn = document.getElementById('clearHistory');

// Toggle history panel on menu click
// menuBar.addEventListener('click', () => {
//   historyPanel.classList.toggle('show');
// });

// Function to add history items
// function addToHistory(prev, operation, cur, result) {
//   if (!prev || !operation || !cur || result === undefined) return;
//   const li = document.createElement('li');
//   li.textContent = `${prev} ${operation} ${cur} = ${result}`;
//   historyList.prepend(li); // add newest first
// }

// Clear history
// clearHistoryBtn.addEventListener('click', () => {
//   historyList.innerHTML = '';
// });

// Hook into compute() to auto-save history
// const originalCompute = calculator.compute.bind(calculator);
// calculator.compute = function() {
//   const prev = this.previous;
//   const cur = this.current;
//   const op = this.operation;
//   originalCompute(); // run normal compute
//   addToHistory(prev, op, cur, this.current); // save to history
//   this.updateDisplay();
// };
