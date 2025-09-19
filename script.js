    // to display
let display = document.getElementById('display');

// 1 display numbers
function displayNum(num){
    display.value += num
}

// 2 clear the input
function clearBox(){
    display.value = ""
}

// 3 evaluation
function evaluateExp(){
    display.value = eval(display.value)
}

// 4 clear the last entered

function removelastitem(){
    display.value = display.value.slice(0,-1)
}
