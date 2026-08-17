const PLANTS = [
    { name: "Árboles", emoji: "🌳", brief: "Plantas de gran porte con tronco leñoso.", desc: "Los árboles son plantas perennes de tronco leñoso que pueden vivir décadas o siglos. Proveen oxígeno, sombra, madera y hábitat para miles de especies. Sus raíces profundas los anclan y captan agua del subsuelo." },
    { name: "Arbustos", emoji: "🪴", brief: "Tallo leñoso de porte medio.", desc: "Los arbustos son plantas de tallo leñoso, más bajos que los árboles, con varias ramas desde la base. Ideales para jardines, setos y barreras naturales. Muchos producen flores y frutos." },
    { name: "Hierbas", emoji: "🌿", brief: "Tallos verdes y flexibles.", desc: "Las hierbas tienen tallos verdes, blandos y flexibles que mueren al terminar la temporada. Incluyen céspedes, cereales y muchas plantas aromáticas de uso culinario y medicinal." },
    { name: "Cactus y suculentas", emoji: "🌵", brief: "Almacenan agua en sus tejidos.", desc: "Adaptadas a climas áridos, almacenan agua en tallos u hojas gruesas. Tienen espinas en lugar de hojas para reducir la pérdida de agua y protegerse de los depredadores." },
    { name: "Trepadoras", emoji: "🌱", brief: "Crecen apoyándose en estructuras.", desc: "Las plantas trepadoras usan zarcillos, raíces aéreas o se enredan para subir por soportes. Perfectas para pérgolas, muros verdes y celosías." },
    { name: "Acuáticas", emoji: "💧", brief: "Viven en agua o humedales.", desc: "Habitan ríos, lagos y estanques. Sus tallos y hojas están adaptados a la vida sumergida o flotante. Ayudan a oxigenar el agua y sirven de refugio para la fauna." },
    { name: "Helechos", emoji: "🍃", brief: "Plantas sin flores con frondas.", desc: "Los helechos se reproducen por esporas y no producen flores ni semillas. Sus frondas plumosas prosperan en zonas húmedas y sombreadas. Son de las plantas más antiguas." },
    { name: "Orquídeas", emoji: "🌺", brief: "Flores vistosas y variadas.", desc: "Una de las familias más grandes y diversas. Sus flores exóticas atraen polinizadores con formas y colores únicos. Muchas crecen sobre árboles sin ser parásitas." },
    { name: "Palmas", emoji: "🌴", brief: "Tallo recto y hojas en abanico.", desc: "Las palmas tienen un tronco recto y un penacho de hojas en el ápice. Simbolizan los trópicos y producen frutos como el coco y los dátiles." },
    { name: "Frutales", emoji: "🍊", brief: "Cultivadas por sus frutos.", desc: "Plantas cultivadas para producir frutos comestibles: manzanos, naranjos, mangos y muchos más. Alimentan a la humanidad y a la fauna silvestre." },
    { name: "Medicinales", emoji: "🍵", brief: "Usadas para sanar.", desc: "Usadas desde la antigüedad para tratar enfermedades. Manzanilla, aloe, menta y jengibre son ejemplos con propiedades curativas reconocidas." },
    { name: "Aromáticas", emoji: "🌼", brief: "Fragantes y culinarias.", desc: "Desprenden aromas intensos gracias a sus aceites esenciales. Romero, lavanda, albahaca y tomillo dan sabor a la comida y perfuman el jardín." }
];

