if (window.location.href === 'http://localhost:8080/escape-room/sala2.php') {
    const resposta = document.querySelector('#ans');
    const form = document.querySelector('#form2');

    function verificaResposta(dados) {
        if (dados['2'].resposta === resposta.value.toLowerCase().trim()) {
            window.location = 'http://localhost:8080/escape-room/sala3.php';
        } else {
            //alert('Resposta Errada!');
            window.location.replace('http://localhost:8080/escape-room/');
        }
    }

    async function fetchData() {
        const request = await fetch('http://localhost:8080/escape-room/dados.php');
        return await request.json();
    }

    async function executarDocumento() {
        const data = await fetchData();
        form.addEventListener('submit', e => {
            e.preventDefault();

            verificaResposta(data);
        })
    }

    executarDocumento();
}