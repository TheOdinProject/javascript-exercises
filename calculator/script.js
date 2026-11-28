const keyboard = document.querySelector(".keyboard")
const calcul = document.querySelector(".calcul")
const result = document.querySelector(".result")

const btnElements = ["AC" , "C", "%", "/" , 
                    "7", "8", "9", "*", 
                    "4", "5", "6", "-", 
                    "1", "2", "3", "+", 
                    "()", "0", "," , "="
                ]

let addNumber = ""

for (let i=0; i<btnElements.length;i++) {
    addNumber += `<button class ="btns btn${i}">${btnElements[i]}</button>`
}
keyboard.innerHTML = addNumber

const btns = document.querySelectorAll(".btns")

let operation = []
const operators = ["+" , "-", "%", "/", "*"]
let operatorIndex = []


let getNumbers = () => {
    let numbers = []
    let start = 0
    
    for (let a = 0; a < operatorIndex.length; a++) {
        
        let num = operation.slice(start,operatorIndex[a]).join("")

        numbers.push(Number(num))

        start = operatorIndex[a] + 1
    }

    let lastNum = operation.slice(start).join("")

    numbers.push(Number(lastNum))
    return numbers
}



btns.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.textContent

        if (value === "AC" ) {
            operation = []
            operatorIndex = []
            calcul.textContent = ""
            result.textContent = ""
            console.log(operation)
        } else if (value === "C") {
            operatorIndex = []
            operation.pop()
            calcul.textContent = operation.join("")
            console.log(operation)
        } else if (value === "=") {
            getNumbers()
            result.textContent = ""
            calcul.textContent = calculate()
            operatorIndex = []
            operation = []
            console.log("egal")
        } else if (operators.includes(operation.at(-1)) && operators.includes(value)) {
            console.log("error")
        }
        
        else {
            operation.push(value)
            calcul.textContent = operation.join("")
            console.log(operation)
            
        }

        operation.forEach((element, index) => {
        if ( operators.includes(element) && !operatorIndex.includes(index)) {
            operatorIndex.push(index)
            console.log(operatorIndex)
            }
        })

        if (operatorIndex.length > 0 && !operators.includes(operation.at(-1))) {
            result.textContent = calculate();
        }
    })
})






let calculate = () => {
    const numbers = getNumbers()
    let total = numbers[0]

    for (let i = 0; i < operatorIndex.length ; i++) {
        const operator = operation[operatorIndex[i]]
        const nextNum = numbers[i + 1]

        if (operator === "+") total += nextNum;
        if (operator === "-") total -= nextNum;
        if (operator === "*") total *= nextNum;
        if (operator === "/") total /= nextNum;
        if (operator === "%") total %= nextNum;
    }
    return total;

}











