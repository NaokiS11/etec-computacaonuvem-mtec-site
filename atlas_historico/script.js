
// ======================================================
// 1. DADOS DOS VEÍCULOS
// ======================================================

const records = [
    // ESTADOS UNIDOS
    {
        id: 1,
        country: "usa",
        title: "M4A3E8 Sherman",
        type: "Tanque",
        period: "1944–1945",
        origin: "Estados Unidos",
        status: "Produção em série",
        summary: "Tanque médio conhecido pela mobilidade e pela ampla utilização pelas forças norte-americanas.",
        image: "../m4a3e8.jpg",
        stats: [4, 3, 4]
    },
    {
        id: 2,
        country: "usa",
        title: "M18 Hellcat",
        type: "Tanque",
        period: "1944–1945",
        origin: "Estados Unidos",
        status: "Produção em série",
        summary: "Caçatanques leve projetado para alta mobilidade. Foi empregado em combate na fase final da guerra.",
        image: "../hellcat.jpg",
        stats: [2, 2, 5]
    },
    {
        id: 3,
        country: "usa",
        title: "M26 Pershing",
        type: "Tanque",
        period: "1945",
        origin: "Estados Unidos",
        status: "Produção limitada durante a guerra",
        summary: "Tanque pesado que chegou à Europa no final do conflito e representou uma evolução dos blindados norte-americanos.",
        image: "../m26.jpg",
        stats: [4, 4, 3]
    },
    {
        id: 4,
        country: "usa",
        title: "P-51D Mustang",
        type: "Caça",
        period: "1944–1945",
        origin: "Estados Unidos",
        status: "Produção em série",
        summary: "Caça de longo alcance utilizado para escolta e superioridade aérea, também empregado em missões de ataque ao solo.",
        image: "../P-51-30.webp",
        stats: [2, 4, 5]
    },
    {
        id: 5,
        country: "usa",
        title: "B-17 Flying Fortress",
        type: "Bombardeiro",
        period: "1938–1945",
        origin: "Estados Unidos",
        status: "Produção em série",
        summary: "Bombardeiro pesado empregado em campanhas estratégicas, conhecido por sua estrutura robusta e grande alcance.",
        image: "../b-17.jpg",
        stats: [3, 5, 2]
    },

    // UNIÃO SOVIÉTICA
    {
        id: 6,
        country: "ussr",
        title: "T-34-85",
        type: "Tanque",
        period: "1944–1945",
        origin: "União Soviética",
        status: "Produção em série",
        summary: "Versão modernizada do T-34, com torre redesenhada. Tornou-se um dos principais tanques soviéticos no fim da guerra.",
        image: "../t-34.jpg",
        stats: [4, 4, 4]
    },
    {
        id: 7,
        country: "ussr",
        title: "IS-2",
        type: "Tanque",
        period: "1944–1945",
        origin: "União Soviética",
        status: "Produção em série",
        summary: "Tanque pesado desenvolvido para enfrentar fortificações e blindados pesados durante o avanço soviético.",
        image: "../is-2.jpg",
        stats: [5, 5, 2]
    },
    {
        id: 8,
        country: "ussr",
        title: "SU-100",
        type: "Tanque",
        period: "1944–1945",
        origin: "União Soviética",
        status: "Produção em série",
        summary: "Veículo de combate baseado no chassi do T-34, desenvolvido como caça-tanques e introduzido no fim do conflito.",
        image: "../su_100.webp",
        stats: [3, 5, 3]
    },
    {
        id: 9,
        country: "ussr",
        title: "Yak-3",
        type: "Caça",
        period: "1944–1945",
        origin: "União Soviética",
        status: "Produção em série",
        summary: "Caça leve e ágil que entrou em serviço em 1944 e foi utilizado principalmente na frente oriental.",
        image: "../Yak3.jpg",
        stats: [2, 3, 5]
    },
    {
        id: 10,
        country: "ussr",
        title: "Il-2 Sturmovik",
        type: "Caça-bombardeiro",
        period: "1941–1945",
        origin: "União Soviética",
        status: "Produção em série",
        summary: "Aeronave de ataque ao solo amplamente utilizada pela aviação soviética durante toda a guerra.",
        image: "../il2.jpg",
        stats: [4, 4, 3]
    },

    // ALEMANHA
    {
        id: 11,
        country: "germany",
        title: "Panzer IV Ausf. H",
        type: "Tanque",
        period: "1943–1945",
        origin: "Alemanha",
        status: "Produção em série",
        summary: "Uma das versões finais mais produzidas do Panzer IV, empregado em diversas frentes de combate.",
        image: "../pz.jpg",
        stats: [3, 4, 3]
    },
    {
        id: 12,
        country: "germany",
        title: "Tiger I",
        type: "Tanque",
        period: "1942–1945",
        origin: "Alemanha",
        status: "Produção em série",
        summary: "Tanque pesado alemão que ganhou notoriedade pela proteção e pelo papel em diferentes teatros de operações.",
        image: "../tiga.jpg",
        stats: [5, 5, 2]
    },
    {
        id: 13,
        country: "germany",
        title: "Panther Ausf. G",
        type: "Tanque",
        period: "1944–1945",
        origin: "Alemanha",
        status: "Produção em série",
        summary: "Versão tardia do Panther, um tanque médio projetado com foco em equilíbrio entre proteção, mobilidade e capacidade de combate.",
        image: "../panthera.jpg",
        stats: [4, 4, 3]
    },
    {
        id: 14,
        country: "germany",
        title: "Bf 109 G-6",
        type: "Caça",
        period: "1943–1945",
        origin: "Alemanha",
        status: "Produção em série",
        summary: "Uma das versões mais produzidas do caça Bf 109, utilizado pela Luftwaffe em várias frentes.",
        image: "../bf.jpg",
        stats: [2, 4, 5]
    },
    {
        id: 15,
        country: "germany",
        title: "Fw 190 A-8",
        type: "Caça",
        period: "1944–1945",
        origin: "Alemanha",
        status: "Produção em série",
        summary: "Versão tardia do caça Fw 190 A, utilizada em missões de interceptação e defesa aérea.",
        image: "../fw.jpg",
        stats: [3, 4, 4]
    }
];


