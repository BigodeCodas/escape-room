<?php $dados = json_decode(file_get_contents('http://localhost:8080/escape-room/dados.php'), true) ;

$vidas = '♥♥♥';
$sala = 3;

include 'includes/cabecalho.php';?>

    <section id="quest">
        <img src="http://localhost:8080/escape-room/img/preso-dentro-do-traje.png" alt="Preso dentro do traje" id="traje">
        <p class="pergunta" id="pergunta3"><?php echo $dados[3]['pergunta']; ?></p>
    </section>

    <form id="form3">
        <label for="ans" id="label3">Resposta</label>
        <input name="ans" id="ans" type="text">
        <p id="dica">Dica: <?php echo $dados[3]['dica']; ?></p>
    </form>

<?php
$circulosPreenchidos = [true, true, false];
$valorTragetoria = 715;

include 'includes/rodape.php';
?>