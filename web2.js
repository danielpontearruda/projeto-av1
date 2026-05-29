const API_URL = "https://technoworks.com.br/easy";

let itemSelecionado = "";


// ==========================
// SALVAR
// ==========================

function salvar(){

    let ra = document.getElementById("ra").value;
    let nome = document.getElementById("nome").value;
    let telefone = document.getElementById("telefone").value;
    let endereco = document.getElementById("endereco").value;

    if(!ra || !nome || !telefone || !endereco){

        atualizarStatus("Preencha todos os campos.");
        return;

    }

    let url = `${API_URL}/post/${ra}?nome=${nome}&telefone=${telefone}&endereco=${endereco}`;

    fetch(url)

    .then(response => response.json())

    .then(data => {

        atualizarStatus("Dados salvos com sucesso!");

        limparCampos();

        listar();

    })

    .catch(error => {

        console.log(error);

        atualizarStatus("Erro ao salvar.");

    });

}


// ==========================
// LISTAR
// ==========================

function listar(){

    let ra = document.getElementById("ra").value;

    if(!ra){

        atualizarStatus("Digite o RA.");
        return;

    }

    let url = `${API_URL}/get/${ra}`;

    fetch(url)

    .then(response => response.json())

    .then(data => {

        let tabela = document.getElementById("tabela");

        tabela.innerHTML = "";

        data.dados.forEach(item => {

            tabela.innerHTML += `

                <tr onclick="selecionarItem(
                    '${item.id}',
                    '${item.nome || ""}',
                    '${item.telefone || ""}',
                    '${item.endereco || ""}'
                )">

                    <td>${item.nome || ""}</td>
                    <td>${item.telefone || ""}</td>
                    <td>${item.endereco || ""}</td>

                </tr>

            `;

        });

        atualizarStatus("Dados carregados.");

    })

    .catch(error => {

        console.log(error);

        atualizarStatus("Erro ao listar.");

    });

}


// ==========================
// SELECIONAR ITEM
// ==========================

function selecionarItem(id,nome,telefone,endereco){

    itemSelecionado = id;

    document.getElementById("nome").value = nome;
    document.getElementById("telefone").value = telefone;
    document.getElementById("endereco").value = endereco;

    atualizarStatus("Item selecionado para atualização.");

}


// ==========================
// ATUALIZAR
// ==========================

function atualizar(){

    let ra = document.getElementById("ra").value;
    let nome = document.getElementById("nome").value;
    let telefone = document.getElementById("telefone").value;
    let endereco = document.getElementById("endereco").value;

    if(itemSelecionado == ""){

        atualizarStatus("Selecione um item na tabela.");
        return;

    }

    let url = `${API_URL}/patch/${ra}/${itemSelecionado}?nome=${nome}&telefone=${telefone}&endereco=${endereco}`;

    fetch(url)

    .then(response => response.json())

    .then(data => {

        atualizarStatus("Item atualizado com sucesso!");

        listar();

    })

    .catch(error => {

        console.log(error);

        atualizarStatus("Erro ao atualizar.");

    });

}


// ==========================
// DELETAR
// ==========================

function deletar(){

    let ra = document.getElementById("ra").value;

    if(!ra){

        atualizarStatus("Digite o RA.");
        return;

    }

    let url = `${API_URL}/delete/${ra}`;

    fetch(url)

    .then(response => response.json())

    .then(data => {

        atualizarStatus("Todos os dados foram deletados.");

        document.getElementById("tabela").innerHTML = "";

    })

    .catch(error => {

        console.log(error);

        atualizarStatus("Erro ao deletar.");

    });

}


// ==========================
// STATUS
// ==========================

function atualizarStatus(msg){

    document.getElementById("status").innerText = msg;

}


// ==========================
// LIMPAR CAMPOS
// ==========================

function limparCampos(){

    document.getElementById("nome").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("endereco").value = "";

}