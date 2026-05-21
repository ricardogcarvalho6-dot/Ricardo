// ================= CADASTRAR TAREFA =================

const formCadastro = document.getElementById("cadastroTarefa");
const respostaEl = document.getElementById("respostaTarefa");

formCadastro.addEventListener("submit", async (event) => {

    event.preventDefault();

    try {

        const resposta = await fetch(
            "http://localhost:5014/Tarefa/cadastrarTarefa",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                credentials: "include",

                body: JSON.stringify({
                    descricao: document.getElementById("descricao").value,
                    status: document.getElementById("status").value
                })
            }
        );

        const mensagem = await resposta.text();

        respostaEl.innerText = mensagem;

        if (resposta.ok) {
            formCadastro.reset();
        }

    } catch (erro) {

        respostaEl.innerText = "Erro ao cadastrar tarefa";

        console.error(erro);

    }

});


// ================= ATUALIZAR TAREFA =================

const formAtualizar = document.getElementById("formAtualizarTarefa");

formAtualizar.addEventListener("submit", async (event) => {

    event.preventDefault();

    try {

        const idTarefa = document.getElementById("idTarefa").value;

        const resposta = await fetch(
            `http://localhost:5014/Tarefa/atualizarTarefa/${idTarefa}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                credentials: "include",

                body: JSON.stringify({
                    descricao: document.getElementById("descricaoAtualizar").value,
                    status: document.getElementById("statusAtualizar").value
                })
            }
        );

        const mensagem = await resposta.text();

        respostaEl.innerText = mensagem;

        if (resposta.ok) {
            formAtualizar.reset();
        }

    } catch (erro) {

        respostaEl.innerText = "Erro ao atualizar tarefa";

        console.error(erro);

    }

});


// ================= LOGOUT =================

const btnLogout = document.getElementById("Logout");

btnLogout.addEventListener("click", async () => {

    try {

        const resposta = await fetch(
            "http://localhost:5014/Cliente/logout",
            {
                method: "GET",
                credentials: "include"
            }
        );

        const mensagem = await resposta.text();

        respostaEl.innerText = mensagem;

        if (resposta.ok) {

            window.location.href = "login.html";

        }

    } catch (erro) {

        respostaEl.innerText = "Erro ao realizar logout";

        console.error(erro);

    }

});