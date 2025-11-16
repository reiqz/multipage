// global variable
let screen = '0'
let lastOperator = '?'
let memory = 0

let state = 'S0'

function updateScreen() {
    // update screen
    document.getElementById('screen').innerText = screen

    // set button default
    document.getElementById('plus').classList.remove('cal-btn-orange')
    document.getElementById('minus').classList.remove('cal-btn-orange')
    document.getElementById('plus').classList.add('cal-btn-green')
    document.getElementById('minus').classList.add('cal-btn-green')

    // check lastOperator
    if (lastOperator === '+') {
        document.getElementById('plus').classList.remove('cal-btn-green')
        document.getElementById('plus').classList.add('cal-btn-orange')
    } else if (lastOperator === '-') {
        document.getElementById('minus').classList.remove('cal-btn-green')
        document.getElementById('minus').classList.add('cal-btn-orange')
    }
}

function operatorClicked(operator) {
    console.log(operator)
    if (state === 'S1') {
        memory = Number(screen)
        lastOperator = operator
        state = 'S2'
    } else if (state === 'S2') {
        lastOperator = operator
    }

    updateScreen()
}

function equalClicked() {
    console.log('=')
    if (state === 'S1' && lastOperator !== '?') {
        let current = Number(screen)
        if (lastOperator === '+') {
            memory = memory + current
        } else if (lastOperator === '-') {
            memory = memory - current
        }
        screen = memory.toString()
        state = 'S0'
        lastOperator = '?'
    }
    updateScreen()
}

function ceClicked() {
    console.log('ce')
    screen = '0'
    lastOperator = '?'
    memory = 0
    state = 'S0'
    updateScreen()
}

function numberClicked(number) {
    console.log(number)
    if (state === 'S0') {
        screen = number.toString()
        state = 'S1'
    } else if (state === 'S1') {
        if (screen.length < 9) {
            screen = screen + number.toString()
        }
    } else if (state === 'S2') {
        screen = number.toString()
        state = 'S1'
    }

    updateScreen()
}

function checkKeyboard(event) {
    if (event.key >= '0' && event.key <= '9') {
        numberClicked(Number(event.key))
    }
    else if (event.key === '+') {
        operatorClicked('+')
    }
    else if (event.key === '-') {
        operatorClicked('-')
    }
    else if (event.key === '=' || event.key === 'Enter') {
        equalClicked()
    }
    else if (event.key === 'Escape') {
        ceClicked()
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // create keyboard event
    document.addEventListener('keydown', checkKeyboard)
    updateScreen()
})
