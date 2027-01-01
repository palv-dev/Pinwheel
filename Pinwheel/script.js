// 1. The pins shown when the page opens
const pins = [
  { title: "Autumn road drive", category: "Cars", image: "https://images.unsplash.com/photo-1541348263662-e068662d82af?w=600&q=80" },
  { title: "Race car with spoiler", category: "Cars", image: "https://images.unsplash.com/photo-1762170904867-eda21916d7ec?w=600&q=80" },
  { title: "Grey coupe at sunset", category: "Cars", image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&q=80" },
  { title: "Lake house escape", category: "Travel", image: "https://images.unsplash.com/photo-1614088459293-5669fadc3448?w=600&q=80" },
  { title: "Autumn picnic", category: "Food", image: "https://images.unsplash.com/photo-1601630081191-6a8ae445081f?w=600&q=80" },
  { title: "Notebook and pen", category: "Study", image: "https://images.unsplash.com/photo-1772396867158-e26d9e6256b2?w=600&q=80" },
  { title: "Tea and bonjour", category: "Tea", image: "https://images.unsplash.com/photo-1766227550057-494449da96af?w=600&q=80" },
  { title: "Red roofs by the sea", category: "Travel", image: "https://images.unsplash.com/photo-1774166487979-8a920ccd12ee?w=600&q=80" },
  { title: "Fruit and cheese plate", category: "Food", image: "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?w=600&q=80" },
  { title: "Cozy desk setup", category: "Study", image: "https://images.unsplash.com/photo-1758640920659-0bb864175983?w=600&q=80" },
  { title: "Tea with tulips", category: "Tea", image: "https://images.unsplash.com/photo-1771170223515-b174382335e5?w=600&q=80" },
  { title: "Camera and passport", category: "Travel", image: "https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?w=600&q=80" },
  { title: "Berry picnic", category: "Food", image: "https://images.unsplash.com/photo-1790949241907-b5bcad9032be?w=600&q=80" },
  { title: "Late night study", category: "Study", image: "https://images.unsplash.com/photo-1764096534662-a194a348c4a0?w=600&q=80" },
  { title: "Tea and cookies", category: "Tea", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80" }
];

// 2. Find the parts of the page we need
const pinGrid = document.getElementById("pinGrid");
const emptyText = document.getElementById("emptyText");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const savedCount = document.getElementById("savedCount");
const themeButton = document.getElementById("themeButton");
const categoryButtons = document.querySelectorAll(".category");

let currentCategory = "All";

// 3. Build one pin card and return it
function makePinCard(pin) {
  const card = document.createElement("div");
  card.className = "pin";

  const image = document.createElement("img");
  image.src = pin.image;
  image.alt = pin.title;

  const info = document.createElement("div");
  info.className = "pin-info";

  const text = document.createElement("div");

  const title = document.createElement("h3");
  title.textContent = pin.title;

  const category = document.createElement("small");
  category.textContent = pin.category;

  text.appendChild(title);
  text.appendChild(category);

  const saveButton = document.createElement("button");
  saveButton.className = "save-button";
  saveButton.textContent = "Save";

  // Clicking Save switches between "Save" and "Saved"
  saveButton.addEventListener("click", function () {
    saveButton.classList.toggle("saved");
    if (saveButton.classList.contains("saved")) {
      saveButton.textContent = "Saved";
    } else {
      saveButton.textContent = "Save";
    }
    savedCount.textContent = document.querySelectorAll(".save-button.saved").length;
  });

  info.appendChild(text);
  info.appendChild(saveButton);
  card.appendChild(image);
  card.appendChild(info);
  return card;
}

// 4. Show all the starting pins
pins.forEach(function (pin) {
  pinGrid.appendChild(makePinCard(pin));
});

// 5. Show only the pins that match the category AND the search word
function showPins() {
  const word = searchInput.value.trim().toLowerCase();
  let visible = 0;

  document.querySelectorAll(".pin").forEach(function (card) {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const category = card.querySelector("small").textContent;
    const categoryMatches = currentCategory === "All" || category === currentCategory;

    const wordMatches = title.includes(word) || category.toLowerCase().includes(word);

    if (categoryMatches && wordMatches) {
      card.classList.remove("hidden");
      visible = visible + 1;
    } else {
      card.classList.add("hidden");
    }
  });

  emptyText.classList.toggle("hidden", visible > 0);
}

searchInput.addEventListener("input", showPins);
searchButton.addEventListener("click", showPins);

// Clicking a category button (All, Travel, Food, Study, Tea, Cars)
categoryButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    categoryButtons.forEach(function (other) {
      other.classList.remove("active");
    });
    button.classList.add("active");
    currentCategory = button.textContent;
    showPins();
  });
});

// 6. Dark / light theme
themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "Light";
  } else {
    themeButton.textContent = "Dark";
  }
});