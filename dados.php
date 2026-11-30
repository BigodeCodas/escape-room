<?php

header('Content-Type: application/json');

$salas =  
[
    1 => [
        "titulo" => "O Estúdio",
        "pergunta" => "この怪物は一体誰だ?",
        "dica" => "Nome em japonês",
        "resposta" => "gojira",
    ],
    2 => [
        "titulo" => "O Corredor",
        "pergunta" => "O QUE ME DEIXOU ASSIM?",
        "dica" => "O que você procura está na escuridão.",
        "resposta" => "atomic",
    ],
    3 => [
        "titulo" => "Preenchimento",
        "pergunta" => "Estou UHJlc28K",
        "dica" => "Toho Studios, Central [Base 19_64_]",
        "resposta" => "preso",
    ],
    4 => [
        "titulo" => "O Estacionamento",
        "pergunta" => "Liberdade...?",
        "dica" => "Eu tinha -uma- familia, agora não tenho -nada-, sem emprego, sem dinheiro, -nada-, Gojira é o -unico- que me conforta.",
        "resposta" => [true, false, false, true],
    ],
];

echo json_encode($salas);