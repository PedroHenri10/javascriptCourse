import get from './getElement.js';
import presentDrinks from './presentDrinks.js';

const baseURL = 'https://www.thecocktaildb.com/api/json/v1/1/search.php';

const form = get('.search-form');
const input = get('[name="drink"]');

form.addEventListener('submit', function (e) {
    e.preventDefault();
});

input.addEventListener('keyup', function () {
    const value = input.value.trim();
    if (!value) {
        presentDrinks(`${baseURL}?s=a`);
        return;
    }
    const url = new URL(baseURL);
    url.searchParams.set('s', value);
    presentDrinks(url.toString());
});