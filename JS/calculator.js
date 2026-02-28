let screen = document.getElementById('screen');

let oneNumber = "";
let secondNumber = "";
let op = "";

function appendNumber(num) {
screen.value += num
}

function appendOp (operatorSymbol) {
    oneNumber = Number (screen.value)
    op = operatorSymbol;
    screen.value = "";
}

function clearScreen () {
    screen.value = ""
} 

function rovno () {
    secondNumber = Number(screen.value)
    const result = operate (oneNumber, op, secondNumber);
    screen.value = result
    memory.push (`${oneNumber} ${op} ${secondNumber} = ${result}`)
}


function operate (a, op, b) {
    if  (op === "+") { 
        return (a+b) }
    else if (op === "-") { 
    return (a-b)  }
    else if (op === "*") { 
        return (a*b) }
    else if (op === "/") { 
        if  (b === 0) { 
    return ("Error")
        } else {  
        return (a/b) }
    }
}

let memory = [];
let memoryDisplay = document.querySelector(".memoryDisplay");
memoryDisplay.innerHTML = memory.join ('<br>');

    let historyBtn = document.querySelector("#historyBtn")
    historyBtn.addEventListener('click', function() {
        memoryDisplay.innerHTML = memory.join ("<br>")
    })


    let themeBtn = document.getElementById("light");

    themeBtn.addEventListener("click", function() { 
       document.body.classList.toggle("light");
       if (document.body.classList.contains("light")) {
        themeBtn.textContent = "🌙";
       } else {
        themeBtn.textContent ="☀️";
       }
    })


