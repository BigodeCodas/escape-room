<?php
$dados = json_decode(file_get_contents('http://localhost:8080/escape-room/dados.php'), true);

$sala = 4;

require('includes/cabecalho.php');
?>
<img src="http://localhost:8080/escape-room/img/estacionamento2.png" alt="Fundo Estacionamento" id="fundo-sala4">
<button type="button" id="chamar-totem"></button>
<img src="http://localhost:8080/escape-room/img/Totem-Estacionamento.png" alt="Totem do estacionamento" id="totem-estacionamento">
<div id="fala">
    <h2>Alguém ainda está no estúdio neste horário? Está atrasado chefe? Bom, você sabe quais são as instruções para poder liberar o estacionamento.</h2>
    <button type="button" id="responder-pergunta">Continuar</button>
</div>
<img src="http://localhost:8080/escape-room/img/cartao-de-identificacao.png" alt="cartão de identificação" id="cartao-identificacao">

<?php
$circulosPreenchidos = [true, true, true];
$valorTragetoria = 1000;

require('includes/rodape.php');