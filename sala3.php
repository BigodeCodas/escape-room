<?php $dados = json_decode(file_get_contents('http://localhost:8080/Andre/escape-room/dados.php'), true) ?>

<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $salas[3]['titulo']; ?></title>
    <link rel="stylesheet" href="css/estilo.css">
</head>
<body>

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

</body>
</html>