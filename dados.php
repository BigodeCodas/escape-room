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
        "pergunta" => "O que me deixou assim?!",
        "dica" => "Ondas Com Alta Energia",
        "resposta" => "radiação",
    ],
    4 => [
        "titulo" => "O Estacionamento",
        "pergunta" => "",
        "dica" => "",
        "resposta" => "",
    ],
];

echo json_encode($salas);