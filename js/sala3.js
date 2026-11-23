//Funciona somente na sala 3
if (window.location.href === 'http://localhost:8080/escape-room/sala3.php') {

    const input = document.querySelector('#ans')
    const form = document.querySelector('#form3')
    const vidas2 = document.querySelector('#vidas')

    const verificarResposta = (dados) => {
        if (dados['3'].resposta == input.value.toLowerCase().trim()) {
            //botar caminho pra proxima fase
            window.location.replace("http://localhost:8080/escape-room/sala4.php")
        } else {
            const temp = vidas2.innerText.slice(0, -1)
            vidas2.innerText = temp
            verificarVidas()
            input.value = criarMensagemErro()
            input.focus()
        }
    }

    const verificarVidas = () => {
        if (vidas2.innerText.trim().length == 0) {
            //caminho para o inicio
            window.location.replace("http://localhost:8080/escape-room/")
        }
    }

    const criarMensagemErro = () => {
        const p = document.createElement('p')

        p.innerText = "Resposta errada!"

        return p.innerText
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