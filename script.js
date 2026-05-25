const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0
});

const defaultListings = [
  {
    id: "l1",
    title: "Quarto mobiliado perto do metro",
    city: "Sao Paulo",
    neighborhood: "Pinheiros",
    type: "Quarto individual",
    price: 1850,
    condo: 320,
    iptu: 90,
    bedrooms: 3,
    bathrooms: 2,
    match: 92,
    x: 58,
    y: 42,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    description: "Apartamento claro, silencioso e com boa area de trabalho. A casa tem rotina tranquila durante a semana e encontros leves aos finais de semana.",
    rules: "Nao fumantes, visitas combinadas, limpeza semanal compartilhada.",
    features: ["pets", "furnished", "internet", "nonSmoking"]
  },
  {
    id: "l2",
    title: "Suite em ap compartilhado com varanda",
    city: "Rio de Janeiro",
    neighborhood: "Botafogo",
    type: "Quarto individual",
    price: 2400,
    condo: 410,
    iptu: 130,
    bedrooms: 2,
    bathrooms: 2,
    match: 86,
    x: 42,
    y: 61,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    description: "Suite arejada em apartamento perto de servicos, praia e transporte. Ideal para quem valoriza privacidade e convivencia madura.",
    rules: "Pet pequeno permitido, sem festas, contas divididas por consumo.",
    features: ["pets", "furnished", "internet"]
  },
  {
    id: "l3",
    title: "Republica organizada para estudantes",
    city: "Belo Horizonte",
    neighborhood: "Savassi",
    type: "Republica",
    price: 980,
    condo: 180,
    iptu: 0,
    bedrooms: 5,
    bathrooms: 3,
    match: 74,
    x: 66,
    y: 69,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    description: "Casa compartilhada com quartos individuais e areas comuns amplas. Ambiente social, organizado e com agenda de limpeza.",
    rules: "Fumantes somente na area externa, visitas liberadas com aviso.",
    features: ["internet", "furnished"]
  },
  {
    id: "l4",
    title: "Vaga compartilhada em apartamento novo",
    city: "Curitiba",
    neighborhood: "Batel",
    type: "Vaga compartilhada",
    price: 760,
    condo: 220,
    iptu: 60,
    bedrooms: 2,
    bathrooms: 1,
    match: 81,
    x: 33,
    y: 33,
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
    description: "Vaga economica em apartamento bem localizado, com internet rapida e cozinha equipada.",
    rules: "Nao fumantes, silencio apos 22h, limpeza por escala.",
    features: ["furnished", "internet", "nonSmoking"]
  },
  {
    id: "l5",
    title: "Apartamento para montar dupla de aluguel",
    city: "Sao Paulo",
    neighborhood: "Vila Mariana",
    type: "Apartamento",
    price: 3100,
    condo: 520,
    iptu: 180,
    bedrooms: 2,
    bathrooms: 2,
    match: 88,
    x: 53,
    y: 53,
    image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=900&q=80",
    description: "Apartamento inteiro para duas pessoas assinarem contrato juntas. Boa luz, vaga de garagem e condominio completo.",
    rules: "Contrato de 30 meses, aceita um pet, perfil financeiro validado.",
    features: ["pets", "internet", "nonSmoking"]
  }
];

const profiles = [
  {
    id: "p1",
    name: "Marina Lopes",
    age: 28,
    profession: "Analista de dados",
    match: 94,
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
    bio: "Rotina hibrida, gosta de casa limpa, cozinha durante a semana e procura um lar tranquilo perto do metro.",
    traits: ["Organizada", "Home office", "Pet friendly", "Nao fumante"]
  },
  {
    id: "p2",
    name: "Lucas Vieira",
    age: 31,
    profession: "Engenheiro de software",
    match: 87,
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
    bio: "Trabalha remoto, prefere silencio em horario comercial e curte receber amigos com combinados claros.",
    traits: ["Introvertido", "Rotina noturna", "Sem pets", "Contrato longo"]
  },
  {
    id: "p3",
    name: "Bianca Costa",
    age: 25,
    profession: "Medica residente",
    match: 82,
    photo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    bio: "Rotina intensa, valoriza praticidade, seguranca e uma casa com pouca bagunca.",
    traits: ["Rotina diurna", "Nao fumante", "Minimalista", "Sem festas"]
  }
];

