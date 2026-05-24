
const buttonEl = document.querySelectorAll('button');
const inputFieldEl = document.getElementById('result');

for (let i = 0; i < buttonEl.length; i++) {
    buttonEl[i].addEventListener('click', () => {
        const buttonValue = buttonEl[i].textContent;

        if (buttonValue === 'C') {
            clearResult();
        } else if (buttonValue === '=') {
            calculateResult();
        } else {
            appendValue(buttonValue);
        }
    });
}

function clearResult() {
    inputFieldEl.value = '';
}

function calculateResult() {
    if (inputFieldEl.value.trim() === '') {
        return;
    }

    try {
        const expression = inputFieldEl.value;

        if (!/^[0-9+\-*/.]+$/.test(expression)) {
            throw new Error('Invalid expression');
        }

        inputFieldEl.value = eval(expression);
    } catch {
        inputFieldEl.value = 'Erro';
    }
}



function appendValue(buttonValue) {
    if (inputFieldEl.value === 'Erro') {
        inputFieldEl.value = '';
    }

    inputFieldEl.value += buttonValue;
}

