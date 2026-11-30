if (window.location.href === 'http://localhost:8080/escape-room/sala4.php') {
    const buttonTotem = document.querySelector('#chamar-totem');
    const totem = document.querySelector('#totem-estacionamento');
    const fala = document.querySelector("#fala");
    const textoFala = document.querySelector("#fala > h2");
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
        cartao.classList.add('surgir-cartao');
    })
    
    cartao.addEventListener('animationend', () => {
        buttonResponder.style.display = 'none';
        textoFala.innerText = 'Quem é você?';
        const inputDigitar = document.createElement('input');
        const buttonConfirmar = document.createElement('button');
        buttonConfirmar.innerText = 'Confirmar';
        buttonConfirmar.type = 'button'
        buttonConfirmar.addEventListener('click', () => {
            if (inputDigitar.value.toLowerCase() !== 'kishimoto tsudaka') {
                erro.innerText = 'Quê? Ele saiu no horário de almoço hoje.'
            } else {
                erro.innerText = '';
                fala.removeChild(inputDigitar)
                textoFala.innerText = 'Ah, o ator novo?'
                const buttonTrue = document.createElement('button');
                buttonTrue.innerText = 'Sim'
                buttonTrue.type = "button"
                buttonTrue.value = 1;
                buttonTrue.addEventListener('click', () => {
                    textoFala.innerText = 'Espera um instante...'
                })
                const buttonFalse = document.createElement('button');
                buttonFalse.innerText = 'Não';
                buttonFalse.type = 'button'
                buttonFalse.value = 0
                buttonFalse.addEventListener('click', () => {
                    textoFala.innerText = 'Ah, perdão pelo erro aí.'
                    fala.removeChild(buttonTrue);
                    fala.removeChild(buttonFalse);
                    textoFala.innerText = 'Porra, o Mandakaio deve ter apagado suas informações, poque toda semana?'
                    const buttonConfirmar2 = document.createElement('button');
                    buttonConfirmar2.type = 'button';
                    buttonConfirmar2.addEventListener('click', () => {
                        textoFala.innerText = 'Vou precisar do id e data de nascimento e de contratação.'
                        const inputId = document.createElement('input');
                        const inputNascimento = document.createElement('input');
                        inputNascimento.type = 'data';
                        const inputContratacao = document.createElement('input');
                        inputContratacao.type = 'data'
                        const buttonConfirmar3 = document.createElement('button');
                        buttonConfirmar3.type = 'button';
                        buttonConfirmar3.addEventListener('click', () => {
                            if (inputId !== '165485928' || inputNascimento !== '08/06/1924' || inputContratacao !== '20/07/54'){
                                textoFala.innerText = 'Cara, nada no servidor, tem algo errado.'
                            } else {
                                textoFala.innerText = 'Achei, já tô abrindo o portão.'
                            }
                            fala.remove(buttonConfirmar2);
                            fala.append(inputId, inputNascimento, inputContratacao);
                        })
                        fala.appendChild(buttonConfirmar2);
                        })
                })
                fala.removeChild(buttonConfirmar);
                fala.append(buttonTrue, buttonFalse);
            }
        });
        const erro = document.createElement('h2');
        fala.append(inputDigitar, buttonConfirmar, erro);
    })
}