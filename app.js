let amigos = [];

function limparCampo() {
    input = document.querySelector('input')
    input.value = '';
}

function adicionarAmigo() {
    let input = document.getElementById('amigo');
    let nome = input.value.trim();

    if (!nome) {
        alert("Digite um nome válido!")
        return;

    }

    amigos.push(nome);
    atualizarAmigos()
    limparCampo()


}

function atualizarAmigos() {
    let mostra = document.getElementById("listaAmigos");
    mostra.innerHTML = ""

    amigos.forEach(amigo => {
        let li = document.createElement("li");
        li.textContent = amigo;
        mostra.appendChild(li);
    })
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Adicione pelo menos um nome!")
        return;
    }

    let indeceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indeceAleatorio];

    let sorteado = document.getElementById("resultado");
    sorteado.innerHTML = `<li> O amigo sorteado é: <strong>${amigoSorteado}</strong></li>`;

}





