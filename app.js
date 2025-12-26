// --- Дані ---
const planets = [
  {
    name: "Меркурій",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg",
    description: "Найменша планета.",
    details: {
      temperature: "430°C",
      mass: "3.3011×10^23 кг",
      distance: "57.9 млн км",
      discovery: "Давнина",
      atmosphere: "Відсутня",
      satellites: "Немає",
      missions: [],
    },
  },
  {
    name: "Венера",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg",
    description: "Друга планета, гаряча.",
    details: {
      temperature: "464°C",
      mass: "4.8675×10^24 кг",
      distance: "108.2 млн км",
      discovery: "Давнина",
      atmosphere: "CO2",
      satellites: "Немає",
      missions: [],
    },
  },
  {
    name: "Земля",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg",
    description: "Наша домівка.",
    details: {
      temperature: "15°C",
      mass: "5.97237×10^24 кг",
      distance: "149.6 млн км",
      discovery: "-",
      atmosphere: "N2, O2",
      satellites: "Місяць",
      missions: [],
    },
  },
  {
    name: "Марс",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg",
    description: "Червона планета.",
    details: {
      temperature: "-63°C",
      mass: "6.4171×10^23 кг",
      distance: "227.9 млн км",
      discovery: "Давнина",
      atmosphere: "CO2",
      satellites: "Фобос, Деймос",
      missions: [],
    },
  },
  {
    name: "Юпітер",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg",
    description: "Газовий гігант.",
    details: {
      temperature: "-108°C",
      mass: "1.8982×10^27 кг",
      distance: "778.5 млн км",
      discovery: "Давнина",
      atmosphere: "H2, He",
      satellites: "79+",
      missions: [],
    },
  },
  {
    name: "Сатурн",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg",
    description: "Планета з кільцями.",
    details: {
      temperature: "-139°C",
      mass: "5.6834×10^26 кг",
      distance: "1.43 млрд км",
      discovery: "Давнина",
      atmosphere: "H2, He",
      satellites: "82+",
      missions: [],
    },
  },
  {
    name: "Уран",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg",
    description: "Крижаний гігант.",
    details: {
      temperature: "-195°C",
      mass: "8.6810×10^25 кг",
      distance: "2.87 млрд км",
      discovery: "1781",
      atmosphere: "H2, He, CH4",
      satellites: "27",
      missions: [],
    },
  },
  {
    name: "Нептун",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg",
    description: "Найтвітряніша планета.",
    details: {
      temperature: "-201°C",
      mass: "1.02413×10^26 кг",
      distance: "4.5 млрд км",
      discovery: "1846",
      atmosphere: "H2, He, CH4",
      satellites: "14",
      missions: [],
    },
  },
];

// --- Компонент Головної Сторінки ---
class HomePage extends HTMLElement {
  connectedCallback() {
    this.render();
    setTimeout(() => this.setupEventListeners(), 100);
  }

  render() {
    const savedPlanets = JSON.parse(localStorage.getItem("planets")) || [];
    this.allPlanets = planets.concat(savedPlanets);

    this.innerHTML = `
          <ion-header>
            <ion-toolbar color="primary">
              <ion-title>Планети</ion-title>
            </ion-toolbar>
            <ion-toolbar>
                <ion-segment id="sortSegment" value="default">
                    <ion-segment-button value="name-asc"><ion-label>А-Я</ion-label></ion-segment-button>
                    <ion-segment-button value="name-desc"><ion-label>Я-А</ion-label></ion-segment-button>
                    <ion-segment-button value="mass"><ion-label>Маса</ion-label></ion-segment-button>
                </ion-segment>
            </ion-toolbar>
          </ion-header>

          <ion-content class="ion-padding">
            <ion-grid>
              <ion-row id="planet-list">
                 </ion-row>
            </ion-grid>
          </ion-content>
        `;
    this.renderList(this.allPlanets);
  }

  renderList(planetsData) {
    const listContainer = this.querySelector("#planet-list");
    if (!listContainer) return;

    listContainer.innerHTML = planetsData
      .map(
        (planet) => `
          <ion-col size="12" size-sm="6" size-md="4">
            <ion-card button>
              <ion-img src="${planet.image}" alt="${planet.name}"></ion-img>
              <ion-card-header>
                <ion-card-title>${planet.name}</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <p>${planet.description}</p>
                <p style="color:gray; font-size:0.8em">Маса: ${planet.details.mass}</p>
              </ion-card-content>
            </ion-card>
          </ion-col>
        `
      )
      .join("");
  }

  setupEventListeners() {
    const sortSegment = this.querySelector("#sortSegment");
    if (sortSegment) {
      sortSegment.addEventListener("ionChange", (e) =>
        this.sortPlanets(e.detail.value)
      );
    }
  }

  sortPlanets(criteria) {
    let sortedPlanets = [...this.allPlanets];
    if (criteria === "name-asc")
      sortedPlanets.sort((a, b) => a.name.localeCompare(b.name));
    else if (criteria === "name-desc")
      sortedPlanets.sort((a, b) => b.name.localeCompare(a.name));
    else if (criteria === "mass")
      sortedPlanets.sort(
        (a, b) =>
          this.parseMass(a.details.mass) - this.parseMass(b.details.mass)
      );
    this.renderList(sortedPlanets);
  }

  parseMass(massStr) {
    if (!massStr) return 0;
    let cleanStr = massStr
      .replace("×10^", "e")
      .replace(" кг", "")
      .replace(",", ".");
    return parseFloat(cleanStr);
  }
}
customElements.define("page-home", HomePage);
