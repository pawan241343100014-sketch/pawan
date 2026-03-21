const listings = [
  {
    id: 1,
    title: "Sunlit Private Room Near Main Street",
    area: "Downtown",
    type: "private",
    price: 720,
    distanceKm: 0.8,
    amenities: ["wifi", "furnished", "attached-bath"],
    beds: "1 bed",
    occupants: "Single occupant"
  },
  {
    id: 2,
    title: "Shared Room in Quiet Family Home",
    area: "Maple Avenue",
    type: "shared",
    price: 430,
    distanceKm: 1.9,
    amenities: ["wifi", "parking"],
    beds: "2 beds",
    occupants: "2 occupants"
  },
  {
    id: 3,
    title: "Compact Studio with Kitchenette",
    area: "Riverwalk",
    type: "studio",
    price: 980,
    distanceKm: 2.4,
    amenities: ["wifi", "furnished", "parking", "attached-bath"],
    beds: "1 bed",
    occupants: "Single occupant"
  },
  {
    id: 4,
    title: "Budget Shared Room Near Bus Stop",
    area: "North End",
    type: "shared",
    price: 360,
    distanceKm: 3.1,
    amenities: ["wifi"],
    beds: "3 beds",
    occupants: "3 occupants"
  },
  {
    id: 5,
    title: "Furnished Private Room for Students",
    area: "University Side",
    type: "private",
    price: 640,
    distanceKm: 1.2,
    amenities: ["wifi", "furnished", "parking"],
    beds: "1 bed",
    occupants: "Single occupant"
  },
  {
    id: 6,
    title: "Modern Studio Walkable to Market",
    area: "Old Town",
    type: "studio",
    price: 850,
    distanceKm: 1.6,
    amenities: ["wifi", "attached-bath"],
    beds: "1 bed",
    occupants: "Single occupant"
  }
];

const form = document.getElementById("filterForm");
const locationInput = document.getElementById("locationInput");
const budgetInput = document.getElementById("budgetInput");
const typeInput = document.getElementById("typeInput");
const sortInput = document.getElementById("sortInput");
const listingGrid = document.getElementById("listingGrid");
const template = document.getElementById("listingTemplate");
const resultMeta = document.getElementById("resultMeta");
const resetBtn = document.getElementById("resetBtn");
const savedCountEl = document.getElementById("savedCount");
const savedToggleBtn = document.getElementById("savedToggle");

const STORAGE_KEY = "srinagar_garhwal_rooms_saved";
let showSavedOnly = false;

function getSavedIds() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function setSavedIds(ids) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

function toggleSaved(id) {
  const saved = new Set(getSavedIds());
  if (saved.has(id)) {
    saved.delete(id);
  } else {
    saved.add(id);
  }
  setSavedIds([...saved]);
  updateSavedCount();
}

function updateSavedCount() {
  savedCountEl.textContent = String(getSavedIds().length);
}

function normalizeAmenity(amenity) {
  return amenity
    .split("-")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

function applyFilters() {
  const location = locationInput.value.trim().toLowerCase();
  const maxBudget = Number(budgetInput.value) || Number.POSITIVE_INFINITY;
  const selectedType = typeInput.value;
  const selectedAmenities = [...form.querySelectorAll('input[name="amenity"]:checked')].map(
    (box) => box.value
  );
  const sortBy = sortInput.value;
  const savedIds = new Set(getSavedIds());

  let data = listings.filter((listing) => {
    const matchLocation = !location || listing.area.toLowerCase().includes(location);
    const matchBudget = listing.price <= maxBudget;
    const matchType = selectedType === "all" || listing.type === selectedType;
    const matchAmenities = selectedAmenities.every((amenity) => listing.amenities.includes(amenity));
    const matchSaved = !showSavedOnly || savedIds.has(listing.id);

    return matchLocation && matchBudget && matchType && matchAmenities && matchSaved;
  });

  data = data.sort((a, b) => {
    if (sortBy === "price") {
      return a.price - b.price;
    }
    return a.distanceKm - b.distanceKm;
  });

  renderListings(data);
  const savedFlag = showSavedOnly ? " (saved only)" : "";
  resultMeta.textContent = `${data.length} listing${data.length === 1 ? "" : "s"} found${savedFlag}`;
}

function renderListings(data) {
  listingGrid.innerHTML = "";
  const saved = new Set(getSavedIds());

  if (!data.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "No rooms match this search. Try a wider budget or fewer amenity filters.";
    listingGrid.appendChild(empty);
    return;
  }

  data.forEach((listing) => {
    const node = template.content.firstElementChild.cloneNode(true);
    node.querySelector(".card__area").textContent = listing.area;
    node.querySelector(".card__title").textContent = listing.title;
    node.querySelector(".card__price").textContent = `$${listing.price} / month`;
    node.querySelector(".card__meta").textContent = `${listing.type.toUpperCase()} • ${listing.beds} • ${listing.occupants}`;
    node.querySelector(".distance").textContent = `${listing.distanceKm} km away`;

    const amenitiesEl = node.querySelector(".amenities");
    listing.amenities.forEach((amenity) => {
      const item = document.createElement("li");
      item.textContent = normalizeAmenity(amenity);
      amenitiesEl.appendChild(item);
    });

    const saveBtn = node.querySelector(".save");
    if (saved.has(listing.id)) {
      saveBtn.classList.add("active");
      saveBtn.textContent = "Saved";
    }

    saveBtn.addEventListener("click", () => {
      toggleSaved(listing.id);
      applyFilters();
    });

    const contact = node.querySelector(".contact");
    contact.href = `mailto:owner${listing.id}@sgrrooms.local?subject=Inquiry about ${encodeURIComponent(listing.title)}`;

    listingGrid.appendChild(node);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  applyFilters();
});

resetBtn.addEventListener("click", () => {
  form.reset();
  showSavedOnly = false;
  savedToggleBtn.classList.remove("active");
  applyFilters();
});

savedToggleBtn.addEventListener("click", () => {
  showSavedOnly = !showSavedOnly;
  savedToggleBtn.classList.toggle("active", showSavedOnly);
  applyFilters();
});

updateSavedCount();
applyFilters();
