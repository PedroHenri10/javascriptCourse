const API_URL = 'https://www.thecocktaildb.com/api/json/v1/1/search.php?s=a';

const presentDrinks = async (url) => {
    const loading = document.querySelector('.loading');
    const section = document.querySelector('.section-center');
    const title = document.querySelector('.title');

    loading.classList.remove('hide-loading');

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();

        if (!data.drinks) {
            title.textContent = 'sorry, no drinks matched your search';
            section.innerHTML = '';
        } else {
            section.innerHTML = data.drinks.map((drink) => {
                const { idDrink: id, strDrink: name, strDrinkThumb: image } = drink;
                return `<a href="drink.html"><article class="cocktail" data-id="${id}"><img src="${image}" alt="${name}" /><h3>${name}</h3></article></a>`;
            }).join('');
            title.textContent = '';
            section.addEventListener('click', (event) => {
                const article = event.target.closest('.cocktail');
                if (article) localStorage.setItem('drink', article.dataset.id);
            });
        }
    } catch (error) {
        console.error(error);
        title.textContent = 'sorry, could not load drinks';
        section.innerHTML = '';
    } finally {
        loading.classList.add('hide-loading');
    }
};

window.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.search-form');
    const input = document.querySelector('[name="drink"]');

    form.addEventListener('submit', (event) => event.preventDefault());
    input.addEventListener('input', () => {
        const value = input.value.trim();
        if (!value) {
            void presentDrinks(API_URL);
            return;
        }
        const url = new URL('https://www.thecocktaildb.com/api/json/v1/1/search.php');
        url.searchParams.set('s', value);
        void presentDrinks(url.toString());
    });

    void presentDrinks(API_URL);
});
