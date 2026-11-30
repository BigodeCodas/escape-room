<?php $dados = json_decode(file_get_contents('http://localhost:8080/escape-room/dados.php'), true) ;

$sala = 3;

include 'includes/cabecalho.php';?>

    <section id="quest">
        <p class="pergunta henny-penny-regular" id="pergunta3"><?php echo $dados[3]['pergunta']; ?></p>
        <img src="http://localhost:8080/escape-room/img/preso-dentro-do-traje.png" alt="Preso dentro do traje" id="traje">
        <form id="form3">
            <div>
                <label for="ans" id="label3">Resposta</label>
                <input name="ans" id="ans" type="text">
            </div>
            <p id="dica">Dica: <?php echo $dados[3]['dica']; ?></p>
        </form>
    </section>

<?php
$circulosPreenchidos = [true, true, false];
$valorTragetoria = 715;

include 'includes/rodape.php';
?>