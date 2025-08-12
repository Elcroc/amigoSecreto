let listaDeAmigos = [];

function adicionarAmigo() {
    let nomeAmigo = document.querySelector('input').value;
    if (nomeAmigo === '') {
        alert('Não há nome a ser inserido no sorteio.');
    } else {
        listaDeAmigos.push(nomeAmigo);
        limparCampo();
        atualizarLista(); 
    }
}

function atualizarLista() {
    let listaAtualizada = document.getElementById("listaAmigos");
    listaAtualizada.innerHTML = ""; // Limpa a lista antes de preenchê-la
    for (let i = 0; i < listaDeAmigos.length; i++) {
        let itemLista = document.createElement("li");
        itemLista.textContent = listaDeAmigos[i];
        listaAtualizada.appendChild(itemLista);
    }
}

// Esta função sorteia UM amigo da lista e o REMOVE dela.
function sortearAmigo(amigos) {
    if (amigos.length === 0) {
        return alert('Nenhum nome inserido !'); // Retorna nulo se a lista estiver vazia
    }
    
    // Sorteia um índice aleatório
    const indiceSorteado = Math.floor(Math.random() * amigos.length);
    
    // Usa splice para remover o amigo da lista e retornar o item removido
    // [0] é usado para pegar o valor dentro do array retornado por splice
    const amigoEscolhido = amigos.splice(indiceSorteado, 1)[0];
    
    // Retorna o amigo que foi removido
    return amigoEscolhido;
}

function sortearListaDeAmigo() {
    if (listaDeAmigos.length === 0) {
        alert('Adicione pelo menos um amigo para o sorteio!');
        return;
    }
    
    // Chama a função sortearAmigo e passa a listaDeAmigos como parâmetro
    const amigoSorteado = sortearAmigo(listaDeAmigos);
    
    // Exibe o resultado e a lista atualizada
    document.getElementById("resultado").innerHTML = `<p>Amigo sorteado: <strong>${amigoSorteado}</strong></p>`;
    
    // Atualiza a lista na tela para refletir a remoção do amigo
    atualizarLista();
}

function limparCampo() {
    document.querySelector('input').value = '';
    document.querySelector('input').focus();
}

