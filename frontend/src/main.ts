// Minimal bootstrap for demonstration (not a real Angular runtime)
// This simple "frontend" is plain JS that talks to backend API.
(function(){
  function el(id){return document.getElementById(id)}
  function render(items){
    const list = el('items');
    list.innerHTML = '';
    items.forEach(it=>{
      const li = document.createElement('li');
      li.textContent = it.name + " ("+it._id+") ";
      const del = document.createElement('button');
      del.textContent = 'Delete';
      del.onclick = ()=> fetch('/api/items/'+it._id,{method:'DELETE'}).then(()=>load());
      li.appendChild(del);
      list.appendChild(li);
    });
  }
  async function load(){
    const res = await fetch('/api/items');
    const items = await res.json();
    render(items);
  }
  window.addEventListener('load', ()=>{
    document.body.innerHTML = `
      <div style="max-width:700px;margin:auto">
        <h1>MEAN CRUD (Demo)</h1>
        <input id="name" placeholder="Item name"/><button id="add">Add</button>
        <ul id="items"></ul>
      </div>
    `;
    document.getElementById('add').onclick = async ()=>{
      const name = document.getElementById('name').value;
      if(!name) return alert('Enter a name');
      await fetch('/api/items',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name})});
      document.getElementById('name').value='';
      load();
    };
    load();
  });
})();
