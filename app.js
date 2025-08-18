let amigos = [];

function limparCampo(){
    amigos = document.querySelector('input')
    amigos.value= '';
}

function adicionarAmigo(){
    let input = document.getElementById('amigo');
    let nome = input.value.trim();

    if (!nome) {
        alert("Digite um nome válido!")
        return;

    }

    amigos.push(nome);

    limparCampo();

}

function listaAmigos(){
    amigos = document.getElementById('listaAmigos');
    amigos.innerHTML

}