const INSECTS = [
    { name: "Pulgón", emoji: "🐞", brief: "Chupa la savia de tallos y hojas.", desc: "Los pulgones se alimentan de la savia, debilitando la planta y transmitiendo virus. Producen melaza que atrae hormigas y favorece el hongo negrilla. Se controlan con jabón potásico o mariquitas." },
    { name: "Oruga", emoji: "🐛", brief: "Come hojas y brotes tiernos.", desc: "Las orugas devoran las hojas y brotes, dejando agujeros y defoliación. Son larvas de mariposas y polillas. Se recogen a mano o se controlan con Bacillus thuringiensis." },
    { name: "Mosca blanca", emoji: "🦟", brief: "Plaga blanca en el envés de las hojas.", desc: "La mosca blanca chupa la savia y excreta melaza, debilitando la planta y atrayendo hongos. Aparece en ambientes secos. Se combate con trampas amarillas y enemigos naturales." },
    { name: "Araña roja", emoji: "🕷️", brief: "Teje telarañas y decolora las hojas.", desc: "Un ácaro microscópico que pica las hojas causando puntitos amarillos y telarañas finas. Se multiplica con el calor seco. Requiere humedad y control biológico o acaricidas." },
    { name: "Cochinilla", emoji: "🦗", brief: "Escudos algodonosos en tallos.", desc: "Las cochinillas se fijan a tallos y hojas, chupando savia y debilitando la planta. Producen melaza y fumagina. Se eliminan con alcohol, aceite de neem o lavando a presión." },
    { name: "Trips", emoji: "🪰", brief: "Rayas plateadas y puntos negros.", desc: "Insectos diminutos que raspan las hojas y flores, dejando un aspecto plateado y deformaciones. También transmiten virus. Se controlan con trampas adhesivas azules y depredadores." },
    { name: "Escarabajo de la patata", emoji: "🐜", brief: "Devora follaje de solanáceas.", desc: "Este escarabajo raya su espalda y se alimenta de papa, tomate y berenjena. Puede defoliar plantas enteras. Se controla rotando cultivos y revisando las hojas a diario." },
    { name: "Gusano del fruto", emoji: "🐌", brief: "Perfora frutos y hojas.", desc: "Sus larvas barrenan frutos y brotes, arruinando la cosecha. Ataca tomates, manzanas y cítricos. Se previene con trampas de feromonas y recolección de frutos dañados." },
    { name: "Minador de hojas", emoji: "🐝", brief: "Caminos blancos dentro de la hoja.", desc: "Sus larvas excavan galerías dentro de las hojas, dejando líneas serpenteantes que reducen la fotosíntesis. Se controla retirando hojas afectadas y usando parasitoides." },
    { name: "Saltamontes", emoji: "🦗", brief: "Muerde hojas y tallos tiernos.", desc: "Los saltamontes y grillos roen hojas y tallos, especialmente en campos y jardines. Poblaciones grandes pueden causar daños serios. Se controlan con aves depredadoras y barreras." },
    { name: "Picudo", emoji: "🪲", brief: "Ataca palmas y agaves.", desc: "El picudo perfora el tronco y las yemas de palmeras, destruyéndolas desde dentro. Es difícil de detectar. La prevención y las trampas de feromona son esenciales." },
    { name: "Babosa y caracol", emoji: "🐌", brief: "Royen hojas durante la noche.", desc: "Se alimentan de hojas y frutos tiernos dejando un rastro brillante de baba. Prefieren humedad y sombra. Se controlan con trampas de cerveza y barreras de ceniza o cáscara de huevo." }
];

const grid = document.getElementById("grid");
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const clearBtn = document.getElementById("clear-btn");
const plantList = document.getElementById("plant-list");
const detail = document.getElementById("detail");
const detailContent = document.getElementById("detail-content");
const backBtn = document.getElementById("back-btn");
const loading = document.getElementById("loading");
const insectsBtn = document.getElementById("insects-btn");
const plantsBtn = document.getElementById("plants-btn");
const insectsSection = document.getElementById("insects");
const insectsGrid = document.getElementById("insects-grid");
const searchSection = document.querySelector(".search-section");

let currentSection = "plants";

/* ---------- Datalist de nombres ---------- */
PLANTS.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.name;
    plantList.appendChild(opt);
});

/* ---------- Render de tarjetas ---------- */
function renderCards(filter = "") {
    grid.innerHTML = "";
    const q = filter.trim().toLowerCase();
    const list = PLANTS.filter(p => p.name.toLowerCase().includes(q));
    list.forEach((p, idx) => {
        const card = document.createElement("article");
        card.className = "card interactive";
        card.style.animationDelay = (idx * 0.05) + "s";
        card.dataset.name = p.name;
        card.innerHTML =
            `<span class="plant-emoji">${p.emoji}</span>` +
            `<span class="plant-name">${p.name}</span>` +
            `<p class="plant-brief">${p.brief}</p>`;
        grid.appendChild(card);
    });
    if (!list.length) {
        grid.innerHTML = `<p class="no-results">No se encontraron plantas con " ${q} ". Intenta con otra palabra. 🌱</p>`;
    }
    if (grid.classList.contains("hidden")) {
        grid.classList.remove("hidden");
        detail.classList.add("hidden");
    }
}

/* ---------- Render de insectos ---------- */
function renderInsects() {
    insectsGrid.innerHTML = "";
    INSECTS.forEach((ins, idx) => {
        const card = document.createElement("article");
        card.className = "card interactive";
        card.style.animationDelay = (idx * 0.05) + "s";
        card.dataset.name = ins.name;
        card.innerHTML =
            `<span class="plant-emoji">${ins.emoji}</span>` +
            `<span class="plant-name">${ins.name}</span>` +
            `<p class="plant-brief">${ins.brief}</p>`;
        insectsGrid.appendChild(card);
    });
}

