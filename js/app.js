let inputFirstNumber = document.querySelector('#number1');
let inputSecondNumber = document.querySelector('#number2');
let operation = document.querySelector('#operation');
let button = document.querySelector('#calculate-btn');
let resultParagraph = document.querySelector('#result1');

button.addEventListener('click', function() {
    let firstNumber = Number(inputFirstNumber.value);
    let secondNumber = Number(inputSecondNumber.value);
    let operationValue = operation.value;
    let result = 0;
    switch (operationValue) {
        case '+':
            result = firstNumber + secondNumber;
            break;
        case '-':
            result = firstNumber - secondNumber;
            break;
        case '*':
            result = firstNumber * secondNumber;
            break;
        case '/':
            if (secondNumber === 0) {
                resultParagraph.textContent = 'Error: Division by zero';
                return;
            }
            result = firstNumber / secondNumber;
            break;
        default:
            resultParagraph.textContent = 'Error: Invalid operation';
            return;
    }
    resultParagraph.textContent = `Result: ${result.toFixed(2)}`;
});


let inputFirstNumber2 = document.querySelector('#number3');
let inputSecondNumber2 = document.querySelector('#number4');
let compareButton = document.querySelector('#compare-btn');
let compareResultParagraph = document.querySelector('#result2');
compareButton.addEventListener('click', function() {
    let firstNumber = Number(inputFirstNumber2.value);
    let secondNumber = Number(inputSecondNumber2.value);
    if (firstNumber > secondNumber) {
        compareResultParagraph.textContent = 'First number is bigger than second number';
    }
    else if (firstNumber < secondNumber) {
        compareResultParagraph.textContent = 'First number is less than second number';
    }
    else {
        compareResultParagraph.textContent = 'Both numbers are equal';
    }
});

let inputA = document.querySelector('#numberA');
let inputB = document.querySelector('#numberB');
let inputC = document.querySelector('#numberC');
let xButton = document.querySelector('#x-btn');
let xResultParagraph = document.querySelector('#result3');
xButton.addEventListener('click', function() {
    let a = Number(inputA.value);
    let b = Number(inputB.value);
    let c = Number(inputC.value);
    let discriminant = b * b - 4 * a * c;
    if (discriminant > 0) {
        let x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
        let x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
        xResultParagraph.textContent = `x1: ${x1.toFixed(2)}, x2: ${x2.toFixed(2)}`;
    } else if (discriminant === 0) {
        let x = -b / (2 * a);
        xResultParagraph.textContent = `x: ${x.toFixed(2)}`;
    } else {
        xResultParagraph.textContent = 'No real roots';
    }
});