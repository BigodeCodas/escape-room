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
                    textoFala.innerText = 'Porra, o Mandakaio deve ter apagado suas informações, por que toda semana?'
                    const buttonConfirmar2 = document.createElement('button');
                    buttonConfirmar2.innerText = 'Confirmar';
                    buttonConfirmar2.type = 'button';
                    buttonConfirmar2.addEventListener('click', () => {
                        textoFala.innerText = 'Vou precisar do id e data de nascimento e de contratação.'
                        const inputId = document.createElement('input');
                        const inputNascimento = document.createElement('input');
                        inputNascimento.type = 'date';
                        const inputContratacao = document.createElement('input');
                        inputContratacao.type = 'date'
                        const buttonConfirmar3 = document.createElement('button');
                        buttonConfirmar3.type = 'button';
                        buttonConfirmar3.innerText = 'Confirmar'
                        buttonConfirmar3.addEventListener('click', () => {
                            if (inputId.value !== '165485928' || inputNascimento.value !== '1924-06-08' || inputContratacao.value !== '1954-07-20'){
                                textoFala.innerText = 'Cara, nada no servidor, tem algo errado.'
                                console.log(inputId.value)
                                console.log(inputNascimento.value)
                                console.log(inputContratacao.value)
                            } else {
                                textoFala.innerText = 'Achei, já tô abrindo o portão.'
                            }
                        })
                        fala.removeChild(buttonConfirmar2);
                        fala.append(inputId, inputNascimento, inputContratacao, buttonConfirmar3);
                    })
                    fala.append(buttonConfirmar2);
                })
                fala.removeChild(buttonConfirmar);
                fala.append(buttonTrue, buttonFalse);
            }
        });
        const erro = document.createElement('h2');
        fala.append(inputDigitar, buttonConfirmar, erro);
    })
}