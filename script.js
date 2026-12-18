// ---- 1. Full stack flow demo
const steps = [
  { tier:0, text:"1. The user clicks 'Profile'. The browser (front end) sends an HTTP request: GET /profile." },
  { tier:1, text:"2. The server (back end) receives the request, checks the user is logged in and decides what data is needed." },
  { tier:2, text:"3. The database runs a query and returns the user's stored details to the server." },
  { tier:1, text:"4. The server turns the data into HTML or JSON and sends an HTTP response back." },
  { tier:0, text:"5. The browser renders the response with HTML, CSS and JavaScript. The user sees their profile." }
];
let step = -1;
const flowBtn = document.getElementById('flowBtn');
flowBtn.addEventListener('click', () => {
  step = (step + 1) % steps.length;
  document.querySelectorAll('.tier').forEach((t, i) => t.classList.toggle('active', i === steps[step].tier));
  document.getElementById('flowText').textContent = steps[step].text;
  flowBtn.textContent = step === steps.length - 1 ? 'Restart' : 'Next step';
});

// ---- 2. Live HTML editor
const editor = document.getElementById('htmlEditor');
const preview = document.getElementById('htmlPreview');
const renderHtml = () => { preview.srcdoc = editor.value; };
editor.addEventListener('input', renderHtml);
renderHtml();

// ---- 3. CSS demos
const box = document.getElementById('cssBox');
function updateBox() {
  const r = document.getElementById('rRadius').value;
  const p = document.getElementById('rPad').value;
  const h = document.getElementById('rHue').value;
  box.style.borderRadius = r + 'px';
  box.style.padding = p + 'px';
  box.style.background = `hsl(${h},70%,45%)`;
  document.getElementById('vRadius').textContent = r;
  document.getElementById('vPad').textContent = p;
  document.getElementById('vHue').textContent = h;
}
['rRadius','rPad','rHue'].forEach(id => document.getElementById(id).addEventListener('input', updateBox));
const flexBox = document.getElementById('flexBox');
document.getElementById('jc').addEventListener('change', e => flexBox.style.justifyContent = e.target.value);
document.getElementById('ai').addEventListener('change', e => flexBox.style.alignItems = e.target.value);

// ---- 5. Task list
const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');
const list = document.getElementById('taskList');
const count = document.getElementById('taskCount');
function updateCount() {
  const all = list.children.length;
  const left = list.querySelectorAll('li:not(.finished)').length;
  count.textContent = all === 0 ? 'No tasks yet.' : `${left} of ${all} tasks left.`;
}
form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (text.length < 3) {
    input.classList.add('is-invalid');
    document.getElementById('taskErr').style.display = 'block';
    return;
  }
  input.classList.remove('is-invalid');
  document.getElementById('taskErr').style.display = 'none';
  const li = document.createElement('li');
  li.className = 'list-group-item d-flex justify-content-between align-items-center';
  const label = document.createElement('span');
  label.textContent = text;
  label.style.cursor = 'pointer';
  label.addEventListener('click', () => { li.classList.toggle('finished'); label.classList.toggle('done'); updateCount(); });
  const del = document.createElement('button');
  del.className = 'btn btn-sm btn-outline-danger';
  del.textContent = 'Delete';
  del.setAttribute('aria-label', 'Delete task: ' + text);
  del.addEventListener('click', () => { li.remove(); updateCount(); });
  li.append(label, del);
  list.appendChild(li);
  input.value = '';
  updateCount();
});
