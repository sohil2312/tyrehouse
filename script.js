const tyreDatabase = {
  Maruti: {
    Baleno: {
      "2024 Zeta / Alpha": {
        size: "195/55 R16",
        category: "Premium hatchback",
        service: "Best paired with balancing and alignment after fitment",
        brands: ["Michelin", "Bridgestone", "CEAT"],
      },
      "2023 Delta / Zeta": {
        size: "185/65 R15",
        category: "Urban hatchback",
        service: "Comfort-focused fitment for daily city use",
        brands: ["MRF", "Apollo", "CEAT"],
      },
    },
    Brezza: {
      "2024 ZXi / ZXi+": {
        size: "215/60 R16",
        category: "Compact SUV",
        service: "Recommended with wheel alignment check",
        brands: ["Bridgestone", "Continental", "Goodyear"],
      },
    },
    Swift: {
      "2024 ZXi / ZXi+": {
        size: "185/65 R15",
        category: "Hatchback",
        service: "Best for daily city driving with periodic balancing",
        brands: ["MRF", "CEAT", "Apollo"],
      },
      "2023 VXi / ZXi": {
        size: "165/80 R14",
        category: "Hatchback",
        service: "OE-friendly fitment focused on comfort and mileage",
        brands: ["MRF", "JK Tyre", "CEAT"],
      },
    },
    Dzire: {
      "2024 ZXi / ZXi+": {
        size: "185/65 R15",
        category: "Compact sedan",
        service: "Good balance of comfort, road noise control, and tyre life",
        brands: ["Apollo", "Bridgestone", "CEAT"],
      },
    },
    Ertiga: {
      "2024 ZXi / ZXi+": {
        size: "185/65 R15",
        category: "MPV",
        service: "Family-use fitment with stable ride comfort and even wear",
        brands: ["MRF", "Apollo", "Goodyear"],
      },
    },
    "Grand Vitara": {
      "2024 Alpha / Zeta": {
        size: "215/60 R17",
        category: "SUV",
        service: "Premium SUV setup with alignment suggested after replacement",
        brands: ["Michelin", "Bridgestone", "Continental"],
      },
    },
  },
  Hyundai: {
    Creta: {
      "2024 SX / SX(O)": {
        size: "215/60 R17",
        category: "Mid-size SUV",
        service: "Balanced for highway comfort and steering stability",
        brands: ["Michelin", "Continental", "Apollo"],
      },
      "2022 S / SX": {
        size: "205/65 R16",
        category: "Mid-size SUV",
        service: "Good value fitment for mixed city-highway driving",
        brands: ["CEAT", "MRF", "Goodyear"],
      },
    },
    i20: {
      "2024 Asta / Sportz": {
        size: "195/55 R16",
        category: "Premium hatchback",
        service: "Sharper steering response with proper balancing",
        brands: ["Bridgestone", "Michelin", "JK Tyre"],
      },
    },
    Venue: {
      "2024 SX / SX(O)": {
        size: "215/60 R16",
        category: "Compact SUV",
        service: "Well suited for mixed city and highway use with alignment check",
        brands: ["Apollo", "Goodyear", "Continental"],
      },
    },
    Verna: {
      "2024 SX / SX(O)": {
        size: "205/55 R16",
        category: "Sedan",
        service: "Comfort and high-speed stability focused fitment",
        brands: ["Michelin", "Bridgestone", "CEAT"],
      },
    },
  },
  Tata: {
    Nexon: {
      "2024 Fearless / Creative": {
        size: "215/60 R16",
        category: "Compact SUV",
        service: "SUV-ready fitment with alignment recommended",
        brands: ["Apollo", "MRF", "Continental"],
      },
    },
    Punch: {
      "2024 Adventure / Accomplished": {
        size: "195/60 R16",
        category: "Micro SUV",
        service: "Strong city-road package with even wear focus",
        brands: ["CEAT", "Goodyear", "Bridgestone"],
      },
    },
    Altroz: {
      "2024 XZ / XZ+": {
        size: "185/60 R16",
        category: "Premium hatchback",
        service: "Balanced for comfort, braking grip, and stable cornering",
        brands: ["Michelin", "Apollo", "CEAT"],
      },
    },
    Tiago: {
      "2024 XT / XZ+": {
        size: "175/65 R14",
        category: "Hatchback",
        service: "Budget-friendly fitment with daily-use durability",
        brands: ["MRF", "JK Tyre", "CEAT"],
      },
    },
    Harrier: {
      "2024 Pure / Fearless": {
        size: "235/70 R16",
        category: "SUV",
        service: "Heavy-duty SUV fitment with highway comfort and grip focus",
        brands: ["Continental", "Apollo", "Bridgestone"],
      },
    },
    Safari: {
      "2024 Accomplished / Fearless": {
        size: "235/65 R17",
        category: "SUV",
        service: "Premium SUV profile with alignment strongly recommended",
        brands: ["Michelin", "Continental", "Apollo"],
      },
    },
  },
  Mahindra: {
    XUV700: {
      "2024 AX5 / AX7": {
        size: "235/65 R17",
        category: "Large SUV",
        service: "High-load profile with premium touring recommendation",
        brands: ["Michelin", "Bridgestone", "Continental"],
      },
    },
    "Scorpio N": {
      "2024 Z4 / Z8": {
        size: "245/65 R17",
        category: "Body-on-frame SUV",
        service: "Road and rough-use capable fitment with durability focus",
        brands: ["Apollo", "Goodyear", "Bridgestone"],
      },
    },
    Thar: {
      "2024 LX Hard Top": {
        size: "255/65 R18",
        category: "Lifestyle SUV",
        service: "Higher-profile grip and stance package with balancing support",
        brands: ["CEAT", "MRF", "Goodyear"],
      },
    },
  },
  Kia: {
    Seltos: {
      "2024 HTX / GTX+": {
        size: "215/60 R17",
        category: "Mid-size SUV",
        service: "Premium SUV fitment with road-noise control",
        brands: ["Michelin", "Apollo", "Goodyear"],
      },
    },
    Sonet: {
      "2024 HTX / GTX+": {
        size: "215/60 R16",
        category: "Compact SUV",
        service: "Urban SUV fitment with stable steering and comfort",
        brands: ["Bridgestone", "CEAT", "Apollo"],
      },
    },
    Carens: {
      "2024 Prestige / Luxury Plus": {
        size: "205/65 R16",
        category: "MPV",
        service: "Family and highway use fitment with comfort emphasis",
        brands: ["Goodyear", "Apollo", "MRF"],
      },
    },
  },
  Toyota: {
    "Innova Crysta": {
      "2024 GX / ZX": {
        size: "205/65 R16",
        category: "MPV",
        service: "Load-capable fitment for long-distance and family use",
        brands: ["Bridgestone", "Michelin", "Goodyear"],
      },
    },
    Hyryder: {
      "2024 V / G": {
        size: "215/60 R17",
        category: "SUV",
        service: "Comfort-focused SUV fitment with strong fuel-efficiency balance",
        brands: ["Michelin", "Continental", "Apollo"],
      },
    },
    Glanza: {
      "2024 G / V": {
        size: "195/55 R16",
        category: "Premium hatchback",
        service: "Smooth city-road fitment with low-noise preference",
        brands: ["Bridgestone", "CEAT", "Michelin"],
      },
    },
  },
  Honda: {
    City: {
      "2024 V / ZX": {
        size: "185/55 R16",
        category: "Sedan",
        service: "Comfort and handling balanced for city-highway driving",
        brands: ["Michelin", "Bridgestone", "Continental"],
      },
    },
    Amaze: {
      "2024 VX / ZX": {
        size: "175/65 R15",
        category: "Compact sedan",
        service: "Daily-use fitment focused on smooth ride quality",
        brands: ["MRF", "Apollo", "CEAT"],
      },
    },
  },
  Renault: {
    Kwid: {
      "2024 RXT / Climber": {
        size: "165/70 R14",
        category: "Entry hatchback",
        service: "Budget-conscious fitment with city-use durability",
        brands: ["MRF", "JK Tyre", "CEAT"],
      },
    },
    Triber: {
      "2024 RXT / RXZ": {
        size: "185/65 R15",
        category: "MPV",
        service: "Family-use tyre option with balanced ride comfort",
        brands: ["Apollo", "CEAT", "Goodyear"],
      },
    },
  },
  Nissan: {
    Magnite: {
      "2024 XV / XV Premium": {
        size: "195/60 R16",
        category: "Compact SUV",
        service: "Compact SUV fitment with steady city-highway response",
        brands: ["Bridgestone", "Goodyear", "CEAT"],
      },
    },
  },
  MG: {
    Hector: {
      "2024 Sharp Pro / Savvy Pro": {
        size: "215/60 R17",
        category: "SUV",
        service: "Premium highway-biased fitment with steering stability focus",
        brands: ["Michelin", "Apollo", "Continental"],
      },
    },
    Astor: {
      "2024 Sharp / Savvy": {
        size: "215/55 R17",
        category: "SUV",
        service: "Urban premium SUV fitment with comfort and grip balance",
        brands: ["Bridgestone", "Continental", "Apollo"],
      },
    },
  },
  Skoda: {
    Kushaq: {
      "2024 Style / Monte Carlo": {
        size: "205/55 R17",
        category: "SUV",
        service: "European-style road feel with premium touring preference",
        brands: ["Michelin", "Bridgestone", "Continental"],
      },
    },
    Slavia: {
      "2024 Style / Monte Carlo": {
        size: "205/55 R16",
        category: "Sedan",
        service: "Stable long-drive fitment with steering precision focus",
        brands: ["Michelin", "Goodyear", "Bridgestone"],
      },
    },
  },
  Volkswagen: {
    Taigun: {
      "2024 Topline / GT Plus": {
        size: "205/55 R17",
        category: "SUV",
        service: "Touring-oriented fitment for control and low road noise",
        brands: ["Continental", "Michelin", "Bridgestone"],
      },
    },
    Virtus: {
      "2024 Topline / GT Plus": {
        size: "205/55 R16",
        category: "Sedan",
        service: "Balanced for stable highway manners and premium comfort",
        brands: ["Continental", "Goodyear", "Michelin"],
      },
    },
  },
};

