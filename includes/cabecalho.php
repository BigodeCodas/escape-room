<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo "sala $sala"?></title>
    <link rel="stylesheet" href="//localhost:8080/escape-room/css/estilo.css">
    <!--Pegar fontes novas-->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Henny+Penny&display=swap" rel="stylesheet">
    <script src="//localhost:8080/escape-room/js/base.js" defer></script>
    <script src="//localhost:8080/escape-room/js/sala1.js" defer></script>
    <script src="//localhost:8080/escape-room/js/sala2.js" defer></script>
    <script src="//localhost:8080/escape-room/js/sala3.js" defer></script>
    <script src="//localhost:8080/escape-room/js/sala4.js" defer></script>
</head>
<body>
    <!--Kauã-->
    <header>
        <span id="nomeFase"><?php echo $dados[$sala]['titulo']?></span>
        <progress id="timerBarra" max="300" value="300"></progress>
    </header>
    <main>
        <div id="timer-fim-tempo">
            <h1 id="fim-tempo" class="henny-penny-regular"></h1>
        </div>
