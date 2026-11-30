if (window.location.href === 'http://localhost:8080/escape-room/sala2.php') {
    const resposta = document.querySelector('#ans');
    const form = document.querySelector('#form2');
    const vidasUser = document.querySelector('#vidas');

    function verificaResposta(dados) {
        if (dados['2']['resposta'] === resposta.value) {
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

    function errorMessage() {
        const p = document.createElement('p');

        p.innerText = "Resposta Errada!";

        return p.innerText;
    }

    async function fetchData() {
        const request = await fetch('http://localhost:8080/escape-room/dados.php');
        return await request.json();
    }

    async function executarDocumento() {
        const dados = await fetchData();
        form.addEventListener('submit', e => {
            e.preventDefault();

            verificaResposta(dados);
        })
    }

    executarDocumento();
}