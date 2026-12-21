const fragment = location.hash.slice(1);
if (fragment) { sessionStorage.setItem('hud-admin', fragment); history.replaceState(null, '', location.pathname); }
const token = sessionStorage.getItem('hud-admin') || '';
const message = document.querySelector('#message');
async function action(name, data = {}) {
  try {
    const response = await fetch('/api/' + name, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Admin-Token': token }, body: JSON.stringify(data) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error);
    message.textContent = name === 'stop' ? 'Begleitprogramm beendet. Dieses Fenster kann geschlossen werden.' : 'Aktion ausgeführt.';
    return true;
  } catch (error) { message.textContent = error.message || 'Begleitprogramm nicht erreichbar.'; return false; }
}
document.querySelector('#connection').addEventListener('submit', async event => {
  event.preventDefault(); const input = document.querySelector('#passphrase');
  if (await action('connect', { passphrase: input.value, remember: document.querySelector('#remember').checked })) input.value = '';
});
for (const name of ['demo', 'disconnect', 'viewer', 'stop']) document.querySelector('#' + name).addEventListener('click', () => action(name));
for (const [widget, label] of [['shields', 'Schilde'], ['speed', 'Geschwindigkeit'], ['health', 'Gesundheit / Schiffszustand'], ['enemies', 'Verbleibende Gegner']]) {
  const row = document.createElement('div'); row.className = 'source';
  const title = document.createElement('strong'); title.textContent = label;
  const input = document.createElement('input'); input.readOnly = true; input.value = location.origin + '/overlay?widget=' + widget; input.setAttribute('aria-label', label + ' OBS-Adresse');
  input.addEventListener('click', () => input.select());
  const button = document.createElement('button'); button.className = 'secondary'; button.textContent = 'Kopieren';
  button.addEventListener('click', async () => { try { await navigator.clipboard.writeText(input.value); button.textContent = 'Kopiert ✓'; setTimeout(() => button.textContent = 'Kopieren', 1500); } catch { input.select(); message.textContent = 'Adresse mit Strg+C kopieren.'; } });
  row.append(title, input, button); document.querySelector('#sources').append(row);
}
const stream = new EventSource('/events');
stream.onmessage = event => { const data = JSON.parse(event.data); const status = document.querySelector('#status'); status.textContent = data.status; status.classList.toggle('demo', data.demo); };
stream.onerror = () => { document.querySelector('#status').textContent = 'Begleitprogramm nicht erreichbar'; };
