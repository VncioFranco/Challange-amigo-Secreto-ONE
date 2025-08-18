let amigos = [];

function limparCampo() {
    input = document.querySelector('input')
    input.value = '';
}

function adicionarAmigo() {
   const input = document.getElementById('amigo');
    const nome = input.value.trim();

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
        const li = document.createElement("li");
        li.textContent = amigo;
        mostra.appendChild(li);
    })
    }





