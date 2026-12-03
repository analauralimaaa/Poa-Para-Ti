// Banco de dados com lugares REAIS em Porto Alegre + fotografias editoriais
const placesData = [
    {
        id: 1,
        name: "Peppo Cucina",
        category: "gastronomia",
        typeGroup: "restaurante",
        categoryLabel: "Alta Gastronomia Italiana",
        neighborhood: "Moinhos de Vento",
        address: "Rua Dona Laura, 161 - Moinhos de Vento, Porto Alegre",
        price: "$$$",
        priceDetail: "R$ 180 – R$ 320 por pessoa",
        hours: "Ter a Sáb: 11h30–15h e 19h–23h30 | Dom: 11h30–16h",
        when: "fim-de-semana",
        whenLabel: "Almoço ou Jantar Especial",
        isNew: false,
        image: "img/peppo-cucina.jpg",
        description: "Casarão clássico contemporâneo no coração do Moinhos de Vento. Ideal para almoços sofisticados após o salão ou jantares com as amigas.",
        reservation: "Reserva recomendada via Get In ou telefone (51) 3332-7777.",
        highlightTip: "Peça o Filetto ao molho de gorgonzola e harmonize com a carta de vinhos."
    },
    {
        id: 2,
        name: "Capincho",
        category: "gastronomia",
        typeGroup: "restaurante",
        categoryLabel: "Gastronomia Autoral",
        neighborhood: "Moinhos de Vento",
        address: "Praça Dr. Maurício Cardoso, 61 - Moinhos de Vento, Porto Alegre",
        price: "$$$",
        priceDetail: "R$ 220 – R$ 380 por pessoa",
        hours: "Ter a Sáb: 19h às 23h30",
        when: "fim-de-semana",
        whenLabel: "Sexta e Sábado à Noite",
        isNew: true,
        newBadge: "Destaque Gastronômico",
        image: "img/capincho.jpg",
        description: "Comandado pelo chef Marcelo Schambeck, reúne cozinha contemporânea autoral, coquetelaria refinada e atmosfera jovem e elegante.",
        reservation: "Reserva antecipada obrigatória pelo site oficial ou WhatsApp.",
        highlightTip: "Experiência perfeita para sair da rotina dos mesmos restaurantes."
    },
    {
        id: 3,
        name: "Le Bistrô Gourmet",
        category: "gastronomia",
        typeGroup: "restaurante",
        categoryLabel: "Cafeteria & Bistrô Arborizado",
        neighborhood: "Bela Vista",
        address: "Alameda Coelho Neto, 28 - Boa Vista / Bela Vista, Porto Alegre",
        price: "$$",
        priceDetail: "R$ 85 – R$ 160 por pessoa",
        hours: "Seg a Sáb: 11h30 às 22h",
        when: "semana",
        whenLabel: "Entre Aulas & Almoço",
        isNew: false,
        image: "img/le-bistro.jpg",
        description: "Jardim intimista e muito fotogênico pertinho do Bela Vista. Excelente para almoços leves entre a faculdade e os treinos.",
        reservation: "Atendimento por ordem de chegada ou reserva via Instagram @lebistrogourmet.",
        highlightTip: "Ótimo para brunch de sábado ou café da tarde tranquilo com as amigas."
    },
    {
        id: 4,
        name: "Agridoce Café",
        category: "gastronomia",
        typeGroup: "restaurante",
        categoryLabel: "Cafeteria Conceito",
        neighborhood: "Centro Histórico",
        address: "Rua Sarmento Leite, 1024 - Cidade Baixa / Centro, Porto Alegre",
        price: "$",
        priceDetail: "R$ 55 – R$ 95 por pessoa",
        hours: "Ter a Dom: 12h às 19h30",
        when: "fim-de-semana",
        whenLabel: "Programa Diferente",
        isNew: false,
        image: "img/agridoce-cafe.jpg",
        description: "Um refúgio cenográfico com decoração vintage europeia, tortas artesanais e chás especiais — foge completamente do circuito tradicional de shopping.",
        reservation: "Não aceita reservas; chegue por volta das 15h para evitar filas.",
        highlightTip: "Ambiente impecável para colocar o papo em dia e fazer registros para as redes."
    },
    {
        id: 5,
        name: "Fundação Iberê Camargo & Orla",
        category: "cultura",
        typeGroup: "passeio",
        categoryLabel: "Arte, Arquitetura & Passeio",
        neighborhood: "Centro Histórico",
        address: "Av. Padre Cacique, 2000 - Orla do Guaíba, Porto Alegre",
        price: "$",
        priceDetail: "Entrada gratuita (agendamento online)",
        hours: "Qui a Dom: 14h às 18h",
        when: "fim-de-semana",
        whenLabel: "Tarde Cultural",
        isNew: false,
        image: "img/ibere-camargo.jpg",
        description: "Arquitetura icônica de Álvaro Siza de frente para o Guaíba, com exposições de arte contemporânea e vista privilegiada.",
        reservation: "Agendamento gratuito pelo site iberecamargo.org.br.",
        highlightTip: "Combine a exposição com um café no bistrô do museu ao entardecer."
    },
    {
        id: 6,
        name: "Vila Roubadinhas (4º Distrito)",
        category: "festas",
        typeGroup: "passeio",
        categoryLabel: "Passeio ao Ar Livre & Drinks",
        neighborhood: "4º Distrito",
        address: "Rua Silva Só / Nova Milano - 4º Distrito, Porto Alegre",
        price: "$$",
        priceDetail: "R$ 110 – R$ 220 por pessoa",
        hours: "Qui a Dom: 17h às 01h",
        when: "evento-especial",
        whenLabel: "Sunset & Eventos Especiais",
        isNew: true,
        newBadge: "Novo Hotspot POA",
        image: "img/vila-roubadinhas.jpg",
        description: "Complexo criativo a céu aberto com vinhos selecionados, drinks autorais, música ao vivo e gastronomia descolada fora do eixo tradicional.",
        reservation: "Entrada gratuita em dias normais; ingressos via Sympla em festas temáticas.",
        highlightTip: "Vá no fim de tarde de sábado com as amigas para assistir ao pôr do sol."
    },
    {
        id: 7,
        name: "Grêmio Náutico União (Alto Petrópolis)",
        category: "esportes",
        typeGroup: "passeio",
        categoryLabel: "Tênis & Vida Social",
        neighborhood: "Bela Vista",
        address: "Av. João Obino, 300 - Petrópolis / Bela Vista, Porto Alegre",
        price: "$$$",
        priceDetail: "Clínicas, torneios e mensalidade de associado",
        hours: "Seg a Dom: 06h30 às 22h",
        when: "semana",
        whenLabel: "Rotina Esportiva",
        isNew: false,
        image: "img/gremio-nautico-uniao.jpg",
        description: "Referência máxima em tênis em Porto Alegre, a poucos minutos do Bela Vista, com quadras de saibro de alto padrão e torneios femininos.",
        reservation: "Agendamento de quadras e clínicas pelo app exclusivo de associados.",
        highlightTip: "Participe das clínicas de duplas nos sábados pela manhã."
    },
    {
        id: 8,
        name: "Xanadu Spa & Estética Avançada",
        category: "beleza",
        typeGroup: "passeio",
        categoryLabel: "Day Spa & Skincare",
        neighborhood: "Mont'Serrat",
        address: "Rua Anita Garibaldi - Mont'Serrat, Porto Alegre",
        price: "$$$",
        priceDetail: "R$ 240 – R$ 490 por sessão",
        hours: "Seg a Sáb: 09h às 20h",
        when: "semana",
        whenLabel: "Relaxamento & Bem-Estar",
        isNew: false,
        image: "img/xanadu-spa.jpg",
        description: "Ao lado do Bela Vista, oferece drenagem linfática método Renata França, limpeza de pele profunda e massagens relaxantes.",
        reservation: "Agendamento exclusivo via WhatsApp.",
        highlightTip: "Peça o protocolo de drenagem facial e corporal antes de viagens."
    },
    {
        id: 9,
        name: "300 Cosmo Dining Room",
        category: "festas",
        typeGroup: "restaurante",
        categoryLabel: "Jantar Nikkei & Nightlife",
        neighborhood: "Moinhos de Vento",
        address: "Rua Marquês do Pombal, 300 - Moinhos de Vento, Porto Alegre",
        price: "$$$",
        priceDetail: "R$ 250 – R$ 450 (Jantar + Drinks)",
        hours: "Qua a Sáb: 19h30 às 02h",
        when: "fim-de-semana",
        whenLabel: "Noite com as Amigas",
        isNew: false,
        image: "img/300-cosmo.jpg",
        description: "O ponto de encontro mais badalado de POA unindo gastronomia nikkei sofisticada, DJs residentes e público jovem elegante.",
        reservation: "Reserva de mesas via concierge no Instagram @300poa.",
        highlightTip: "Comece no jantar às 21h e aproveite o lounge."
    },
    {
        id: 10,
        name: "Hugo Beauty (Iguatemi / Nilo Peçanha)",
        category: "beleza",
        typeGroup: "passeio",
        categoryLabel: "Salão & Hair Spa",
        neighborhood: "Boa Vista",
        address: "Av. João Wallig, 1800 (Shopping Iguatemi) - Boa Vista, Porto Alegre",
        price: "$$$",
        priceDetail: "R$ 180 – R$ 650 (Tratamentos Kérastase)",
        hours: "Seg a Sáb: 10h às 22h",
        when: "semana",
        whenLabel: "Cuidados Semanais",
        isNew: false,
        image: "img/hugo-beauty.jpg",
        description: "Protocolos de terapia capilar importada, escova modelada impecável e manicure de luxo para manter a rotina semanal em dia.",
        reservation: "Agendamento via aplicativo Trinks ou WhatsApp.",
        highlightTip: "Experimente o ritual de nutrição profunda antes de eventos."
    },
    {
        id: 11,
        name: "Expansão Shopping Iguatemi (Luxury Wing)",
        category: "compras",
        typeGroup: "passeio",
        categoryLabel: "Moda, Joias & Perfumaria",
        neighborhood: "Boa Vista",
        address: "Av. João Wallig, 1800 - Boa Vista, Porto Alegre",
        price: "$$$",
        priceDetail: "Curadoria de marcas internacionais",
        hours: "Seg a Sáb: 10h às 22h | Dom: 14h às 20h",
        when: "semana",
        whenLabel: "Compras & Lançamentos",
        isNew: true,
        newBadge: "Novas Coleções",
        image: "img/iguatemi.jpg",
        description: "O endereço principal em POA para perfumaria importada, joalherias delicadas e moda contemporânea.",
        reservation: "Atendimento personalizado com hora marcada nas boutiques.",
        highlightTip: "Confira os lançamentos de fragrâncias nicho e skincare."
    },
    {
        id: 12,
        name: "Studio Velocity (Moinhos de Vento)",
        category: "esportes",
        typeGroup: "passeio",
        categoryLabel: "Boutique Fitness",
        neighborhood: "Moinhos de Vento",
        address: "Rua Padre Chagas - Moinhos de Vento, Porto Alegre",
        price: "$$",
        priceDetail: "R$ 75 – R$ 110 por aula avulsa / Pacotes",
        hours: "Seg a Sex: 06h30 às 21h | Sáb: 09h às 13h",
        when: "semana",
        whenLabel: "Treino Energizante",
        isNew: true,
        newBadge: "Tendência Wellness",
        image: "img/studio-velocity.jpg",
        description: "Estúdio boutique de bike indoor com iluminação imersiva, playlists exclusivas e estrutura de vestiário digna de spa.",
        reservation: "Reserva de bike diretamente pelo app Studio Velocity.",
        highlightTip: "Ótimo para variar a rotina entre a musculação e o pilates."
    }
];

