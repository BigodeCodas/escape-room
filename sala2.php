<?php
$dados = json_decode(file_get_contents('http://localhost:8080/escape-room/dados.php'), true);

$sala = 2;

include 'includes/cabecalho.php'?>
    <img src="img/godzillaSala2.png" alt="Monstro no corredor" width="auto" height="auto">
    <section id="quest">
        <p class="pergunta"><?php echo $dados[2]['pergunta'] ?></p>
    </section>
    <form id="form2">
        <label for="ans">Resposta</label>
        <input type="text" name="ans" id="ans">
        <p id="dica"><?php echo $dados[2]['dica']?></p>
    </form>
<?php 
$circulosPreenchidos = [true, false, false];
$valorTragetoria = 420;

include 'includes/rodape.php'
?>