<?php 
    $dados = json_decode(file_get_contents('http://localhost:8080/escape-room/dados.php'), true);

    $vidas = '♥♥♥';
    $sala = 1;
    include 'includes/cabecalho.php';
?>
<section id="quest">
    <img src="http://localhost:8080/escape-room/img/fantasia%20godzilla.png" alt="Homem japonês colocando fantasia do Godzilla.">
    <p class="pergunta" id = "pergunta1"><?php echo $dados[1]['pergunta']; ?></p>
</section>

<form id = "form1">
    <label for="ans" id = "label1">Resposta</label>
    <input name="ans" id="ans" type="text">
    <p id="dica">Dica: <?php echo $dados[1]['dica']; ?></p>
</form>


<?php 
    $circulosPreenchidos = [false, false, false];
    $valorTragetoria = 150;

    include 'includes/rodape.php';
?>
