let expression = "";
let ans = 0;

function updateDisplay() {
    document.getElementById("expression").innerText = expression;
}

function appendValue(value) {
    expression += value;
    updateDisplay();
}

function clearDisplay() {
    expression = "";
    document.getElementById("result").innerText = "0";
    updateDisplay();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function calculate() {

    try {

        let exp = expression;

        // Convert percentage into divide by 100
        exp = exp.replace(/%/g, "/100");

        ans = eval(exp);

        document.getElementById("result").innerText = ans;

    } catch {

        document.getElementById("result").innerText = "Error";

    }
}

function squareRoot() {

    try {

        ans = Math.sqrt(eval(expression));

        document.getElementById("result").innerText = ans;

    } catch {

        document.getElementById("result").innerText = "Error";

    }
}

function useAns() {
    expression += ans;
    updateDisplay();
}