const conversations = [
  {
    id: "c1",
    title: "Marina sobre Pinheiros",
    initials: "ML",
    messages: [
      ["them", "Oi! Vi que voce favoritou o quarto de Pinheiros. Quer saber mais sobre as regras da casa?"],
      ["me", "Quero sim. Como funciona home office durante a semana?"],
      ["them", "Bem tranquilo. As duas pessoas trabalham hibrido e combinam chamadas mais longas com antecedencia."]
    ]
  },
  {
    id: "c2",
    title: "Lucas para dupla",
    initials: "LV",
    messages: [
      ["them", "Tenho interesse no ap da Vila Mariana. Seu orcamento ainda fica ate R$ 2.500?"],
      ["me", "Sim, se as contas ficarem previsiveis. Podemos conversar hoje?"]
    ]
  }
];

let listings = JSON.parse(localStorage.getItem("roomsyListings") || "null") || defaultListings;
let favorites = new Set(JSON.parse(localStorage.getItem("roomsyFavorites") || "[]"));
let selectedFeatures = new Set();
let activeConversation = conversations[0].id;
let focusedProfile = profiles[0].id;

const qs = (selector) => document.querySelector(selector);
const qsa = (selector) => [...document.querySelectorAll(selector)];

function saveState() {
  localStorage.setItem("roomsyListings", JSON.stringify(listings));
  localStorage.setItem("roomsyFavorites", JSON.stringify([...favorites]));
}

function routeTo(route) {
  qsa(".workspace").forEach((view) => view.classList.remove("active"));
  qs(`#view-${route}`).classList.add("active");
  qsa("[data-route]").forEach((link) => link.classList.toggle("active", link.dataset.route === route));
}

function filteredListings() {
  const search = qs("#search-input").value.trim().toLowerCase();
  const city = qs("#city-filter").value;
  const type = qs("#type-filter").value;
  const budget = Number(qs("#budget-filter").value);

  return listings.filter((item) => {
    const searchable = `${item.title} ${item.city} ${item.neighborhood} ${item.type} ${item.description}`.toLowerCase();
    const matchesSearch = !search || searchable.includes(search);
    const matchesCity = !city || item.city === city;
    const matchesType = !type || item.type === type;
    const matchesBudget = item.price <= budget;
    const matchesFeatures = [...selectedFeatures].every((feature) => item.features.includes(feature));
    return matchesSearch && matchesCity && matchesType && matchesBudget && matchesFeatures;
  });
}

function listingCard(item) {
  const fav = favorites.has(item.id);
  return `
    <article class="listing-card">
      <div class="listing-media">
        <img src="${item.image}" alt="${item.title}">
        <button class="favorite-btn ${fav ? "active" : ""}" data-favorite="${item.id}" aria-label="Favoritar">${fav ? "Salvo" : "+"}</button>
      </div>
      <div class="listing-body">
        <div class="listing-title-row">
          <h3>${item.title}</h3>
          <span class="price">${money.format(item.price)}</span>
        </div>
        <div class="meta-row">
          <span>${item.neighborhood}, ${item.city}</span>
          <span>${item.bedrooms} quartos - ${item.bathrooms} banheiros</span>
        </div>
        <span class="match-badge">${item.match}% compativel</span>
        <div class="trait-list">
          ${item.features.map(featureLabel).map((label) => `<span>${label}</span>`).join("")}
        </div>
        <div class="card-actions">
          <button class="ghost-btn" data-detail="${item.id}">Ver detalhes</button>
          <button class="primary-btn" data-chat="${item.id}">Conversar</button>
        </div>
      </div>
    </article>
  `;
}

function featureLabel(feature) {
  return {
    pets: "Aceita pets",
    furnished: "Mobiliado",
    internet: "Internet",
    nonSmoking: "Nao fumantes"
  }[feature] || feature;
}

