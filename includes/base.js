const vidas = document.querySelector('#vidas')
const timerBarra = document.querySelector('#timerBarra')
const timer = document.querySelector('#timer')
let timerDinamico = 1500
let tempoBonito = null

function transformarTempo (){
    timerDinamico--
    tempo = (timerDinamico / 60).toFixed(2)
    console.log(tempo)
    tempoBonito = String(tempo).replace('.', ':')
    timer.innerText = tempoBonito
}

let controladorTempo = setInterval (transformarTempo, 1000)