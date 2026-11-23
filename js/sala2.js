if (window.location.href === 'http://localhost:8080/escape-room/sala2.php') {
    const resposta = document.querySelector('#ans');
    const form = document.querySelector('#form2');
    const vidasUser = document.querySelector('#vidas');

    function verificaResposta(dados) {
        if (dados['3']['resposta'] === resposta.value) {
            window.location.replace('escape-room/sala3.php');
        } else {
            const temporaria = vidasUser.innerText.slice(0, -1);
            vidasUser.innerText = temporaria;
            verificaVida();
            input.value = "Resposta errada!";
            input.focus();
        }
    }

    function verificaVida() {
        if (vidasUser.innerText.trim().length == 0) {
            window.location.replace('http://localhost:8080/escape-room/');
        }
    }
}