const livros = require('./listaLivros');
const maiorValor = require('./menorValor');

for (let atual = 0; atual < livros.length - 1; atual++) {
    let maior = maiorValor(livros, atual);

    let livroAtual = livros[atual];
    console.log('Posição atual', atual);
    console.log('Livro atual', livros[atual]);
    let livroMaiorPreco = livros[maior];
    console.log('Livro maior preço', livros[maior]);

    livros[atual] = livroMaiorPreco;
    livros[maior] = livroAtual;
}

console.log(livros);