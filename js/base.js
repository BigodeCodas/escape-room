const vidas = document.querySelector('#vidas')
const timerBarra = document.querySelector('#timerBarra')
const timer = document.querySelector('#timer')
const caminho = document.querySelector('#caminho')
const circulos = document.querySelectorAll('.circulo')
let timerDinamico = 1500
let espacamentoBola = 1

function transformarTempo (){
    timerDinamico--
    const minutos = Math.floor(timerDinamico / 60)
    const segundos = timerDinamico % 60
    timer.innerText = `${minutos}:${segundos}`

    timerBarra.value = timerDinamico
}

function perder() {
    
}

let controladorTempo = setInterval (transformarTempo, 1000)
let fimJogo = setTimeout (perder, 1500)

circulos.forEach(circulo => {
    circulo.style.left = `${espacamentoBola + espacamentoBola * 250}px`
    espacamentoBola += 1
})