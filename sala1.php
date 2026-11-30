<?php
$dados = json_decode(file_get_contents('http://localhost:8080/escape-room/dados.php'), true);

$sala = 1;

include 'includes/cabecalho.php'?>
    <img src="img\fantasia_godzilla.png" alt="Monstro no corredor" width="auto" height="auto">
    <section id="quest">
        <p class="pergunta"><?php echo $dados[1]['pergunta'] ?></p>
        <form id="form2">
            <label for="ans">Resposta</label>
            <input type="text" name="ans" id="ans">
            <p id="dica"><?php echo $dados[1]['dica']?></p>
        </form>
    </section>
<?php 
$circulosPreenchidos = [true, false, false];
$valorTragetoria = 420;

include 'includes/rodape.php'
?>