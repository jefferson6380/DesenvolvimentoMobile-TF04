
document.addEventListener("DOMContentLoaded", async () => {

    let paginaAtual = 1;
    const listaUsuarios = 10;

    // Chamada de API
    async function buscarUsuarios() {
        const offset = (paginaAtual - 1) * listaUsuarios;
        const resposta = await fetch(`http://localhost:8080/api/users?limit=${listaUsuarios}&offset=${offset}`);
    
        const dadosUsuarios = await resposta.json();
        console.log("dados dos usuarios", dadosUsuarios.rows);

        // Renderizar a lista
        const containerUsers = document.getElementById("users");
        containerUsers.innerHTML = "";

        const ulElement = document.createElement("ul");
        containerUsers.appendChild(ulElement);

        ulElement.style.listStyleType = "none";

        for (let usuario of dadosUsuarios.rows) {
            const item = document.createElement("li");
            item.innerHTML = `<b>Nome</b>: ${usuario.name} <b>Email</b>: ${usuario.email}`;
            ulElement.appendChild(item);

            item.style.border = "1px solid black";
            item.style.marginBottom = "3px";
        }

        // Renderizar a paginação
        const totalPaginas = Math.ceil(dadosUsuarios.count / listaUsuarios);
        const paginationElement = document.getElementById("pagination");
        paginationElement.innerHTML = "";

        for (let i = 1; i <= totalPaginas; i++) {
            const li = document.createElement("li");
            const link = document.createElement("a");
            link.href = "#";
            link.textContent = i;

            if (i === paginaAtual) {
                link.style.fontWeight = "bold";
                link.style.textDecoration = "underline";
            }

            // Etapa 8: Clique nos links de página
            link.addEventListener("click", (e) => {
                e.preventDefault();
                paginaAtual = i;
                buscarUsuarios(); // Recarrega sem atualizar a página
            });

            li.appendChild(link);
            paginationElement.appendChild(li);
        }
    }

    buscarUsuarios();
});
