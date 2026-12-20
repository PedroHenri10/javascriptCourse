const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
    .format((price / 100).toFixed(2));

window.addEventListener('DOMContentLoaded', async () => {
  const loading = document.querySelector('.page-loading');
  const center = document.querySelector('.single-product-center');
  const pageTitle = document.querySelector('.page-hero-title');
  const image = document.querySelector('.single-product-img');
  const title = document.querySelector('.single-product-title');
  const company = document.querySelector('.single-product-company');
  const price = document.querySelector('.single-product-price');
  const colors = document.querySelector('.single-product-colors');
  const description = document.querySelector('.single-product-desc');
  const cartButton = document.querySelector('.addToCartBtn');
  const sidebar = document.querySelector('.sidebar-overlay');
  const cart = document.querySelector('.cart-overlay');

  document.querySelector('.toggle-nav')?.addEventListener('click', () => sidebar.classList.add('show'));
  document.querySelector('.sidebar-close')?.addEventListener('click', () => sidebar.classList.remove('show'));
  document.querySelector('.toggle-cart')?.addEventListener('click', () => cart.classList.add('show'));
  document.querySelector('.cart-close')?.addEventListener('click', () => cart.classList.remove('show'));

  try {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (!id) throw new Error('Missing product id');

    const response = await fetch(`https://www.course-api.com/javascript-store-single-product?id=${encodeURIComponent(id)}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const product = await response.json();
    const fields = product.fields;

    document.title = `${fields.name.toUpperCase()} | Comfy`;
    pageTitle.textContent = `Home / ${fields.name}`;
    image.src = fields.image[0].thumbnails.large.url;
    image.alt = fields.name;
    title.textContent = fields.name;
    company.textContent = `by ${fields.company}`;
    price.textContent = formatPrice(fields.price);
    description.textContent = fields.description;
    colors.innerHTML = fields.colors.map((color) =>
      `<span class="product-color" style="background-color:${color}"></span>`).join('');

    cartButton.dataset.id = product.id;
    cartButton.addEventListener('click', () => {
      const cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
      const existing = cartItems.find((item) => item.id === product.id);

      if (existing) {
        existing.amount += 1;
      } else {
        cartItems.push({
          id: product.id,
          name: fields.name,
          price: fields.price,
          image: fields.image[0].thumbnails.large.url,
          amount: 1,
        });
      }

      localStorage.setItem('cart', JSON.stringify(cartItems));
      cart.classList.add('show');
    });
  } catch (error) {
    console.error(error);
    center.innerHTML = '<div><h3 class="error">Sorry, something went wrong.</h3><a href="index.html" class="btn">Back home</a></div>';
  } finally {
    loading.style.display = 'none';
  }
});