renderInsects();

/* ---------- Navegación entre secciones ---------- */
function showSection(name) {
    const showSearch = name === "plants";
    grid.classList.toggle("hidden", name !== "plants");
    insectsSection.classList.toggle("hidden", name !== "insects");
    searchSection.style.display = showSearch ? "" : "none";
    currentSection = name;
    if (showSearch) renderCards(searchInput.value);
}

plantsBtn.addEventListener("click", () => showLoading(() => showSection("plants")));
insectsBtn.addEventListener("click", () => showLoading(() => showSection("insects")));

renderCards();

/* ---------- Búsqueda ---------- */
function doSearch() {
    renderCards(searchInput.value);
}

searchBtn.addEventListener("click", doSearch);
searchInput.addEventListener("keydown", e => {
    if (e.key === "Enter") doSearch();
});

clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    renderCards();
});

/* ---------- Pantalla de carga ---------- */
function showLoading(done) {
    loading.classList.add("active");
    setTimeout(() => {
        loading.classList.remove("active");
        if (done) done();
    }, 900);
}

/* Al cargar la página */
window.addEventListener("load", () => showLoading());

/* ---------- Cabecera que se reduce al bajar ---------- */
const header = document.querySelector(".header");
window.addEventListener("scroll", () => {
    header.classList.toggle("shrink", window.scrollY > 40);
});

/* ---------- Navegación (simulada) con pantalla de carga ---------- */
grid.addEventListener("click", e => {
    const card = e.target.closest(".card");
    if (!card) return;
    const plant = PLANTS.find(p => p.name === card.dataset.name);
    if (!plant) return;
    showLoading(() => {
        grid.classList.add("hidden");
        detail.classList.remove("hidden");
        detailContent.innerHTML =
            `<span class="big-emoji">${plant.emoji}</span>` +
            `<h2>${plant.name}</h2>` +
            `<p>${plant.desc}</p>`;
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

backBtn.addEventListener("click", () => {
    showLoading(() => {
        detail.classList.add("hidden");
        if (currentSection === "insects") {
            insectsSection.classList.remove("hidden");
        } else {
            grid.classList.remove("hidden");
            renderCards(searchInput.value);
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

/* Clic en insectos -> detalle */
insectsGrid.addEventListener("click", e => {
    const card = e.target.closest(".card");
    if (!card) return;
    const insect = INSECTS.find(i => i.name === card.dataset.name);
    if (!insect) return;
    showLoading(() => {
        insectsSection.classList.add("hidden");
        detail.classList.remove("hidden");
        detailContent.innerHTML =
            `<span class="big-emoji">${insect.emoji}</span>` +
            `<h2>${insect.name}</h2>` +
            `<p>${insect.desc}</p>`;
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

/* ---------- Efecto de flores al pasar el cursor ---------- */
const canvas = document.getElementById("petals");
const ctx = canvas.getContext("2d");
const FLOWERS = ["🌸", "🌼", "🌷", "🌺", "🌻", "🪻"];
const particles = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

document.addEventListener("mousemove", e => {
    const target = e.target.closest(".interactive");
    if (!target) return;
    for (let k = 0; k < 4; k++) {
        particles.push({
            x: e.clientX + (Math.random() * 26 - 13),
            y: e.clientY + (Math.random() * 26 - 13),
            vx: Math.random() * 2 - 1,
            vy: -(Math.random() * 1.6 + 0.4),
            size: 14 + Math.random() * 14,
            life: 1,
            fade: 0.006 + Math.random() * 0.012,
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 0.15,
            char: FLOWERS[Math.floor(Math.random() * FLOWERS.length)]
        });
    }
    if (particles.length > 300) particles.splice(0, particles.length - 300);
});

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
        const f = particles[i];
        f.x += f.vx;
        f.y += f.vy;
        f.vy *= 0.985;
        f.rot += f.vr;
        f.life -= f.fade;
        if (f.life <= 0) {
            particles.splice(i, 1);
            continue;
        }
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.globalAlpha = Math.max(f.life, 0);
        ctx.font = `${f.size}px serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(f.char, 0, 0);
        ctx.restore();
    }
    requestAnimationFrame(animate);
}
animate();

/* ---------- Sección izquierda (broma) ---------- */
const middleBtn = document.getElementById("middle-btn");
const fingerOverlay = document.getElementById("finger-overlay");

middleBtn.addEventListener("click", () => {
    fingerOverlay.classList.add("active");
    setTimeout(() => fingerOverlay.classList.remove("active"), 2200);
});

fingerOverlay.addEventListener("click", () => {
    fingerOverlay.classList.remove("active");
});
