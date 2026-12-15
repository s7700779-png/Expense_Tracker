
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

const form = document.getElementById('form');
const list = document.getElementById('list');
const emptyMessage = document.getElementById('empty');
const errorMessage = document.getElementById('error');


const formatMoney = (amount) => '₹' + amount.toLocaleString('en-IN');


const total = (type) =>
  transactions.filter((t) => t.type === type).reduce((sum, t) => sum + t.amount, 0);


function render() {
  const income = total('income');
  const expense = total('expense');

  document.getElementById('income').textContent = formatMoney(income);
  document.getElementById('expense').textContent = formatMoney(expense);
  document.getElementById('balance').textContent = formatMoney(income - expense);

  list.innerHTML = transactions
    .map(({ id, title, amount, type }) => `
      <li>
        <span>${title.replace(/</g, '&lt;')}</span>
        <span>
          <strong class="${type === 'income' ? 'green' : 'red'}">
            ${type === 'income' ? '+' : '-'}${formatMoney(amount)}
          </strong>
          <button onclick="deleteTransaction(${id})">Delete</button>
        </span>
      </li>`)
    .join('');

  emptyMessage.hidden = transactions.length > 0;
}


function save() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
  render();
}

function deleteTransaction(id) {
  if (confirm('Delete this transaction?')) {
    transactions = transactions.filter((t) => t.id !== id);
    save();
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value.trim();
  const amount = Number(document.getElementById('amount').value);
  const type = document.getElementById('type').value;

 
  if (title === '') return (errorMessage.textContent = 'Please enter a title.');
  if (amount <= 0) return (errorMessage.textContent = 'Amount must be greater than zero.');

  errorMessage.textContent = '';
  transactions.push({ id: Date.now(), title, amount, type });
  save();
  form.reset();
});

render();
