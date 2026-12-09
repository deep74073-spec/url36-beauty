
const products = window.URL36_PRODUCTS || [];
const grid = document.getElementById("products");
const empty = document.getElementById("empty");
const search = document.getElementById("search");
const count = document.getElementById("count");

function render(items) {
  if (!grid) return;
  grid.innerHTML = items.map(p => `
    <article class="card">
      <a href="product.html?id=${encodeURIComponent(p.id)}">
        <img src="${p.image || ''}" alt="">
        <h3>${p.name || ''}</h3>
      </a>
      <p>${p.description || ''}</p>
      <a class="buy" href="product.html?id=${encodeURIComponent(p.id)}">View details</a>
    </article>`).join("");
  if (empty) empty.hidden = items.length > 0;
  if (count) count.textContent = items.length + " products";
}
if (search) search.addEventListener("input", () => {
  const q = search.value.toLowerCase();
  render(products.filter(p =>
    (p.name || "").toLowerCase().includes(q) ||
    (p.description || "").toLowerCase().includes(q)
  ));
});
render(products);

const detail = document.getElementById("detail");
if (detail) {
  const id = new URLSearchParams(location.search).get("id");
  const product = products.find(p => p.id === id);
  if (product) {
    detail.innerHTML = `<h1>${product.name || ""}</h1>
      <p>${product.description || ""}</p>`;
  }
}
