// global variable (set by view)
let fieldWidth = 650
let fieldHeight = 400
let ballDiameter = 100

// global constant
const maxX = fieldWidth - ballDiameter - 2
const maxY = fieldHeight - ballDiameter - 2

// global variable
let goRight = true
let x = 0
let vx = 5 // pixels/frame

let goDown = true
let y = 0
let vy = 5 // pixels/frame

let running = false
let lastSelected = 'none'
let lastButtonSelected = document.getElementById('none')


const images = {
    basketball: "basketball.png",
    football: "football.png",
    volleyball: "Volleyball.png",
    human: "./dumpkung.jpg",
    cartoon: "./goku.jpg"
}

const runClicked = () => {
    running = !running
    render()
}

const noneClicked = (btn) => {
    if (lastSelected !== 'none') {
        lastButtonSelected.classList.remove('btn-primary')
        lastButtonSelected.classList.add('btn-outline-primary')

        btn.classList.remove('btn-outline-secondary')
        btn.classList.add('btn-secondary')
    }

    lastButtonSelected = btn
    lastSelected = 'none'
    document.getElementById('ball').style.backgroundImage = "none"
}

const ballClicked = (btn) => {
    let curSelected = btn.innerHTML.toLowerCase()
    if (lastSelected === 'none') {
        lastButtonSelected.classList.remove('btn-secondary')
        lastButtonSelected.classList.add('btn-outline-secondary')
        btn.classList.remove('btn-outline-primary')
        btn.classList.add('btn-primary')
    } else if (lastSelected === curSelected) {
        // do nothing
    } else {
        lastButtonSelected.classList.remove('btn-primary')
        lastButtonSelected.classList.add('btn-outline-primary')
        btn.classList.remove('btn-outline-primary')
        btn.classList.add('btn-primary')
    }
    lastButtonSelected = btn
    lastSelected = curSelected


    document.getElementById('ball').style.backgroundImage = `url(${images[curSelected]})`
    document.getElementById('ball').style.backgroundSize = "cover"
    document.getElementById('ball').style.backgroundPosition = "center"
    document.getElementById('ball').style.backgroundRepeat = "no-repeat"
}

const setField = () => {
    document.getElementById('field').style.width = fieldWidth + 'px'
    document.getElementById('field').style.height = fieldHeight + 'px'
    document.getElementById('ball').style.width = ballDiameter + 'px'
    document.getElementById('ball').style.height = ballDiameter + 'px'
}

const calculate = () => {
    if (goRight) {
        x = x + vx
        if (x >= maxX) goRight = false
    } else {
        x = x - vx
        if (x <= 0) goRight = true
    }
    if (goDown) {
        y = y + vy
        if (y >= maxY) goDown = false
    } else {
        y = y - vy
        if (y <= 0) goDown = true
    }
}

const render = () => {
    document.getElementById('ball').style.left = x + 'px'
    document.getElementById('ball').style.top = y + 'px'

    if (running) {
        document.getElementById('run').classList.remove('btn-success')
        document.getElementById('run').classList.add('btn-warning')
        document.getElementById('run').innerHTML = '<span class="bi bi-pause"></span>&nbsp;PAUSE'
    }
    else {
        document.getElementById('run').classList.remove('btn-warning')
        document.getElementById('run').classList.add('btn-success')
        document.getElementById('run').innerHTML = '<span class="bi bi-play"></span>&nbsp;RUN'
    }
}

const process = () => {
    if (running) {
        calculate()
        render()
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setInterval(process, 25)
    setField()
})