const brandOptions = ["Any Brand", "MRF", "CEAT", "Michelin", "Bridgestone", "Apollo", "Goodyear", "Continental", "JK Tyre"];

const makeSelect = document.querySelector("#make-select");
const modelSelect = document.querySelector("#model-select");
const yearSelect = document.querySelector("#year-select");
const brandSelect = document.querySelector("#brand-select");
const helperForm = document.querySelector("#tyre-helper-form");
const helperResult = document.querySelector("#helper-result");
const counters = document.querySelectorAll(".counter");
const revealItems = document.querySelectorAll(".reveal");
const fitmentStage = document.querySelector("#fitment-stage");

function fillSelect(select, options) {
  select.innerHTML = "";
  options.forEach((optionText) => {
    const option = document.createElement("option");
    option.value = optionText;
    option.textContent = optionText;
    select.appendChild(option);
  });
}

function getMakes() {
  return Object.keys(tyreDatabase);
}

function getModels(make) {
  return Object.keys(tyreDatabase[make] || {});
}

function getYears(make, model) {
  return Object.keys(tyreDatabase[make]?.[model] || {});
}

function syncModelOptions() {
  const models = getModels(makeSelect.value);
  fillSelect(modelSelect, models);
  syncYearOptions();
}

function syncYearOptions() {
  const years = getYears(makeSelect.value, modelSelect.value);
  fillSelect(yearSelect, years);
}

