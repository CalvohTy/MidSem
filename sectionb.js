
const SID4 = '0583';
const STORAGE_KEY = `opportunity_board_${SID4}`;

let opportunities = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const availableList = document.getElementById('availableList');
const savedList = document.getElementById('savedList');
const form = document.getElementById('addForm');
const input = document.getElementById('titleInput');
const errorMsg = document.getElementById('errorMsg');
const savedCount = document.getElementById('savedCount');
const filterRadios = document.querySelectorAll('input[name="filter"]');


function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(opportunities));
}

function renderLists(filter = 'all') {
  availableList.innerHTML = '';
  savedList.innerHTML = '';

  const filtered = opportunities.filter(op =>
    filter === 'all' ? true : op.category === filter
  );

  filtered.forEach(op => {
    const li = document.createElement('li');
    li.className = 'card';
    li.dataset.id = op.id;
    li.dataset.category = op.category;

    const titleText = document.createTextNode(op.title);

    const titleEl = document.createElement('h3');
    titleEl.appendChild(titleText);

    const btn = document.createElement('button');
    btn.dataset.action = op.saved ? 'remove' : 'save';
    btn.textContent = op.saved ? 'Remove' : 'Save';

    li.appendChild(titleEl);
    li.appendChild(btn);

    if (op.saved) {
      savedList.appendChild(li);
    } else {
      availableList.appendChild(li);
    }
  });

  const savedTotal = opportunities.filter(o => o.saved).length;
  savedCount.textContent = `Saved: ${savedTotal}`;
}

function addOpportunity(title) {
  const trimmed = title.trim();
  if (!trimmed) {
    errorMsg.textContent = 'Title cannot be empty.';
    return;
  }
  errorMsg.textContent = '';

  const newOp = {
    id: Date.now().toString(),
    title: trimmed,
    saved: false,
    category: 'internship'
  };

  opportunities.push(newOp);
  saveToStorage();
  renderLists(getSelectedFilter());
}

function toggleSaved(id) {
  opportunities = opportunities.map(op =>
    op.id === id ? { ...op, saved: !op.saved } : op
  );
  saveToStorage();
  renderLists(getSelectedFilter());
}

function getSelectedFilter() {
  const selected = document.querySelector('input[name="filter"]:checked');
  return selected ? selected.value : 'all';
}


form.addEventListener('submit', e => {
  e.preventDefault();
  addOpportunity(input.value);
  input.value = '';
});

document.body.addEventListener('click', e => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const card = btn.closest('[data-id]');
  if (!card) return;

  const id = card.dataset.id;
  const action = btn.dataset.action;

  if (action === 'save' || action === 'remove') {
    toggleSaved(id);
  }
});

filterRadios.forEach(radio => {
  radio.addEventListener('change', () => {
    renderLists(getSelectedFilter());
  });
});

renderLists();
