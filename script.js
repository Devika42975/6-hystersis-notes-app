const STORAGE_KEY = 'notes_app_notes';

function loadNotes(){
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveNotes(notes){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function render(filterText = ''){
  const notes = loadNotes();
  const container = document.getElementById('notes');
  container.innerHTML = '';
  const filtered = notes.filter(n => n.text.toLowerCase().includes(filterText.toLowerCase()));

  if(filtered.length === 0){
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = 'No notes — add your first note.';
    container.appendChild(empty);
    return;
  }

  filtered.forEach((n, idx) => {
    const el = document.createElement('div');
    el.className = 'note';

    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent = new Date(n.created).toLocaleString();

    const actions = document.createElement('div');
    actions.className = 'actions';

    const edit = document.createElement('button');
    edit.className = 'action-btn';
    edit.textContent = 'Edit';
    edit.onclick = () => editNoteById(n.id);

    const del = document.createElement('button');
    del.className = 'action-btn';
    del.textContent = 'Delete';
    del.onclick = () => deleteNoteById(n.id);

    const content = document.createElement('div');
    content.className = 'content';
    content.textContent = n.text;

    actions.appendChild(edit);
    actions.appendChild(del);
    el.appendChild(meta);
    el.appendChild(actions);
    el.appendChild(content);
    container.appendChild(el);
  });
}

function addNote(){
  const input = document.getElementById('note-input');
  const text = input.value.trim();
  if(!text) return;
  const notes = loadNotes();
  notes.unshift({id: Date.now().toString(), text, created: Date.now()});
  saveNotes(notes);
  input.value = '';
  render(document.getElementById('search-input').value || '');
}

function deleteNoteById(id){
  let notes = loadNotes();
  notes = notes.filter(n => n.id !== id);
  saveNotes(notes);
  render(document.getElementById('search-input').value || '');
}

function editNoteById(id){
  const notes = loadNotes();
  const idx = notes.findIndex(n => n.id === id);
  if(idx === -1) return;
  const current = notes[idx].text;
  const newText = prompt('Edit note', current);
  if(newText === null) return;
  notes[idx].text = newText.trim();
  saveNotes(notes);
  render(document.getElementById('search-input').value || '');
}

function clearAll(){
  if(!confirm('Clear all notes?')) return;
  localStorage.removeItem(STORAGE_KEY);
  render('');
}

document.getElementById('add-btn').addEventListener('click', addNote);
document.getElementById('note-input').addEventListener('keydown', (e)=>{
  if(e.key === 'Enter' && (e.ctrlKey || e.metaKey)) addNote();
});

document.getElementById('search-input').addEventListener('input', (e)=>{
  render(e.target.value);
});

document.getElementById('clear-btn').addEventListener('click', clearAll);

render();