// Interesses iniciais ativos da Catherine
let activeInterests = ["gastronomia", "cultura", "beleza"];

// Elementos do DOM
const interestPillsContainer = document.getElementById("interestPills");
const personalizedGrid = document.getElementById("personalizedGrid");
const restaurantsShowcaseGrid = document.getElementById("restaurantsShowcaseGrid");
const outingsShowcaseGrid = document.getElementById("outingsShowcaseGrid");
const novidadesGrid = document.getElementById("novidadesGrid");
const exploreGrid = document.getElementById("exploreGrid");
const resultsCount = document.getElementById("resultsCount");

// Filtros
const filterCategory = document.getElementById("filterCategory");
const filterNeighborhood = document.getElementById("filterNeighborhood");
const filterPrice = document.getElementById("filterPrice");
const filterDate = document.getElementById("filterDate");
const resetFiltersBtn = document.getElementById("resetFilters");

// Modal
const detailModal = document.getElementById("detailModal");
const modalContent = document.getElementById("modalContent");
const closeModalBtn = document.getElementById("closeModal");

// Template de Card Editorial com Fotografia
function createPlaceCard(place) {
    return `
        <article class="card">
            <div>
                <div class="card-image-box">
                    <img src="${place.image}" alt="${place.name}" loading="lazy">
                    <span class="card-price-badge">${place.price}</span>
                </div>
                <div class="card-top">
                    <span class="tag-category">${place.categoryLabel}</span>
                    <h3>${place.name}</h3>
                    <p class="card-location">📍 ${place.neighborhood}</p>
                    <p class="card-desc">${place.description}</p>
                    <ul class="card-info-list">
                        <li><strong>Horário:</strong> ${place.hours}</li>
                        <li><strong>Valores:</strong> ${place.priceDetail}</li>
                    </ul>
                </div>
            </div>
            <div class="card-footer">
                <button class="btn-card" onclick="openPlaceModal(${place.id})">Ver Endereço & Reservar</button>
            </div>
        </article>
    `;
}

