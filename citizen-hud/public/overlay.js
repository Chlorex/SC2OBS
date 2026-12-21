const widget = new URLSearchParams(location.search).get('widget');
const labels = { shields: 'SCHILDE', speed: 'GESCHWINDIGKEIT', health: 'GESUNDHEIT', enemies: 'VERBLEIBENDE GEGNER' };
const box = document.querySelector('#instrument');
const value = document.querySelector('#value');
let lastPulse = 0, timeout;
function hide() { box.hidden = true; lastPulse = 0; }
if (Object.hasOwn(labels, widget)) {
  const stream = new EventSource('/events');
  stream.onmessage = event => {
    clearTimeout(timeout); timeout = setTimeout(hide, 2100);
    const data = JSON.parse(event.data), number = data[widget];
    if (number == null || !Number.isFinite(number)) { hide(); return; }
    box.hidden = false;
    const percent = widget === 'shields' || widget === 'health';
    document.querySelector('#label').textContent = widget === 'health' ? data.healthLabel : labels[widget];
    value.textContent = Math.round(percent ? number * 100 : number);
    document.querySelector('#unit').textContent = percent ? '%' : widget === 'speed' ? 'm/s' : '';
    document.querySelector('#meter').hidden = !percent;
    document.querySelector('#fill').style.width = (percent ? number * 100 : 0) + '%';
    document.querySelector('#demo-label').hidden = !data.demo;
    document.querySelector('#context').textContent = data.mode === 'ship' ? 'VEHICLE' : 'ACTOR';
    box.classList.toggle('low', percent && number < 0.25);
    const pulse = data.pulses?.[widget] || 0;
    if (pulse && pulse !== lastPulse && Date.now() - pulse < 650) {
      box.classList.remove('hit'); void box.offsetWidth; box.classList.add('hit');
    }
    lastPulse = pulse;
  };
  stream.onerror = hide;
}
