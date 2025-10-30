const API_URL = 'https://jsonplaceholder.typicode.com/users';

const userListEl = document.getElementById('user-list');
const messageEl = document.getElementById('message');
const reloadBtn = document.getElementById('reloadBtn');

async function fetchUsers() {
  // UI: show loading state
  setMessage('Loading users...', 'loading');
  setButtonState(true);
  userListEl.innerHTML = '';

  try {
    const resp = await fetch(API_URL, { cache: 'no-store' });
    if (!resp.ok) throw new Error(`Server returned ${resp.status}`);
    const users = await resp.json();
    renderUsers(users);
    setMessage(`Loaded ${users.length} users.`);
  } catch (err) {
    console.error('Fetch error', err);
    setMessage('Failed to load users. Check your network and try again.', 'error');
    showRetrySuggestion(err);
  } finally {
    setButtonState(false);
  }
}

function renderUsers(users) {
  if (!Array.isArray(users) || users.length === 0) {
    userListEl.innerHTML = '<p class="loading">No users found.</p>';
    return;
  }

  const frag = document.createDocumentFragment();

  users.forEach(user => {
    const card = document.createElement('article');
    card.className = 'card';

    const name = document.createElement('h3');
    name.textContent = `${user.name} (${user.username})`;

    const email = document.createElement('p');
    email.textContent = user.email;

    const address = document.createElement('p');
    address.className = 'address';
    const a = user.address || {};
    address.textContent = `${a.street || ''} ${a.suite || ''}, ${a.city || ''} ${a.zipcode || ''}`.trim();

    card.appendChild(name);
    card.appendChild(email);
    card.appendChild(address);

    frag.appendChild(card);
  });

  userListEl.appendChild(frag);
}

function setMessage(text = '', type = '') {
  messageEl.textContent = text;
  messageEl.className = 'message';
  if (type === 'error') messageEl.classList.add('error');
  if (type === 'loading') messageEl.classList.add('loading');
}

function showRetrySuggestion(err) {
  // Provide helpful troubleshooting when offline or server unreachable
  const p = document.createElement('p');
  p.innerHTML = `If you are offline, disable network throttling or reconnect and click <strong>Reload</strong>. (${err.message})`;
  p.style.marginTop = '8px';
  p.style.color = '#6b7280';
  messageEl.appendChild(p);
}

function setButtonState(disabled) {
  reloadBtn.disabled = !!disabled;
}

reloadBtn.addEventListener('click', () => fetchUsers());

document.addEventListener('DOMContentLoaded', () => {
  fetchUsers();
});
