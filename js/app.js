const galleryImages = [
  {
    src: "images/gallery-curious.jpg",
    alt: "Cão olhando para a câmera em um jardim",
    caption: "Um olhar cheio de curiosidade"
  },
  {
    src: "images/gallery-play.jpg",
    alt: "Cachorro brincando ao ar livre",
    caption: "Hora de brincar"
  },
  {
    src: "images/gallery-sun.jpg",
    alt: "Cão deitado na grama",
    caption: "Pausa para aproveitar o sol"
  },
  {
    src: "images/gallery-friends.jpg",
    alt: "Dois cães passeando juntos",
    caption: "Amizade em dose dupla"
  },
  {
    src: "images/gallery-small-dog.jpg",
    alt: "Cachorro pequeno com expressão alegre",
    caption: "Pequeno no tamanho, enorme no carinho"
  },
  {
    src: "images/gallery-explore.jpg",
    alt: "Cão caminhando em um campo",
    caption: "Novos caminhos para explorar"
  }
];

const breeds = [
  {
    name: "Labrador Retriever",
    size: "Grande",
    temperament: "Afetuoso",
    activity: "Alta",
    image: "images/labrador.jpg",
    alt: "Labrador Retriever descansando",
    history: "Originário da região de Newfoundland, no Canadá, foi desenvolvido como cão de trabalho e auxiliar de pescadores.",
    physical: "Porte grande, corpo forte, pelo curto e denso. Pode ser preto, amarelo ou chocolate.",
    personality: "Geralmente sociável, companheiro e disposto a aprender. Costuma gostar de atividades e brincadeiras."
  },
  {
    name: "Golden Retriever",
    size: "Grande",
    temperament: "Afetuoso",
    activity: "Alta",
    image: "images/golden-retriever.jpg",
    alt: "Golden retriever com pelagem dourada",
    history: "Desenvolvido na Escócia no século XIX para auxiliar na recuperação de aves durante a caça.",
    physical: "Porte grande, pelagem dourada média ou longa e expressão gentil.",
    personality: "Costuma ser amigável, paciente e muito ligado à família. Precisa de companhia, exercício e estímulo."
  },
  {
    name: "Poodle",
    size: "Médio",
    temperament: "Inteligente",
    activity: "Moderada",
    image: "images/poodle.jpg",
    alt: "Poodle de pelagem clara",
    history: "A raça foi desenvolvida na Europa e ficou conhecida como cão de trabalho na água antes de se tornar companhia.",
    physical: "Há variedades de tamanhos diferentes; a pelagem cacheada exige escovação e cuidados regulares.",
    personality: "Em geral, é atento, inteligente e sociável. Aprende com facilidade quando recebe estímulo positivo."
  },
  {
    name: "Bulldog Inglês",
    size: "Médio",
    temperament: "Calmo",
    activity: "Baixa",
    image: "images/bulldog.jpg",
    imageFit: "contain",
    alt: "Cão da raça Bulldog Inglês",
    history: "Originário da Inglaterra, passou por mudanças ao longo do tempo até se tornar um cão de companhia.",
    physical: "Corpo compacto e musculoso, focinho curto e pele com dobras que precisam de higiene cuidadosa.",
    personality: "Frequentemente tranquilo e afetuoso. Passeios leves e atenção especial ao calor são importantes."
  },
  {
    name: "Pastor Alemão",
    size: "Grande",
    temperament: "Protetor",
    activity: "Alta",
    image: "images/german-shepherd.jpg",
    imageFit: "contain",
    alt: "Cão da raça Pastor Alemão",
    history: "Desenvolvido na Alemanha para o pastoreio, tornou-se conhecido também em funções de trabalho e assistência.",
    physical: "Porte grande, corpo atlético e pelagem geralmente preta e castanha, podendo variar.",
    personality: "Costuma ser atento, leal e treinável. Precisa de socialização, atividade e desafios mentais."
  },
  {
    name: "Beagle",
    size: "Pequeno",
    temperament: "Afetuoso",
    activity: "Alta",
    image: "images/beagle.jpg",
    alt: "Beagle atento durante um passeio",
    history: "Raça britânica de caça, tradicionalmente utilizada para farejar e seguir rastros.",
    physical: "Porte pequeno a médio, orelhas longas e pelagem curta, frequentemente tricolor.",
    personality: "Curioso, sociável e guiado pelo olfato. Passeios seguros e brincadeiras de farejar são ótimos estímulos."
  },
  {
    name: "Shih Tzu",
    size: "Pequeno",
    temperament: "Calmo",
    activity: "Baixa",
    image: "images/shih-tzu.jpg",
    alt: "Shih tzu de pelagem longa",
    history: "Cão de companhia associado às cortes do Tibete e da China, criado para conviver próximo às pessoas.",
    physical: "Porte pequeno, focinho curto e pelagem longa que requer escovação e manutenção frequentes.",
    personality: "Geralmente afetuoso e sociável. Prefere companhia e passeios ajustados ao seu porte e conforto."
  },
  {
    name: "Border Collie",
    size: "Médio",
    temperament: "Inteligente",
    activity: "Alta",
    image: "images/border-collie.jpg",
    alt: "Cão da raça Border Collie",
    history: "Desenvolvido na região de fronteira entre Escócia e Inglaterra para conduzir rebanhos.",
    physical: "Porte médio, corpo ágil e pelagem que pode ser curta ou moderadamente longa.",
    personality: "Muito atento e ativo. Beneficia-se de tarefas, brincadeiras e atividades que desafiem o corpo e a mente."
  }
];

