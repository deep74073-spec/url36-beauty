(function () {
  "use strict";

  const products = window.URL36_PRODUCTS || [];
  const affiliateTag = "shivazon09-21";

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];
    });
  }

  function amazonURL(term) {
    return "https://www.amazon.in/s?k=" + encodeURIComponent(term) + "&tag=" + affiliateTag;
  }

  const grid = document.getElementById("products-grid");
  const search = document.getElementById("search");
  const count = document.getElementById("count");
  const empty = document.getElementById("empty");
  let activeCategory = "All";

  function render(items) {
    if (!grid) return;

    grid.innerHTML = items.map(function (p) {
      return `
        <article class="card">
          <a class="product-open" href="product.html?id=${encodeURIComponent(p.id)}">
            <div class="product-art" aria-hidden="true">${escapeHTML(p.icon)}</div>
            <div class="card-content">
              <span class="product-category">${escapeHTML(p.category)}</span>
              <h3>${escapeHTML(p.name)}</h3>
              <p>${escapeHTML(p.description)}</p>
            </div>
          </a>
          <div class="card-actions">
            <a class="details-btn" href="product.html?id=${encodeURIComponent(p.id)}">View Details</a>
            <a class="buy-btn" href="${amazonURL(p.search)}" target="_blank" rel="sponsored nofollow noopener noreferrer">Buy on Amazon</a>
          </div>
        </article>`;
    }).join("");

    if (count) count.textContent = items.length + " products";
    if (empty) empty.hidden = items.length > 0;
  }

  function filterProducts() {
    const query = (search ? search.value : "").trim().toLowerCase();
    const filtered = products.filter(function (p) {
      const categoryMatch = activeCategory === "All" || p.category === activeCategory;
      const textMatch = [p.name, p.category, p.description, p.search].join(" ").toLowerCase().includes(query);
      return categoryMatch && textMatch;
    });
    render(filtered);
  }

  if (search) search.addEventListener("input", filterProducts);

  document.querySelectorAll(".filter").forEach(function (button) {
    button.addEventListener("click", function () {
      activeCategory = button.dataset.category || "All";
      document.querySelectorAll(".filter").forEach(function (item) {
        item.classList.toggle("active", item === button);
      });
      filterProducts();
    });
  });

  render(products);

  const detail = document.getElementById("detail");
  if (detail) {
    const id = new URLSearchParams(window.location.search).get("id");
    const product = products.find(function (p) { return p.id === id; });

    if (!product) {
      detail.innerHTML = '<h1>Product guide not found</h1><p>Please return to Beauty Home and choose another product.</p><a class="details-btn" href="/">Back to Beauty</a>';
    } else {
      document.title = product.name + " Buying Guide | URL36 Beauty";
      detail.innerHTML = `
        <a class="back-link" href="/">← Back to Beauty Products</a>
        <article class="detail-card">
          <div class="detail-art" aria-hidden="true">${escapeHTML(product.icon)}</div>
          <div class="detail-content">
            <p class="eyebrow">${escapeHTML(product.category)} BUYING GUIDE</p>
            <h1>${escapeHTML(product.name)}</h1>
            <p class="detail-description">${escapeHTML(product.description)}</p>
            <h2>What to check before buying</h2>
            <ul>${product.features.map(function (feature) {
              return "<li>" + escapeHTML(feature) + "</li>";
            }).join("")}</ul>
            <a class="buy-large" href="${amazonURL(product.search)}" target="_blank" rel="sponsored nofollow noopener noreferrer">Buy Now on Amazon India</a>
            <p class="disclosure">As an Amazon Associate I earn from qualifying purchases.</p>
            <p class="retailer-note">Amazon will show current product listings, prices, ratings and availability. Verify the seller, product details and return terms before ordering.</p>
          </div>
        </article>`;
    }
  }
})();
