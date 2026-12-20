const API_URL = 'https://www.course-api.com/javascript-store-products';

const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
    .format((price / 100).toFixed(2));

let store = [];

const init = async () => {
  const container = document.querySelector('.products-container');
  const loading = document.querySelector('.page-loading');
  const sidebar = document.querySelector('.sidebar-overlay');
  const cart = document.querySelector('.cart-overlay');

  document.querySelector('.toggle-nav')?.addEventListener('click', () => sidebar.classList.add('show'));
  document.querySelector('.sidebar-close')?.addEventListener('click', () => sidebar.classList.remove('show'));
  document.querySelector('.toggle-cart')?.addEventListener('click', () => cart.classList.add('show'));
  document.querySelector('.cart-close')?.addEventListener('click', () => cart.classList.remove('show'));

  try {
    const stored = JSON.parse(localStorage.getItem('store') || '[]');
    if (stored.length) {
      store = stored;
    } else {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const products = await response.json();
      store = products.map((product) => {
        const { id, fields } = product;
        return {
          id,
          featured: fields.featured,
          name: fields.name,
          price: fields.price,
          company: fields.company,
          colors: fields.colors,
          image: fields.image[0].thumbnails.large.url,
        };
      });
      localStorage.setItem('store', JSON.stringify(store));
    }

    setupProducts(container, store);
    setupFilters(store);
  } catch (error) {
    console.error(error);
    container.innerHTML = '<h3 class="filter-error">Sorry, could not load products.</h3>';
  } finally {
    loading.style.display = 'none';
  }
};

const setupProducts = (container, products) => {
  container.innerHTML = products.map((product) => `
    <article class="product">
      <div class="product-container">
        <img src="${product.image}" class="product-img img" alt="${product.name}" />
        <div class="product-icons">
          <a href="product.html?id=${product.id}" class="product-icon" aria-label="View ${product.name}">
            <i class="fas fa-search"></i>
          </a>
          <button class="product-cart-btn product-icon" data-id="${product.id}" aria-label="Add ${product.name} to cart">
            <i class="fas fa-shopping-cart"></i>
          </button>
        </div>
      </div>
      <footer>
        <p class="product-name">${product.name}</p>
        <h4 class="product-price">${formatPrice(product.price)}</h4>
      </footer>
    </article>`).join('');
};

const setupFilters = (products) => {
  const searchInput = document.querySelector('.search-input');
  const companies = document.querySelector('.companies');
  const priceInput = document.querySelector('.price-filter');
  const priceValue = document.querySelector('.price-value');
  const container = document.querySelector('.products-container');

  const companiesList = ['all', ...new Set(products.map((product) => product.company))];
  companies.innerHTML = companiesList.map((company) =>
    `<button class="company-btn">${company}</button>`).join('');

  const maxPrice = Math.ceil(Math.max(...products.map((product) => product.price)) / 100);
  priceInput.max = maxPrice;
  priceInput.value = maxPrice;
  priceValue.textContent = `Value : $${maxPrice}`;

  let company = 'all';

  const applyFilters = () => {
    const search = searchInput.value.trim().toLowerCase();
    const price = Number(priceInput.value);
    const filtered = products.filter((product) => {
      const matchesSearch = !search || product.name.toLowerCase().includes(search);
      const matchesCompany = company === 'all' || product.company === company;
      const matchesPrice = product.price / 100 <= price;
      return matchesSearch && matchesCompany && matchesPrice;
    });

    if (filtered.length) {
      setupProducts(container, filtered);
    } else {
      container.innerHTML = '<h3 class="filter-error">Sorry, no products matched your search.</h3>';
    }
  };

  searchInput.addEventListener('input', applyFilters);
  companies.addEventListener('click', (event) => {
    if (!event.target.classList.contains('company-btn')) return;
    company = event.target.textContent;
    applyFilters();
  });
  priceInput.addEventListener('input', () => {
    priceValue.textContent = `Value : $${priceInput.value}`;
    applyFilters();
  });
};

window.addEventListener('DOMContentLoaded', init);