function renderListings() {
  const items = filteredListings();
  qs("#result-count").textContent = items.length;
  qs("#listing-grid").innerHTML = items.length
    ? items.map(listingCard).join("")
    : `<div class="compat-card"><strong>Nenhum resultado encontrado</strong><p>Ajuste filtros ou amplie o orcamento para visualizar mais opcoes.</p></div>`;

  qs("#map-pins").innerHTML = items.map((item) => `
    <button class="pin" style="left:${item.x}%; top:${item.y}%;" data-detail="${item.id}">
      ${money.format(item.price)}
    </button>
  `).join("");

  qs("#stat-listings").textContent = listings.filter((item) => item.mine).length || 1;
  qs("#stat-favs").textContent = favorites.size;
  renderDashboard();
}

function openDetail(id) {
  const item = listings.find((listing) => listing.id === id);
  if (!item) return;
  qs("#detail-card").innerHTML = `
    <button class="close-btn" onclick="document.querySelector('#detail-modal').close()" aria-label="Fechar">x</button>
    <div class="detail-hero" style="background-image:url('${item.image}')"></div>
    <div class="detail-body">
      <span class="match-badge">${item.match}% compativel com este morador</span>
      <div class="listing-title-row">
        <h2>${item.title}</h2>
        <strong class="price">${money.format(item.price)}/mes</strong>
      </div>
      <div class="meta-row">
        <span>${item.type} em ${item.neighborhood}, ${item.city}</span>
        <span>Condominio ${money.format(item.condo)} - IPTU ${money.format(item.iptu)}</span>
      </div>
      <p>${item.description}</p>
      <div>
        <strong>Regras da casa</strong>
        <p>${item.rules}</p>
      </div>
      <div class="trait-list">${item.features.map(featureLabel).map((label) => `<span>${label}</span>`).join("")}</div>
      <div class="card-actions">
        <button class="ghost-btn" data-favorite="${item.id}">${favorites.has(item.id) ? "Remover favorito" : "Favoritar"}</button>
        <button class="primary-btn" data-go-chat>Enviar mensagem</button>
      </div>
    </div>
  `;
  qs("#detail-modal").showModal();
}

function renderProfiles() {
  const focus = profiles.find((profile) => profile.id === focusedProfile) || profiles[0];
  qs("#profile-focus").innerHTML = `
    <div class="profile-photo"><img src="${focus.photo}" alt="${focus.name}"></div>
    <div class="profile-focus-body">
      <span class="match-badge">${focus.match}% compativel</span>
      <div class="listing-title-row">
        <h2>${focus.name}, ${focus.age}</h2>
        <strong>${focus.profession}</strong>
      </div>
      <p>${focus.bio}</p>
      <div class="trait-list">${focus.traits.map((trait) => `<span>${trait}</span>`).join("")}</div>
      <div class="card-actions">
        <button class="ghost-btn" data-fav-profile="${focus.id}">Salvar perfil</button>
        <button class="primary-btn" data-route-button="chat">Conversar</button>
      </div>
    </div>
  `;

  qs("#profile-list").innerHTML = profiles.map((profile) => `
    <button class="mini-profile" data-profile="${profile.id}">
      <img src="${profile.photo}" alt="${profile.name}">
      <span>
        <strong>${profile.name}, ${profile.age}</strong><br>
        <small>${profile.profession}</small><br>
        <small>${profile.traits.slice(0, 3).join(" - ")}</small>
      </span>
      <span class="match-badge">${profile.match}%</span>
    </button>
  `).join("");
}

function renderChat() {
  qs("#conversation-list").innerHTML = conversations.map((conversation) => `
    <button class="conversation-item ${conversation.id === activeConversation ? "active" : ""}" data-conversation="${conversation.id}">
      <span class="avatar">${conversation.initials}</span>
      <span><strong>${conversation.title}</strong><br><small>${conversation.messages.at(-1)[1]}</small></span>
    </button>
  `).join("");

  const conversation = conversations.find((item) => item.id === activeConversation);
  qs("#chat-title").textContent = conversation.title;
  qs("#messages").innerHTML = conversation.messages.map(([author, text]) => `
    <div class="message ${author === "me" ? "me" : ""}">${text}</div>
  `).join("");
  qs("#messages").scrollTop = qs("#messages").scrollHeight;
}

