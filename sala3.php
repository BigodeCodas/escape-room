<?php require 'dados.php'; ?>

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
        <p>Precisa de uma ajuda?</p>
        <button type="button" id="dica">Clique aqui para ganhar uma dica</button>
    </form>

<?php include 'includes/rodape.php';?>

</body>
</html>