import { livros } from "./livros.js";

//console.log(livros);

const setCreateCard = function(bibliotecaLivros){
    let divCardProdutos = document.getElementById('cardProdutos')

    bibliotecaLivros.books.forEach(function(itemLivro){
        //cria elementos no HTML
        let divCaixa_produto = document.createElement('div')
        let h2Caixa_titulo   = document.createElement('h2')
        let figureCaixa_imagem = document.createElement('figure')
        let imgProduto  = document.createElement('img')
        let divCaixa_texto  = document.createElement('div')
        let pTextoProduto  = document.createElement('p')
        let divComprar = document.createElement('div')

        //adiciona atributo ao elemento do HTML
        divCaixa_produto.setAttribute('class', 'caixa_produto')
        h2Caixa_titulo.setAttribute('class', 'caixa_titulo')
        figureCaixa_imagem.setAttribute('class', 'caixa_imagem')
        imgProduto.setAttribute('src', itemLivro.image)
        imgProduto.setAttribute('alt', 'Imagem de Livro')
        imgProduto.setAttribute('title', 'Livro de T.I')
        divCaixa_texto.setAttribute('class', 'caixa_texto')
        divComprar.setAttribute('class', 'comprar')
        

        //texto dos elementos no HTML
        h2Caixa_titulo.innerText = itemLivro.title
        pTextoProduto.innerText = itemLivro.subtitle
        divComprar.innerText = 'Comprar'

        //permite colocar um elemento no HMTL pertecendo a outro elemento (pai e filho)
        divCardProdutos.appendChild(divCaixa_produto)
        divCaixa_produto.appendChild(h2Caixa_titulo)
        divCaixa_produto.appendChild(figureCaixa_imagem)
        figureCaixa_imagem.appendChild(imgProduto)
        divCaixa_produto.appendChild(divCaixa_texto)
        divCaixa_texto.appendChild(pTextoProduto)
        divCaixa_produto.appendChild(divComprar)

    })
}

const getDadosLivrosAPI = async function(){
    let url = 'https://projeto-livraria-latx.onrender.com/v2/livraria/livro'

    let response = await fetch(url)

    let dados = await response.json()

    setCreateCard(dados)
}

window.addEventListener('load', function(){
    //setCreateCard(livros)
    getDadosLivrosAPI()
})
    