// 1. Renderiza Recomendações Personalizadas
function renderPersonalized() {
    const filtered = placesData.filter(place => activeInterests.includes(place.category));

    if (filtered.length === 0) {
        personalizedGrid.innerHTML = `
            <p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 20px;">
                Selecione pelo menos um interesse acima para atualizar suas sugestões personalizadas.
            </p>
        `;
        return;
    }

    personalizedGrid.innerHTML = filtered.map(createPlaceCard).join("");
}

// 2. Renderiza a Vitrine Direta de Restaurantes & Passeios (sem precisar pesquisar)
function renderShowcase() {
    const restaurants = placesData.filter(place => place.typeGroup === "restaurante");
    const outings = placesData.filter(place => place.typeGroup === "passeio");

    restaurantsShowcaseGrid.innerHTML = restaurants.map(createPlaceCard).join("");
    outingsShowcaseGrid.innerHTML = outings.map(createPlaceCard).join("");
}

// 3. Renderiza Novidades e Inaugurações
function renderNovidades() {
    const novidades = placesData.filter(place => place.isNew);
    novidadesGrid.innerHTML = novidades.map(place => `
        <article class="novidade-card">
            <img src="${place.image}" alt="${place.name}" loading="lazy">
            <div class="novidade-body">
                <div>
                    <span class="novidade-badge">✦ ${place.newBadge}</span>
                    <h3>${place.name}</h3>
                    <p class="card-location">📍 ${place.neighborhood} • ${place.categoryLabel}</p>
                    <p>${place.description}</p>
                </div>
                <div>
                    <p style="font-size: 0.8rem; color: var(--burgundy); margin-bottom: 14px;">
                        <strong>Dica da Edição:</strong> ${place.highlightTip}
                    </p>
                    <button class="btn-card" onclick="openPlaceModal(${place.id})">Detalhes & Reserva</button>
                </div>
            </div>
        </article>
    `).join("");
}

