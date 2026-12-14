import { resources, filterResources } from './catalog.js';

const input = document.querySelector('#search');
const list = document.querySelector('#items');
const status = document.querySelector('#status');

function render() {
  const found = filterResources(resources, input.value);
  list.replaceChildren();
  for (const item of found) {
    const li = document.createElement('li');
    li.textContent = `${item.title} — ${item.category}`;
    list.append(li);
  }
  status.textContent = `Знайдено: ${found.length}`;
}

input.addEventListener('input', render);
render();