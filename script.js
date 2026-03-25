//Track Operation History
const history = [];

//Function to push objects into the history array
function addToHistory(num1, num2, operator, result) {
    const calculationObject = {
        operands: [num1, num2],
        operator: operator,
        result: result
    };
    history.push(calculationObject);
}


//Operation functions
function add(a, b) {
    const res = a + b;
    addToHistory(a, b, '+', res);
    return res;
}

function subtract(a, b) {
    const res = a - b;
    addToHistory(a, b, '-', res);
    return res;
}

function multiply(a, b) {
    const res = a * b;
    addToHistory(a, b, '*', res);
    return res;
}

function divide(a, b) {
    //Preventing division by zero errors
    if (b === 0) {
        console.error("Error: Cannot divide by zero.");
        return null;
    }
    const res = a / b;
    addToHistory(a, b, '/', res);
    return res;
}


//Displaying history function
function displayHistory() {
    console.log("CALCULATION HISTORY: ");

    if (history.length === 0) {
        console.log("You have no stored calculations.");
    }
    else {
        history.forEach ((entry, index) => {
            const [n1, n2] = entry.operands;
            console.log(`Entry ${index + 1}: ${n1} ${entry.operator} ${n2} = ${entry.result}`);
        });
    }
}

//Testing
add(15,5);
subtract(20, 8);
multiply (4, 4);
divide(10, 2);
multiply(1.5, 4);
divide(50, 0);
add(-5, -10);

displayHistory();