// 4. Renderiza Guia Completo (carrega todas as opções imediatamente e permite filtrar)
function renderExplore() {
    const cat = filterCategory.value;
    const neigh = filterNeighborhood.value;
    const price = filterPrice.value;
    const date = filterDate.value;

    const filtered = placesData.filter(place => {
        const matchCat = cat === "todos" || place.category === cat;
        const matchNeigh = neigh === "todos" || place.neighborhood === neigh;
        const matchPrice = price === "todos" || place.price === price;
        const matchDate = date === "todos" || place.when === date;
        return matchCat && matchNeigh && matchPrice && matchDate;
    });

    resultsCount.textContent = `Exibindo ${filtered.length} ${filtered.length === 1 ? "experiência selecionada" : "experiências selecionadas"} em Porto Alegre`;

    if (filtered.length === 0) {
        exploreGrid.innerHTML = `
            <p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 30px;">
                Nenhuma experiência encontrada com essa combinação exata. Clique em "Mostrar Todos" para ver a edição completa.
            </p>
        `;
        return;
    }

    exploreGrid.innerHTML = filtered.map(createPlaceCard).join("");
}

// Interação nos botões de interesses personalizados
interestPillsContainer.addEventListener("click", (e) => {
    if (!e.target.classList.contains("pill")) return;

    const interest = e.target.getAttribute("data-interest");
    e.target.classList.toggle("active");

    if (activeInterests.includes(interest)) {
        activeInterests = activeInterests.filter(item => item !== interest);
    } else {
        activeInterests.push(interest);
    }

    renderPersonalized();
});

