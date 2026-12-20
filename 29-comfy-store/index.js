const API_URL = 'https://www.course-api.com/javascript-store-products';

const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
    .format((price / 100).toFixed(2));

const init = async () => {
  const center = document.querySelector('.featured-center');
  const sidebar = document.querySelector('.sidebar-overlay');
  const cart = document.querySelector('.cart-overlay');

  document.querySelector('.toggle-nav')?.addEventListener('click', () => sidebar.classList.add('show'));
  document.querySelector('.sidebar-close')?.addEventListener('click', () => sidebar.classList.remove('show'));
  document.querySelector('.toggle-cart')?.addEventListener('click', () => cart.classList.add('show'));
  document.querySelector('.cart-close')?.addEventListener('click', () => cart.classList.remove('show'));

  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const products = await response.json();
    const store = products.map((product) => {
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

    const featured = store.filter((product) => product.featured);
    center.innerHTML = featured.map((product) => `
      <article class="product">
        <div class="product-container">
          <img src="${product.image}" class="product-img img" alt="${product.name}" />
          <div class="product-icons">
            <a href="product.html?id=${product.id}" class="product-icon">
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
  } catch (error) {
    console.error(error);
    center.innerHTML = '<h3 class="error">Sorry, could not load featured products.</h3>';
  }
};

window.addEventListener('DOMContentLoaded', init);