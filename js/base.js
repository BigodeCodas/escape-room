const vidas = document.querySelector('#vidas')
const timerBarra = document.querySelector('#timerBarra')
const timer = document.querySelector('#timer')
const caminho = document.querySelector('#caminho')
const circulos = document.querySelectorAll('.circulo')
const divFimTimer = document.querySelector("main")
const fimTimer = document.querySelector('#fim-tempo')
let timerDinamico = 70 //1500
let espacamentoBola = 1

function transformarTempo (){
    timerDinamico--
    const minutos = Math.floor(timerDinamico / 60)
    const segundos = timerDinamico % 60
    timer.innerText = `${minutos}:${segundos < 10 ? '0' + segundos : segundos}`
    timerBarra.value = timerDinamico
    //Mudança de estilo pra deixar o treco tenso
    if (minutos < 1){
        divFimTimer.style.display = 'flex'
        fimTimer.innerText = timer.innerText;
        fimTimer.style.opacity += 0.2
        timer.style.display = 'none'
        timerBarra.classList.add('acabandoTempo')
    }
}

function perder() {
    
}

let controladorTempo = setInterval (transformarTempo, 1000)
let fimJogo = setTimeout (perder, 1500)

circulos.forEach(circulo => {
    circulo.style.left = `${espacamentoBola + espacamentoBola * 250}px`
    espacamentoBola += 1
})