// Eventos nos filtros opcionais
[filterCategory, filterNeighborhood, filterPrice, filterDate].forEach(select => {
    select.addEventListener("change", renderExplore);
});

resetFiltersBtn.addEventListener("click", () => {
    filterCategory.value = "todos";
    filterNeighborhood.value = "todos";
    filterPrice.value = "todos";
    filterDate.value = "todos";
    renderExplore();
});

// Modal com foto, endereço, horário, valores e reserva
window.openPlaceModal = function(id) {
    const place = placesData.find(p => p.id === id);
    if (!place) return;

    modalContent.innerHTML = `
        <img src="${place.image}" alt="${place.name}" class="modal-photo">
        <span class="eyebrow">${place.categoryLabel} • ${place.neighborhood}</span>
        <h2 style="font-size: 2.3rem; margin-bottom: 10px;">${place.name}</h2>
        <p style="color: var(--text-muted); font-size: 0.92rem;">${place.description}</p>
        
        <ul class="modal-details-list">
            <li><strong>📍 Endereço:</strong> ${place.address}</li>
            <li><strong>🕒 Funcionamento:</strong> ${place.hours}</li>
            <li><strong>💳 Valores Estimados:</strong> ${place.priceDetail} (${place.price})</li>
            <li><strong>📅 Melhor Momento:</strong> ${place.whenLabel}</li>
            <li><strong>📲 Como Reservar:</strong> ${place.reservation}</li>
        </ul>

        <div style="background: rgba(197, 143, 145, 0.2); padding: 14px; border-radius: 4px; margin-bottom: 20px; font-size: 0.85rem;">
            <strong style="color: var(--burgundy);">✨ Nota Editorial:</strong> ${place.highlightTip}
        </div>

        <button class="btn-primary" style="width: 100%;" onclick="closePlaceModal()">Fechar Detalhes</button>
    `;

    detailModal.classList.add("open");
};

window.closePlaceModal = function() {
    detailModal.classList.remove("open");
};

closeModalBtn.addEventListener("click", closePlaceModal);
detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) closePlaceModal();
});

// Carrega todas as seções imediatamente ao abrir o site
renderPersonalized();
renderShowcase();
renderNovidades();
renderExplore();