let num1 = "";
let num2 = "";
let operation = "";
function operate(x , y){
    if (operation == "+"){
        return x + y;
    }
    if (operation == "-"){
        return x - y;
    }
    if (operation == "/"){
        return x / y;
    }
    if (operation == "*"){
        return x * y;
    }
}
const screen = document.querySelector(".screen h3")
const numbtn = document.querySelectorAll(".number");
const addbtn = document.querySelector("#add");
const subbtn = document.querySelector("#subtract");
const divbtn = document.querySelector("#divide");
const mulbtn = document.querySelector("#multiply");
const dotbtn = document.querySelector("#dot");
const eqbtn = document.querySelector("#equal");
const clbtn = document.querySelector("#clear");
addbtn.addEventListener("click", function(){if (operation == ""){operation = "+"; screen.textContent+= "+";}})
subbtn.addEventListener("click", function(){if (operation == ""){operation = "-"; screen.textContent+= "-";}})
divbtn.addEventListener("click", function(){if (operation == ""){operation = "/"; screen.textContent+= "/";}})
mulbtn.addEventListener("click", function(){if (operation == ""){operation = "*"; screen.textContent+= "*";}})
dotbtn.addEventListener("click", function(){screen.textContent+= ".";})
eqbtn.addEventListener("click", function(){screen.textContent = operate(Number(num1), Number(num2))})
clbtn.addEventListener("click", function(){screen.textContent = ""; num1 = ""; num2 = ""; operation = ""})
numbtn.forEach(button => {button.addEventListener("click", function ()
    {screen.textContent += button.textContent; if (operation == ""){
        num1 += button.textContent
    }else{num2 += button.textContent}})})
