<?php
$dados = json_decode(file_get_contents('http://localhost:8080/TRABALHO_JACQUES/escape-room/dados.php'), true);
var_dump($dados[2]);
?>