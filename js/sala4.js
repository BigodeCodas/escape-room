if (window.location.href === 'http://localhost:8080/escape-room/sala4.php') {
    const buttonTotem = document.querySelector('#chamar-totem');
    const totem = document.querySelector('#totem-estacionamento');
    const fala = document.querySelector("#fala");
    const textoFala = document.querySelector("#fala > h2");
    //Todos os botões
    const buttonResponder = document.querySelector("#responder-pergunta")
    const buttonTrue = document.querySelector("#button-true");
    const buttonFalse = document.querySelector("#button-false");
    //Todos os inputs
    const nomeId = document.querySelector('#nome-id');
    const nascimento = document.querySelector('#nascimento');
    const contratacao = document.querySelector('#contratacao');
    const cartao = document.querySelector("#cartao-identificacao");

    function chamarCartao () {
        cartao.classList.add('surgir-cartao');
    }

    function pedirNome () {
        textoFala.innerText = 'Quem é você?';
        buttonResponder.innerText = 'Confirmar';
        nomeId.style.display = 'inline-block';
        buttonResponder.removeEventListener('click', chamarCartao);
        buttonResponder.addEventListener('click', pedirCargo)
    }

    function pedirCargo () {
        if(nomeId.value.toLowerCase() !== 'kishimoto tsudaka'){
            textoFala.innerText = 'Quê? Ele não saiu no horário de almoço hoje?'
        } else {
            nomeId.value = ''
            nomeId.style.display = 'none';
            buttonResponder.style.display = 'none'
            textoFala.innerText = 'Ah, seria o ator novo:';
            buttonTrue.style.display = 'inline-block';
            buttonTrue.addEventListener('click', () => {
                textoFala.innerText = 'Espere um momento...'
            })
            buttonFalse.style.display = 'inline-block';
            buttonFalse.addEventListener('click', chamarConversa)
        }
    }

    function chamarConversa () {
        textoFala.innerText = 'Não é? O estagiário deve ter apagado seus dados do servidor.';
        buttonTrue.style.display = 'none';
        buttonFalse.style.display = 'none';
        buttonResponder.style.display = 'inline-block'
        buttonResponder.removeEventListener('click', pedirCargo);
        buttonResponder.addEventListener('click', chamarQuestionario);
    }

    function chamarQuestionario () {
        textoFala.innerText = 'Vou precisar de suas informações. Me passa seu id, data de nascimento e contratação fazer o favor.';
        nomeId.style.display = 'inline-block';
        nascimento.style.display = 'inline-block';
        contratacao.style.display = 'inline-block';
        buttonResponder.removeEventListener('click', chamarQuestionario);
        buttonResponder.addEventListener('click', verificarQuestionario);
    }

    function verificarQuestionario () {
        if(nomeId.value !== '165485928' || nascimento.value !== '1924-06-08' || contratacao.value !== '1954-07-20'){
            textoFala.innerText = 'Hum, empregado não encontrado.'
        } else {
            textoFala.innerText = 'Feito, já estou liberando pra você';
        }
    }

    //Chamar o Totem ao pressionar o botão
    buttonTotem.addEventListener('click', () => {buttonTotem.style.display = 'none'; totem.classList.add('animacao');})
    //Ao terminar a animação do Totem cheganado, começa uma da caixa de texto
    totem.addEventListener('animationend', () => fala.classList.add('entrada-texto'))
    //Ao pressionar o botão o cartão aparece
    buttonResponder.addEventListener('click', chamarCartao)
    //Quando o cartão aparece, a caixa de dálogo muda
    cartao.addEventListener('animationend', pedirNome)
}