function renderResult(event) {
  event.preventDefault();
  const make = makeSelect.value;
  const model = modelSelect.value;
  const year = yearSelect.value;
  const preferredBrand = brandSelect.value;
  const vehicle = tyreDatabase[make]?.[model]?.[year];

  if (!vehicle) {
    helperResult.innerHTML = `
      <p class="result-label">Tyre Recommendation</p>
      <h3>No fitment data found for this selection.</h3>
      <p>Try another make or model from the demo dataset.</p>
    `;
    return;
  }

  const suggestedBrands =
    preferredBrand === "Any Brand" ? vehicle.brands : vehicle.brands.filter((brand) => brand === preferredBrand);
  const displayBrands = suggestedBrands.length ? suggestedBrands : vehicle.brands;

  helperResult.innerHTML = `
    <p class="result-label">Tyre Recommendation</p>
    <h3>${make} ${model} ${year}</h3>
    <p>This configuration is matched to a recommended tyre size and a suitable service workflow for the shop.</p>
    <div class="result-grid">
      <article class="result-stat">
        <span>Recommended Size</span>
        <strong>${vehicle.size}</strong>
      </article>
      <article class="result-stat">
        <span>Vehicle Category</span>
        <strong>${vehicle.category}</strong>
      </article>
    </div>
    <div class="result-tag-row">
      ${displayBrands.map((brand) => `<span class="result-tag">${brand}</span>`).join("")}
    </div>
    <p>${vehicle.service}</p>
  `;
}

function startCounter(counter) {
  const target = Number(counter.dataset.target);
  const duration = 1000;
  const start = performance.now();

  function frame(timestamp) {
    const progress = Math.min((timestamp - start) / duration, 1);
    counter.textContent = Math.floor(progress * target);
    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      counter.textContent = target;
    }
  }

  requestAnimationFrame(frame);
}

function initRevealObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        if (entry.target.classList.contains("counter")) {
          startCounter(entry.target);
        }
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item) => observer.observe(item));
  counters.forEach((counter) => observer.observe(counter));
}

function initFitmentStage() {
  if (!fitmentStage) {
    return;
  }

  function replayFitmentStage() {
    fitmentStage.classList.remove("is-active");
    void fitmentStage.offsetWidth;
    fitmentStage.classList.add("is-active");
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          fitmentStage.classList.remove("is-active");
          return;
        }

        replayFitmentStage();
      });
    },
    { threshold: 0.55 }
  );

  observer.observe(fitmentStage);
  fitmentStage.addEventListener("mouseenter", replayFitmentStage);
  fitmentStage.addEventListener("focusin", replayFitmentStage);
}

function initHelper() {
  fillSelect(makeSelect, getMakes());
  syncModelOptions();
  fillSelect(brandSelect, brandOptions);

  makeSelect.addEventListener("change", syncModelOptions);
  modelSelect.addEventListener("change", syncYearOptions);
  helperForm.addEventListener("submit", renderResult);
}

initHelper();
initRevealObserver();
initFitmentStage();
