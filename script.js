const products = [
  { id: 1, name: "The Lune Trouser", price: "$188", color: "Cinder / wool twill", image: "./images/sable-coat.jpg" },
  { id: 2, name: "Mora Soft Tote", price: "$248", color: "Ink / vegetable leather", image: "./images/sable-leather-bag.jpg" },
  { id: 3, name: "Arc Silk Blouse", price: "$164", color: "Clay / washed silk", image: "./images/sable-silk-blouse.jpg" },
  { id: 4, name: "Neri Column Skirt", price: "$212", color: "Carbon / compact jersey", image: "./images/sable-column-skirt.jpg" }
];

const bag = [];
const saved = new Set();
const grid = document.querySelector("#productGrid");
const toast = document.querySelector("#toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
}

function drawProducts(list = products) {
  grid.innerHTML = list.length
    ? list.map(product => `
      <article class="product-card">
        <img src="${product.image}" alt="${product.name}" />
        <button class="heart" data-save="${product.id}" aria-label="Save ${product.name}">${saved.has(product.id) ? "♥" : "♡"}</button>
        <div class="info">
          <h3>${product.name}</h3>
          <p>${product.price} · ${product.color}</p>
          <button data-add="${product.id}">Add to bag +</button>
        </div>
      </article>
    `).join("")
    : "<p>No pieces found. Try another material or color.</p>";
}

function openDrawer(id) {
  document.querySelector(`#${id}`).classList.add("open");
  document.querySelector(`#${id}`).setAttribute("aria-hidden", "false");
}

function closeDrawer(id) {
  document.querySelector(`#${id}`).classList.remove("open");
  document.querySelector(`#${id}`).setAttribute("aria-hidden", "true");
}

function updateBag() {
  document.querySelector("#bagCount").textContent = bag.length;
  document.querySelector("#bagDrawerCount").textContent = String(bag.length).padStart(2, "0");
  document.querySelector("#bagItems").innerHTML = bag.length
    ? bag.map(item => `<p><strong>${item.name}</strong><br>${item.price} · ${item.color}</p>`).join("") + '<button class="dark-button" id="checkout">Continue to checkout</button>'
    : "<p>Your considered selection is waiting here.</p>";
}

grid.addEventListener("click", event => {
  const addId = event.target.dataset.add;
  const saveId = event.target.dataset.save;
  if (addId) {
    const product = products.find(item => item.id === Number(addId));
    bag.push(product);
    updateBag();
    showToast(`${product.name} added to your bag`);
  }
  if (saveId) {
    const id = Number(saveId);
    saved.has(id) ? saved.delete(id) : saved.add(id);
    document.querySelector("#savedCount").textContent = saved.size;
    drawProducts();
    showToast(saved.has(id) ? "Saved to favorites" : "Removed from favorites");
  }
});

document.querySelector("#searchButton").onclick = () => openDrawer("searchDrawer");
document.querySelector("#mobileSearchButton").onclick = () => {
  document.querySelector("#mobileNav").classList.remove("open");
  openDrawer("searchDrawer");
};
document.querySelector("#bagButton").onclick = () => openDrawer("bagDrawer");
document.querySelector("#menuButton").onclick = () => document.querySelector("#mobileNav").classList.toggle("open");
document.querySelector("#savedButton").onclick = () => showToast(`${saved.size} saved ${saved.size === 1 ? "piece" : "pieces"}`);

document.querySelectorAll("[data-close]").forEach(button => {
  button.onclick = () => closeDrawer(button.dataset.close);
});

document.querySelector("#searchInput").addEventListener("input", event => {
  const query = event.target.value.toLowerCase().trim();
  const filtered = products.filter(product => `${product.name} ${product.color}`.toLowerCase().includes(query));
  document.querySelector("#searchMessage").textContent = query ? `${filtered.length} pieces found` : "Search the Sable wardrobe by material, color, or silhouette.";
  drawProducts(filtered);
});

document.querySelector("#newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  document.querySelector("#newsletterMessage").textContent = "You are on the list. Welcome to Sable.";
  event.target.reset();
});

drawProducts();