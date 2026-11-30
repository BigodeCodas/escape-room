if (window.location.href === 'http://localhost:8080/escape-room/sala1.php') {
    const resposta = document.querySelector('#ans');
    const form = document.querySelector('#form1');

    function verificaResposta(dados) {
        if (dados['1'].resposta === resposta.value.toLowerCase().trim()) {
            
            window.location = 'http://localhost:8080/escape-room/sala2.php';
        } else {
            alert("erro");
            window.location.replace('http://localhost:8080/escape-room/sala1.php');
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