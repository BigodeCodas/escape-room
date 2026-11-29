<?php
$dados = json_decode(file_get_contents('http://localhost:8080/escape-room/dados.php'), true);

$vidas = '♥♥♥';
$sala = 4;

require('includes/cabecalho.php');
?>
<img src="http://localhost:8080/escape-room/img/estacionamento2.png" alt="Fundo Estacionamento" id="fundo-sala4">
<img src="http://localhost:8080/escape-room/img/Totem-Estacionamento.png" alt="Totem do estacionamento" id="totem-estacionamento">

<?php
$circulosPreenchidos = [true, true, true];
$valorTragetoria = 1000;

require('includes/rodape.php');