<?php

header('Content-Type: application/json');

$salas = [
    1 => [
        "titulo" => "O Estúdio",
        "pergunta" => "Quem é esse monstro?",
        "dica" => "Nome em japonês",
        "resposta" => "gojira",
    ],
    2 => [
        "titulo" => "O Corredor",
        "pergunta" => "Mensagem: ",
        "dica" => "O que você procura está na escuridão.",
        "resposta" => "atomic",
    ],
    3 => [
        "titulo" => "Preenchimento",
        "pergunta" => "Estou UHJlc28K",
        "dica" => "Toho Studios, Central Base (1964)",
        "resposta" => "preso",
    ],
    4 => [
        "titulo" => "O Estacionamento",
        "pergunta" => "",
        "dica" => "",
        "resposta" => "",
    ],
];

echo json_encode($salas);