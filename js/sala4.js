const buttonTotem = document.querySelector('#chamar-totem');
const totem = document.querySelector('#totem-estacionamento');
const fala = document.querySelector("#fala");
const buttonResponder = document.querySelector("#responder-pergunta")
const cartao = document.querySelector("#cartao-identificacao")

buttonTotem.addEventListener('click', () => {
    buttonTotem.style.display = 'none';
    totem.classList.add('animacao');
})

totem.addEventListener('animationend', () => {
    fala.classList.add('entrada-texto')
})

buttonResponder.addEventListener('click', () => {
    cartao.classList.add('surgir-cartao')
})