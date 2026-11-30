const timerBarra = document.querySelector('#timerBarra')
const caminho = document.querySelector('#caminho')
const circulos = document.querySelectorAll('.circulo')
const divFimTimer = document.querySelector("#timer-fim-tempo")
const fimTimer = document.querySelector('#fim-tempo')
let timerDinamico = 300
let espacamentoBola = 1

function transformarTempo() {
    timerDinamico--
    const minutos = Math.floor(timerDinamico / 60)
    const segundos = timerDinamico % 60
    fimTimer.innerText = `${minutos}:${segundos < 10 ? '0' + segundos : segundos}`
    timerBarra.value = timerDinamico
    //Mudança de estilo pra deixar o treco tenso
    if (fimTimer.innerText === '0:00') {
        clearInterval(controladorTempo);
    } else if (minutos < 1) {
        divFimTimer.style.display = 'flex'
        //A opacidade vai ser ela mais 0.1, ou 1, depende de qual o menor
        fimTimer.style.opacity = Math.min(Number(fimTimer.style.opacity) + 0.016, 1)
        timerBarra.classList.add('acabandoTempo')
    }
}

function perder() {

}

let controladorTempo = setInterval(transformarTempo, 1000)
let fimJogo = setTimeout(perder, 300)

circulos.forEach(circulo => {
    circulo.style.left = `${espacamentoBola + espacamentoBola * 250}px`
    espacamentoBola += 1
})