const container = document.querySelector(".container")
const btn = document.querySelector(".btn")
let addCard = ""
let squareNumber = 16

let createCards = () => {
    for(let i = 0; i < (squareNumber*squareNumber); i++) {
        addCard+= `<div class="cards"> </div>`;
        console.log("div created")
    }
    container.innerHTML = addCard

}

let cardsizing = () => {
    const cards = document.querySelectorAll(".cards")
    cards.forEach(card => {
        card.style.width = `calc(100%/${squareNumber})`
    })
    cards.forEach(card => {
        card.style.height = `calc(100%/${squareNumber})`
    })
}

let randomColor = () => {
    let red = Math.floor(Math.random() * 256)
    let blue = Math.floor(Math.random() * 256)
    let green = Math.floor(Math.random() * 256)
    return `rgb(${red},${green},${blue})`
}

let addHoverEffect = () => {
    const cards = document.querySelectorAll(".cards")
    cards.forEach(card => {
        card.addEventListener("mouseover",() => {
            card.style.backgroundColor = randomColor()
        })
    });
}

let createUserGrid = () => {
    addCard = ""
    squareNumber = parseInt(prompt("Enter the of Square per side: "))
    while (squareNumber > 100 || squareNumber < 0 ) {
        squareNumber = parseInt(prompt("Enter a number between 0 and 100: "))
    }
    createCards()
    cardsizing()
    addHoverEffect()
}

createCards()
cardsizing()
addHoverEffect()



btn.addEventListener("click", () => createUserGrid())