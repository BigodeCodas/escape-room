if (window.location.href === 'http://localhost:8080/escape-room/sala2.php') {
    const resposta = document.querySelector('#ans');
    const form = document.querySelector('#form2');

    function verificaResposta(dados) {
        if (dados['2']['resposta'] === resposta.value) {
            window.location.replace('escape-room/sala3.php');
        } else {
            const temporaria = vidasUser.innerText.slice(0, -1);
            vidasUser.innerText = temporaria;
            verificaVida();
            alert('Resposta Errada!');
        }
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