function renderDashboard() {
  const mine = listings.filter((item) => item.mine);
  const dashboardItems = mine.length ? mine : [listings[0]];
  qs("#my-listings").innerHTML = dashboardItems.map((item) => `
    <article class="dashboard-item">
      <div>
        <strong>${item.title}</strong><br>
        <small>${item.neighborhood}, ${item.city} - ${money.format(item.price)}/mes</small>
      </div>
      <span class="match-badge">${item.match}% media</span>
    </article>
  `).join("");
}

function bindEvents() {
  window.addEventListener("hashchange", () => routeTo(location.hash.replace("#", "") || "home"));

  qsa("#search-input, #city-filter, #type-filter, #budget-filter").forEach((control) => {
    control.addEventListener("input", () => {
      qs("#budget-value").textContent = money.format(Number(qs("#budget-filter").value));
      renderListings();
    });
  });

  qsa(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const feature = chip.dataset.feature;
      selectedFeatures.has(feature) ? selectedFeatures.delete(feature) : selectedFeatures.add(feature);
      chip.classList.toggle("active");
      renderListings();
    });
  });

  qsa("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      qsa("[data-mode]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      qs("#explore-layout").classList.toggle("list-only", button.dataset.mode === "list");
    });
  });

  document.addEventListener("click", (event) => {
    const favorite = event.target.closest("[data-favorite]");
    const detail = event.target.closest("[data-detail]");
    const chat = event.target.closest("[data-chat], [data-go-chat], [data-route-button='chat']");
    const profile = event.target.closest("[data-profile]");
    const conversation = event.target.closest("[data-conversation]");
    const routeButton = event.target.closest("[data-route-button]");

    if (favorite) {
      const id = favorite.dataset.favorite;
      favorites.has(id) ? favorites.delete(id) : favorites.add(id);
      saveState();
      renderListings();
      if (qs("#detail-modal").open) openDetail(id);
    }

    if (detail) openDetail(detail.dataset.detail);

    if (chat) {
      qs("#detail-modal").open && qs("#detail-modal").close();
      location.hash = "chat";
      routeTo("chat");
    }

    if (profile) {
      focusedProfile = profile.dataset.profile;
      renderProfiles();
    }

    if (conversation) {
      activeConversation = conversation.dataset.conversation;
      renderChat();
    }

    if (routeButton) {
      location.hash = routeButton.dataset.routeButton;
      routeTo(routeButton.dataset.routeButton);
    }
  });

  qs("#open-login").addEventListener("click", () => qs("#login-modal").showModal());
  qs("#open-create").addEventListener("click", () => qs("#create-modal").showModal());
  qs("#dashboard-create").addEventListener("click", () => qs("#create-modal").showModal());

  qs("#listing-form").addEventListener("submit", (event) => {
    const form = new FormData(event.currentTarget);
    const id = `l${Date.now()}`;
    listings.unshift({
      id,
      title: form.get("title"),
      city: form.get("city"),
      neighborhood: form.get("neighborhood"),
      type: form.get("type"),
      price: Number(form.get("price")),
      condo: 0,
      iptu: 0,
      bedrooms: 2,
      bathrooms: 1,
      match: 84,
      x: 35 + Math.round(Math.random() * 30),
      y: 35 + Math.round(Math.random() * 30),
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
      description: form.get("description"),
      rules: "Regras definidas pelo anunciante. Combine detalhes pelo chat antes da visita.",
      features: ["pets", "furnished", "internet", "nonSmoking"].filter((feature) => form.get(feature)),
      mine: true
    });
    saveState();
    event.currentTarget.reset();
    renderListings();
  });

  qs("#message-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = qs("#message-input");
    const text = input.value.trim();
    if (!text) return;
    conversations.find((item) => item.id === activeConversation).messages.push(["me", text]);
    input.value = "";
    renderChat();
  });
}

bindEvents();
routeTo(location.hash.replace("#", "") || "home");
renderListings();
renderProfiles();
renderChat();
