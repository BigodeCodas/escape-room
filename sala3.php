<?php $dados = json_decode(file_get_contents('http://localhost:8080/algoritmos/escape-room/dados.php'), true) ?>

<?php include 'includes/cabecalho.php';?>

    <section id="quest">
        <p class="pergunta"><?php echo $dados[3]['pergunta']; ?></p>
    </section>

    <form>
        <label for="ans">Resposta</label>
        <input name="ans" id="ans" type="text">
        <p id="dica">Dica: <?php echo $dados[3]['dica']; ?></p>
    </form>

<?php include 'includes/rodape.php';?>