// ======================================================
// 2. CONFIGURAÇÕES INICIAIS
// ======================================================

// Nomes dos países.

const names = {
    usa: "Estados Unidos",
    ussr: "União Soviética",
    germany: "Alemanha"
};

// País selecionado inicialmente.

let selectedCountry = "usa";

// Elementos principais do HTML.

const grid = document.querySelector("#vehicle-grid");
const dialog = document.querySelector("#vehicle-dialog");

// Nomes das características exibidas nas estatísticas.

const statNames = [
    "Proteção",
    "Poder de combate",
    "Mobilidade"
];


// ======================================================
// 3. FUNÇÃO RENDER
// Responsável por exibir e filtrar os cartões.
// ======================================================

function render() {

    // Obtém o texto da pesquisa e a categoria selecionada.

    const query = document
        .querySelector("#search")
        .value
        .trim()
        .toLocaleLowerCase("pt-BR");

    const type = document.querySelector("#type-filter").value;


    // Filtra os veículos de acordo com o país, categoria e pesquisa.

    const visible = records.filter(v =>

        v.country === selectedCountry &&

        (type === "all" || v.type === type) &&

        `${v.title} ${v.period} ${v.type} ${v.summary}`
            .toLocaleLowerCase("pt-BR")
            .includes(query)

    );


    // Atualiza o título da coleção.

    document.querySelector("#collection-title").textContent =
        names[selectedCountry];


    // Atualiza o identificador da coleção.

    document.querySelector("#collection-eyebrow").textContent =
        `COLEÇÃO · ${selectedCountry.toUpperCase()}`;


    // Atualiza a quantidade de veículos encontrados.

    document.querySelector("#vehicle-count").textContent =
        `${String(visible.length).padStart(2, "0")} VEÍCULOS`;


    // Exibe a mensagem de lista vazia quando necessário.

    document.querySelector("#empty-state").hidden =
        visible.length !== 0;


    // Cria os cartões dos veículos.

    grid.innerHTML = visible.map(v => `

        <article
            class="vehicle-card"
            tabindex="0"
            role="button"
            data-id="${v.id}"
        >

            <div class="vehicle-art">

                <img
                    src="${v.image}"
                    alt="${v.title}"
                    loading="lazy"
                    onerror="
                        this.parentElement.classList.add('no-photo');
                        this.remove();
                    "
                >

                <span class="photo-label">
                    FOTOGRAFIA HISTÓRICA
                </span>

            </div>

            <div class="vehicle-info">

                <h3>${v.title}</h3>

                <div class="vehicle-meta">
                    <span>${v.type}</span>
                    <span>${v.period}</span>
                </div>

                <p>${v.summary}</p>

                <span class="status">
                    ${v.status}
                </span>

            </div>

        </article>

    `).join("");


    // Adiciona os eventos de clique e teclado aos cartões.

    grid.querySelectorAll(".vehicle-card").forEach(card => {

        // Função responsável por abrir os detalhes.

        const open = () => showRecord(+card.dataset.id);

        card.addEventListener("click", open);

        // Permite abrir o cartão usando Enter ou Espaço.

        card.addEventListener("keydown", e => {

            if (e.key === "Enter" || e.key === " ") {

                e.preventDefault();
                open();

            }

        });

    });

}


