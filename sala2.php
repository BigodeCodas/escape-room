<?php
$dados = json_decode(file_get_contents('http://localhost:8080/escape-room/dados.php'), true);

$sala = 2;

include 'includes/cabecalho.php'?>
    <section id="quest">
        <p class="pergunta henny-penny-regular"><?php echo $dados[2]['pergunta'] ?></p>
        <img src="img/godzillaSala2.png" alt="Monstro no corredor" width="450" height="auto">
        <form id="form2">
            <label for="ans">Resposta</label>
            <input type="text" name="ans" id="ans">
            <p id="dica"><?php echo $dados[2]['dica']?></p>
        </form>
    </section>
<?php 
$circulosPreenchidos = [true, false, false];
$valorTragetoria = 420;

include 'includes/rodape.php'
?>