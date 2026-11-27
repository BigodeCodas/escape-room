<?php
require('includes/cabecalho.php');

$dados = json_decode(file_get_contents('dados.php'));

$circulosPreenchidos = [true, true, true];
$valorTragetoria = 1000;

require('includes/rodape.php');