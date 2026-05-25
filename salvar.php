<?php

$produto = json_decode(file_get_contents("php://input"), true);

$arquivo = "dados.json";

$dados = [];

if(file_exists($arquivo)){

    $conteudo = file_get_contents($arquivo);

    $dados = json_decode($conteudo, true);

    if(!$dados){
        $dados = [];
    }
}

$dados[] = $produto;

file_put_contents(
    $arquivo,
    json_encode($dados, JSON_PRETTY_PRINT)
);

echo json_encode([
    "mensagem" => "Produto salvo"
]);

?>