const tips = [
  "Deixe água fresca em mais de um local da casa e lave os potes diariamente.",
  "Inclua alguns minutos de brincadeira de farejar: esconda petiscos apropriados e deixe seu cão explorar.",
  "Observe as patas depois dos passeios e evite caminhar em superfícies muito quentes.",
  "Escove os dentes do seu cão com produto próprio para pets e introduza o hábito aos poucos.",
  "Recompense comportamentos desejados com carinho, brincadeira ou petiscos adequados."
];

const galleryGrid = document.querySelector("#gallery-grid");
const imageDialog = document.querySelector("#image-dialog");
const dialogImage = document.querySelector("#dialog-image");
const dialogCaption = document.querySelector("#dialog-caption");
const dialogClose = document.querySelector("#dialog-close");
const breedGrid = document.querySelector("#breed-grid");
const breedCount = document.querySelector("#breed-count");
const breedSearch = document.querySelector("#breed-search");
const sizeFilter = document.querySelector("#size-filter");
const temperamentFilter = document.querySelector("#temperament-filter");
const activityFilter = document.querySelector("#activity-filter");
const filterForm = document.querySelector("#breed-filters");
const tipText = document.querySelector("#tip-text");
const tipNumber = document.querySelector("#tip-number");
const converterForm = document.querySelector("#converter-form");
const conversionResult = document.querySelector("#conversion-result");

function renderGallery() {
  galleryGrid.innerHTML = galleryImages.map((image, index) => `
    <button class="gallery-item" type="button" data-image-index="${index}" aria-label="Ampliar foto: ${image.caption}">
      <img src="${image.src}" alt="${image.alt}" loading="lazy">
      <span class="gallery-caption">${image.caption}</span>
    </button>
  `).join("");
}

function renderBreeds() {
  const searchTerm = breedSearch.value.trim().toLocaleLowerCase("pt-BR");
  const selectedSize = sizeFilter.value;
  const selectedTemperament = temperamentFilter.value;
  const selectedActivity = activityFilter.value;
  const filteredBreeds = breeds.filter((breed) => {
    const matchesText = !searchTerm || [
      breed.name,
      breed.size,
      breed.temperament,
      breed.activity,
      breed.history,
      breed.physical,
      breed.personality
    ].join(" ").toLocaleLowerCase("pt-BR").includes(searchTerm);

    return matchesText
      && (!selectedSize || breed.size === selectedSize)
      && (!selectedTemperament || breed.temperament === selectedTemperament)
      && (!selectedActivity || breed.activity === selectedActivity);
  });

  breedCount.textContent = `${filteredBreeds.length} ${filteredBreeds.length === 1 ? "raça encontrada" : "raças encontradas"}`;
  if (filteredBreeds.length === 0) {
    breedGrid.innerHTML = '<p class="empty-state">Nenhuma raça encontrada com esses filtros. Experimente outra combinação.</p>';
    return;
  }

  breedGrid.innerHTML = filteredBreeds.map((breed) => `
    <article class="breed-card">
      <div class="breed-card-photo${breed.imageFit === "contain" ? " breed-card-photo--contain" : ""}">
        ${breed.imageFit === "contain" ? `<img class="breed-card-backdrop" src="${breed.image}" alt="" aria-hidden="true" loading="lazy">` : ""}
        <img class="breed-card-image" src="${breed.image}" alt="${breed.alt}" loading="lazy">
      </div>
      <div class="breed-card-content">
        <h3>${breed.name}</h3>
        <div class="breed-tags">
          <span class="breed-tag">Porte ${breed.size.toLocaleLowerCase("pt-BR")}</span>
          <span class="breed-tag">${breed.temperament}</span>
          <span class="breed-tag">Atividade ${breed.activity.toLocaleLowerCase("pt-BR")}</span>
        </div>
        <p><strong>História:</strong> ${breed.history}</p>
        <p><strong>Características físicas:</strong> ${breed.physical}</p>
        <p><strong>Personalidade:</strong> ${breed.personality}</p>
      </div>
    </article>
  `).join("");
}

function showTip(index) {
  tipText.textContent = tips[index];
  tipNumber.textContent = `DICA ${String(index + 1).padStart(2, "0")}`;
}

renderGallery();
renderBreeds();
showTip(0);
document.querySelector("#current-year").textContent = String(new Date().getFullYear());

galleryGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-image-index]");
  if (!button) return;

  const image = galleryImages[Number(button.dataset.imageIndex)];
  dialogImage.src = image.src;
  dialogImage.alt = image.alt;
  dialogCaption.textContent = image.caption;
  imageDialog.showModal();
});

dialogClose.addEventListener("click", () => imageDialog.close());
imageDialog.addEventListener("click", (event) => {
  if (event.target === imageDialog) imageDialog.close();
});

filterForm.addEventListener("input", renderBreeds);
filterForm.addEventListener("change", renderBreeds);
filterForm.addEventListener("reset", () => window.setTimeout(renderBreeds));

document.querySelector("#next-tip").addEventListener("click", () => {
  const currentIndex = tips.indexOf(tipText.textContent);
  showTip((currentIndex + 1) % tips.length);
});

converterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const amount = Number(document.querySelector("#food-amount").value);
  if (!Number.isFinite(amount) || amount <= 0) {
    conversionResult.textContent = "Informe uma quantidade maior que zero.";
    return;
  }

  const foodUnit = document.querySelector("#food-unit").value;
  const weightUnit = document.querySelector("#weight-unit").value;
  const grams = amount * (foodUnit === "cup" ? 100 : 6.25);
  const result = weightUnit === "kg" ? grams / 1000 : grams;
  const formattedResult = new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits: weightUnit === "kg" ? 4 : 1
  }).format(result);
  const unitLabel = weightUnit === "kg" ? "kg" : "g";
  conversionResult.textContent = `Estimativa: ${formattedResult} ${unitLabel} de ração.`;
});
