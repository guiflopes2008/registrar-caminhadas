const apiURL = "http://localhost:3000/atividades";
const form = document.getElementById("atividadeForm");
const lista = document.getElementById("listaAtividades");

// LISTAR ATIVIDADES NA TELA
async function carregarAtividades() {
    lista.innerHTML = "<p>Carregando...</p>";

    const resposta = await fetch(apiURL);
    const atividades = await resposta.json();

    lista.innerHTML = "";

    atividades.forEach(a => {
        const card = document.createElement("div");
        card.classList.add("card-item");

        card.innerHTML = `
            <div class="atividade-card">
                <strong>${a.tipo}</strong><br>
                <p><b>Distância:</b> ${a.distancia} m</p>
                <p><b>Duração:</b> ${a.duracao} min</p>
                <p><b>Calorias:</b> ${a.calorias}</p>
            </div>
        `;

        lista.appendChild(card);
    });
}

// ENVIAR NOVA ATIVIDADE
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const tipo = document.getElementById("tipo").value;
    const distancia = document.getElementById("distancia").value;
    const duracao = document.getElementById("duracao").value;
    const calorias = document.getElementById("calorias").value;

    const atividade = { tipo, distancia, duracao, calorias };

    await fetch(apiURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(atividade)
    });

    form.reset();

    // Atualiza a lista automaticamente
    carregarAtividades();
});

// Carregar ao abrir a página
carregarAtividades();