// ======================================================
// 4. FUNÇÃO SHOWRECORD
// Exibe as informações completas de um veículo.
// ======================================================

function showRecord(id) {

    // Procura o veículo pelo ID.

    const v = records.find(x => x.id === id);

    // Interrompe a função caso o ID não exista.

    if (!v) return;


    // Atualiza as informações textuais da janela.

    document.querySelector("#dialog-country").textContent =
        `COLEÇÃO · ${v.country.toUpperCase()}`;

    document.querySelector("#dialog-title").textContent =
        v.title;

    document.querySelector("#dialog-summary").textContent =
        v.summary;

    document.querySelector("#dialog-period").textContent =
        v.period;

    document.querySelector("#dialog-type").textContent =
        v.type;

    document.querySelector("#dialog-origin").textContent =
        v.origin;

    document.querySelector("#dialog-status").textContent =
        v.status;


    // Atualiza a imagem do veículo.

    const img = document.querySelector("#dialog-image");

    img.src = v.image;
    img.alt = v.title;

    img.onerror = () => {
        img.style.display = "none";
    };


    // Cria as linhas das estatísticas.

    document.querySelector("#dialog-stats").innerHTML =
        v.stats.map((n, i) => `

            <div class="stat-row">

                <span>${statNames[i]}</span>

                <div class="stat-track">
                    ${"<i></i>".repeat(5)}
                </div>

                <strong>${n}/5</strong>

            </div>

        `).join("");


    // Preenche as barras das estatísticas.

    document.querySelectorAll(".stat-row").forEach((el, i) => {

        el.querySelectorAll("i").forEach((bar, j) => {

            if (j < v.stats[i]) {
                bar.classList.add("filled");
            }

        });

    });


    // Abre a janela de detalhes.

    dialog.showModal();

}


// ======================================================
// 5. EVENTOS DOS BOTÕES DOS PAÍSES
// ======================================================

document.querySelectorAll(".nation-card").forEach(b => {

    b.addEventListener("click", () => {

        // Remove a classe ativa dos outros botões.

        document.querySelectorAll(".nation-card").forEach(x => {
            x.classList.remove("active");
        });

        // Ativa o botão selecionado.

        b.classList.add("active");

        // Atualiza o país selecionado.

        selectedCountry = b.dataset.country;

        // Limpa a pesquisa e restaura o filtro.

        document.querySelector("#search").value = "";
        document.querySelector("#type-filter").value = "all";

        // Atualiza os cartões.

        render();

        // Desloca a página até a coleção.

        document.querySelector("#colecao").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ======================================================
// 6. EVENTOS DA PESQUISA E DO FILTRO
// ======================================================

// Atualiza os resultados enquanto o usuário digita.

document.querySelector("#search").addEventListener("input", render);

// Atualiza os resultados quando a categoria muda.

document.querySelector("#type-filter").addEventListener("change", render);


// ======================================================
// 7. EVENTOS DA JANELA DE DETALHES
// ======================================================

// Fecha a janela pelo botão de fechar.

document.querySelector("#close-dialog").addEventListener("click", () => {
    dialog.close();
});

// Fecha a janela quando o usuário clica fora dela.

dialog.addEventListener("click", e => {

    if (e.target === dialog) {
        dialog.close();
    }

});


// ======================================================
// 8. INICIALIZAÇÃO
// ======================================================

// Executa a função render ao carregar o JavaScript.

render();
