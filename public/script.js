const $ = selector => document.querySelector(selector);

// 10 horizontally aligned cards
const cardTrack = $('#cardTrack');
const cardData = [
  ['Web','Build accessible layouts','https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600'],
  ['JavaScript','Create useful interactions','https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600'],
  ['React','Design component systems','https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600'],
  ['Node','Build scalable APIs','https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600'],
  ['Express','Handle routes and views','https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600'],
  ['MongoDB','Store application data','https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600'],
  ['UI/UX','Shape clear experiences','https://images.unsplash.com/photo-1558655146-d09347e92766?w=600'],
  ['Testing','Verify every behavior','https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600'],
  ['Security','Protect user data','https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600'],
  ['Deployment','Ship work to the cloud','https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600']
];
cardData.forEach(([title, description, image]) => {
  const card = document.createElement('article'); card.className='feature-card';
  card.innerHTML=`<img src="${image}" alt="${title}"><div><h3>${title}</h3><p>${description}</p></div>`;
  cardTrack.appendChild(card);
});

// Todo list
let todos=[];
function renderTodos(){
  const list=$('#todoList'); list.innerHTML='';
  todos.forEach((todo,index)=>{
    const li=document.createElement('li');li.className=`todo-item${todo.done?' done':''}`;
    li.innerHTML=`<input type="checkbox" ${todo.done?'checked':''}><span></span><button title="Move up">↑</button><button title="Move down">↓</button><button title="Delete">×</button>`;
    li.querySelector('span').textContent=todo.text;
    li.querySelector('input').addEventListener('change',()=>{todo.done=!todo.done;renderTodos()});
    li.querySelectorAll('button')[0].addEventListener('click',()=>{
      if(index>0){ [todos[index-1],todos[index]]=[todos[index],todos[index-1] ]; }
      renderTodos();
    });
    li.querySelectorAll('button')[1].addEventListener('click',()=>{
      if(index<todos.length-1){ [todos[index+1],todos[index]]=[todos[index],todos[index+1] ]; }
      renderTodos();
    });
    li.querySelectorAll('button')[2].addEventListener('click',()=>{todos.splice(index,1);renderTodos()});
    list.appendChild(li);
  });
}
$('#todoForm').addEventListener('submit',e=>{e.preventDefault();const input=$('#todoInput');todos.push({text:input.value.trim(),done:false});input.value='';renderTodos()});

// Chessboard entirely created with JS
const chess=$('#chessboard');
const pieces=['♜','♞','♝','♛','♚','♝','♞','♜'];
for(let row=0;row<8;row++)for(let col=0;col<8;col++){const square=document.createElement('div');square.className=`chess-square ${(row+col)%2?'dark':'light'}`;if(row===0)square.textContent=pieces[col];else if(row===1)square.textContent='♟';else if(row===6)square.textContent='♙';else if(row===7)square.textContent=pieces[col].replace('♜','♖').replace('♞','♘').replace('♝','♗').replace('♛','♕').replace('♚','♔');chess.appendChild(square)}

// Snake and ladders
const board=$('#snakeBoard');let position=1;
for(let row=9;row>=0;row--)for(let col=0;col<10;col++){const number=row%2===1?row*10+(10-col):row*10+col+1;const cell=document.createElement('div');cell.className='snake-cell';if(number===4||number===28||number===51||number===70)cell.classList.add('ladder');cell.dataset.position=number;cell.textContent=number;board.appendChild(cell)}
function renderPosition(){document.querySelectorAll('.snake-cell').forEach(c=>c.classList.toggle('active',Number(c.dataset.position)===position));$('#snakeStatus').textContent=`You are at ${position}`}
renderPosition();
$('#rollDice').addEventListener('click',()=>{const roll=Math.floor(Math.random()*6)+1;$('#diceValue').textContent=`🎲 ${roll}`;position=Math.min(100,position+roll);const ladders={4:25,28:56,51:67,70:92};const snakes={37:15,62:18,84:42,98:79};if(ladders[position])position=ladders[position];if(snakes[position])position=snakes[position];if(position===100)$('#snakeStatus').textContent='You won!';else renderPosition()});

// Joke API
async function loadJoke(){try{const response=await fetch('https://official-joke-api.appspot.com/random_joke');const joke=await response.json();$('#jokeText').textContent=`${joke.setup} — ${joke.punchline}`}catch(e){$('#jokeText').textContent='Could not load a joke. Please try again.'}}loadJoke();$('#jokeButton').addEventListener('click',loadJoke);

// University API
async function loadUniversities(country){const list=$('#universityList');list.innerHTML='<p>Loading...</p>';try{const response=await fetch(`https://universities.hipolabs.com/search?country=${encodeURIComponent(country)}`);const universities=(await response.json()).slice(0,20);list.innerHTML=universities.length?universities.map(u=>`<div class="university-row"><strong>${u.name}</strong><br><a href="${u.web_pages[0]}" target="_blank">${u.web_pages[0]}</a><br><small>${u['state-province']||country}</small></div>`).join(''):'<p>No universities found.</p>'}catch(e){list.innerHTML='<p>Unable to load universities.</p>'}}loadUniversities('India');$('#universityForm').addEventListener('submit',e=>{e.preventEvent?.();e.preventDefault();loadUniversities($('#countryInput').value.trim())});

// Product REST API
async function loadProducts(){const response=await fetch('/api/products');const products=await response.json();const list=$('#productList');list.innerHTML=products.map(p=>`<div class="product-item"><div><strong>${p.name}</strong><br><small>${p.description||'No description'}</small></div><strong>₹${p.price}</strong><button class="delete-product" data-id="${p.id}">×</button></div>`).join('');document.querySelectorAll('.delete-product').forEach(button=>button.addEventListener('click',async()=>{await fetch('/api/products/'+button.dataset.id,{method:'DELETE'});loadProducts();renderStore()}));}
$('#productForm').addEventListener('submit',async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));await fetch('/api/products',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});e.target.reset();loadProducts();renderStore()});loadProducts();

// Store demo
let cart=[];let orders=[];
async function renderStore(){const response=await fetch('/api/products');const products=await response.json();const icons=['🎧','⌚','⌨️','📱','🎮','📷'];$('#storeGrid').innerHTML=products.map((p,i)=>`<article class="store-card"><div class="store-image">${icons[i%icons.length]}</div><h3>${p.name}</h3><p>⭐ ${p.rating||4.5}</p><strong>₹${p.price}</strong><button class="primary add-cart" data-id="${p.id}" style="display:block;margin-top:12px">Add to cart</button></article>`).join('');document.querySelectorAll('.add-cart').forEach(button=>button.addEventListener('click',()=>{cart.push(products.find(p=>p.id===Number(button.dataset.id)));$('#cartCount').textContent=cart.length}))}
renderStore();
$('#checkoutButton').addEventListener('click',()=>{if(!cart.length)return alert('Your cart is empty');const total=cart.reduce((sum,p)=>sum+p.price,0);orders.push({id:Date.now(),total,items:cart.length});cart=[];$('#cartCount').textContent='0';renderOrders();alert(`Payment successful! Paid ₹${total}`)});
function renderOrders(){
  const orderMarkup = orders.map(o => '<div class="product-item"><strong>Order #' + String(o.id).slice(-6) + '</strong><span>' + o.items + ' items</span><strong>₹' + o.total + '</strong></div>').join('');
  $('#orderSection').innerHTML = '<h3>Successful orders</h3>' + (orderMarkup || '<p>No orders yet.</p>');
}
