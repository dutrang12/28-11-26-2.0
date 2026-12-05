let cliques = 0;

var botao = document.querySelector(".clicador");
var contador = document.querySelector("#contador");

function adicionarClique() {
    cliques = cliques + 1;

    contador.innerHTML = cliques;
}