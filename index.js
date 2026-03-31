const display = document.getElementById('display');

function appendValue(value) {
    if (display.value === "0") display.value = "";
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
function clearLastElement() {
    display.value = display.value.slice(0, -1);
}