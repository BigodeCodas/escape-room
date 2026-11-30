<?php
$dados = json_decode(file_get_contents('http://localhost:8080/escape-room/dados.php'), true);

$sala = 1;

include 'includes/cabecalho.php'?>
    
    <section id="quest">
        <p class="pergunta"><?php echo $dados[1]['pergunta'] ?></p>        
        <img src="img\fantasia_godzilla.png" alt="Monstro no corredor" width="450" height="auto">
        <form id="form2">
            <label for="ans">Resposta</label>
            <input type="text" name="ans" id="ans">
            <p id="dica"><?php echo $dados[1]['dica']?></p>
        </form>
    </section>
<?php 
$circulosPreenchidos = [true, false, false];
$valorTragetoria = 142;

include 'includes/rodape.php'
?>