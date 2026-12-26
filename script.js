const display = document.getElementById("display");
const buttons = document.querySelectorAll(".button button");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let justCalculated = false;

function calculate(num1, num2, op) {
    const a = Number(num1);
    const b = Number(num2);

    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "x") return a * b;
    if (op === "÷") {
        if (b === 0) return "Error";
        return a / b;
    }
}

function formatResult(value) {
    if (value === "Error" || !Number.isFinite(value)) {
        return "Error";
    }
    return String(Number(value.toPrecision(12)));
}

function resetCalculator() {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    justCalculated = false;
    display.value = "0";
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (value === "C") {
            resetCalculator();
            return;
        }

        if (value === "DEL") {
            if (display.value === "Error") {
                resetCalculator();
                return;
            }

            if (justCalculated) {
                firstNumber = display.value;
                justCalculated = false;
            }

            if (secondNumber !== "") {
                secondNumber = secondNumber.slice(0, -1);
                display.value = firstNumber + " " + operator + " " + secondNumber;
            } else if (operator !== "") {
                operator = "";
                display.value = firstNumber;
            } else {
                firstNumber = firstNumber.slice(0, -1);
                if (firstNumber === "" || firstNumber === "-") {
                    firstNumber = "";
                    display.value = "0";
                } else {
                    display.value = firstNumber;
                }
            }
            return;
        }

        if (["+", "-", "÷", "x"].includes(value)) {
            if (display.value === "Error") {
                return;
            }

            if (operator !== "" && secondNumber !== "") {
                const result = formatResult(calculate(firstNumber, secondNumber, operator));
                if (result === "Error") {
                    resetCalculator();
                    display.value = "Error";
                    return;
                }
                firstNumber = result;
                secondNumber = "";
            } else if (firstNumber === "" || justCalculated) {
                firstNumber = display.value;
            }

            operator = value;
            justCalculated = false;
            display.value = firstNumber + " " + operator + " ";
            return;
        }

        if (value === "=") {
            if (operator === "" || secondNumber === "") {
                return;
            }

            const result = formatResult(calculate(firstNumber, secondNumber, operator));
            display.value = result;

            firstNumber = "";
            secondNumber = "";
            operator = "";
            justCalculated = result !== "Error";
            return;
        }

        if (display.value === "Error" || justCalculated) {
            firstNumber = "";
            secondNumber = "";
            operator = "";
            justCalculated = false;
        }

        if (operator === "") {
            if (value === ".") {
                if (firstNumber.includes(".")) return;
                firstNumber = firstNumber === "" ? "0." : firstNumber + ".";
            } else {
                firstNumber = firstNumber === "0" ? value : firstNumber + value;
            }
            display.value = firstNumber;
        } else {
            if (value === ".") {
                if (secondNumber.includes(".")) return;
                secondNumber = secondNumber === "" ? "0." : secondNumber + ".";
            } else {
                secondNumber = secondNumber === "0" ? value : secondNumber + value;
            }
            display.value = firstNumber + " " + operator + " " + secondNumber;
        }
    });
});


