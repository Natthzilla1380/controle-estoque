<?php

$dadosRecebidos = json_decode(
    file_get_contents("php://input"),
    true
);

$index = $dadosRecebidos["index"];

$arquivo = "dados.json";

$dados = json_decode(
    file_get_contents($arquivo),
    true
);

array_splice($dados, $index, 1);

file_put_contents(
    $arquivo,
    json_encode($dados, JSON_PRETTY_PRINT)
);

echo json_encode([
    "mensagem" => "Produto removido"
]);

?>