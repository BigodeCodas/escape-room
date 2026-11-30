//Funciona somente na sala 3
if (window.location.href === 'http://localhost:8080/escape-room/sala3.php') {

    const input = document.querySelector('#ans')
    const form = document.querySelector('#form3')

    const verificarResposta = (dados) => {
        if (dados['3'].resposta == input.value.toLowerCase().trim()) {
            //botar caminho pra proxima fase
            window.location.replace("http://localhost:8080/escape-room/sala4.php")
        } else {
            input.value = "Resposta errada!"
            window.location.replace('http://localhost:8080/escape-room/sala1.php');
        }
    }

    const getData = async () => {
        const r = await fetch('http://localhost:8080/escape-room/dados.php')
        return await r.json()
    }

    const executarDocumento = async () => {
        const data = await getData()
        form.addEventListener('submit', e => {
            e.preventDefault()
            verificarResposta(data)
        })
    }

    executarDocumento()

}