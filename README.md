# Escape from the man in the suit
## História:

Nos anos 50, após o término da Segunda Guerra Mundial, a gravadora Toho o contrata como funcionário para participar das gravações de Godzilla. No estúdio, porém, o personagem é interpretado por um homem vestido em uma fantasia do monstro que, ao longo do tempo, fica obcecado com a veste e, após uma exposição à radiação, se funde ao traje. Fuja do estúdio abandonado antes que essa aberração biológica o ache.

## Componentes do grupo:
- André 
     - Responsável pelo repositório
    - Responsável pelo desenvolvimento da sala 3
- Guilherme Borges
    - Roteirista da história
    - Responsável pelo desenvolvimento da sala 2
- Kauã
    - Diretor de arte do projeto
    - Responsável pelo desenvolvimento da sala 4
- Willian
    - Responsável pelos testes e feedback dos erros
    - Responsável pelo desenvolvimento da sala 1

## Tipos de sala:
#### Tipo 1:
Resposta simples em um form, porém é necessária tradução em japonês para obter a pergunta e a resposta.

#### Tipo 2:
Resposta simples em um form, porém é necessário modificar o brilho da imagem.

#### Tipo 3:
Resposta simples em um form, porém é necessária a decodificação de um fragmento de texto em base 64.

#### Tipo 4:
Combinação correta de uma sequência, sendo true ou false os dois únicos valores possíveis.

## Tópicos de pesquisa:
#### Codificação em base 64
1. O que faz?

    É um tipo de codificação levemente desconhecido, onde as únicas alterações são agrupar, preencher e devolver os bytes traduzidos com base na tabela base64.

2. Arquivo utilizado

    [dados.php](http://localhost:8080/escape-room/dados.php) 

3. Onde foi aprendido?

    [DEV Community](https://dev.to/wrongbyte/como-funciona-a-codificacao-em-base64-2njd)\
    [Base64 Encode](https://www.base64encode.org/pt/)

#### Set Interval
1. O que faz?

    Executa uma função ou pedaço de código a cada intervalo definido, parando somente se o ID for armazenado e colocado no ClearInterval()

2. Arquivo utilizado

    [base.js](http://localhost:8080/escape-room/base.js) 

3. Onde foi aprendido?

    [W3Schools](https://www.w3schools.com/jsref/met_win_setinterval.asp)

#### Trim()
1. O que faz?

    Deleta todos os espaços em branco de uma string. Útil para aceitar várias variações de uma resposta em uma validação de input.

2. Arquivo utilizado

    [sala3.js](http://localhost:8080/escape-room/sala3.js) 

3. Onde foi aprendido?

    [W3Schools](https://www.w3schools.com/jsref/jsref_trim_string.asp)

## Estrutura do projeto
```
escape-room/
├── index.php
├── sala1.php
├── sala2.php
├── sala3.php
├── final.php
├── dados.php (array com as informações das salas)
├── includes/
│ ├── cabecalho.php
│ └── rodape.php
├── css/
│ └── estilo.css
├── js/ (um arquivo por sala que usa JavaScript)
├── img/
└── README.md
```
# NOTA FINAL DO PROJETO (dada pelo professor): {{{nota aqui}}}/5