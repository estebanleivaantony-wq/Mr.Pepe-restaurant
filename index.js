// Claves en localStorage
const CART_KEY = "MRPEPE_CART";
const USER_KEY = "MRPEPE_USER";

// Elementos
const cartBtn = document.getElementById("cartBtn");
const userBtn = document.getElementById("userBtn");
const cartModal = document.getElementById("cartModal");
const userModal = document.getElementById("userModal");
const overlay = document.getElementById("overlay");
const saveUserBtn = document.getElementById("saveUser");
const closeUserBtn = document.getElementById("closeUser");
const userName = document.getElementById("userName");
const userPhone = document.getElementById("userPhone");
const cartCount = document.getElementById("cartCount");

// Estado inicial
let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
let user = JSON.parse(localStorage.getItem(USER_KEY)) || null;

// Actualizar contador carrito
function updateCartCount(){
  cartCount.textContent = cart.reduce((sum, item)=> sum + item.qty, 0);
}
updateCartCount();

// Render carrito
function renderCart(){
  cartModal.innerHTML = "<h3>Carrito</h3>";
  if(cart.length===0){
    cartModal.innerHTML += "<p>Tu carrito está vacío</p>";
    return;
  }
  cart.forEach((item,i)=>{
    const row = document.createElement("div");
    row.className="cart-item";
    row.innerHTML=`
      <img src="${item.img||'https://picsum.photos/50'}" alt="${item.name}">
      <div>
        <strong>${item.name}</strong><br>
        <small>S/ ${item.price}</small>
      </div>
      <div class="cart-controls">
        <button data-act="dec" data-i="${i}">-</button>
        <span>${item.qty}</span>
        <button data-act="inc" data-i="${i}">+</button>
        <button data-act="del" data-i="${i}">x</button>
      </div>`;
    cartModal.appendChild(row);
  });
  const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const actions=document.createElement("div");
  actions.innerHTML=`
    <p><strong>Total: S/ ${total.toFixed(2)}</strong></p>
    <button id="clearCart">Vaciar</button>
    
    <button id="closeCart">Cerrar</button>`;
  cartModal.appendChild(actions);
  // Eventos
  cartModal.querySelectorAll("button[data-act]").forEach(btn=>{
    btn.onclick=()=>{
      const i=+btn.dataset.i;
      if(btn.dataset.act==="dec"&&cart[i].qty>1)cart[i].qty--;
      else if(btn.dataset.act==="inc")cart[i].qty++;
      else if(btn.dataset.act==="del")cart.splice(i,1);
      localStorage.setItem(CART_KEY,JSON.stringify(cart));
      updateCartCount();renderCart();
    }
  });
  document.getElementById("clearCart").onclick=()=>{
    cart=[];localStorage.setItem(CART_KEY,"[]");updateCartCount();renderCart();
  };
  
  document.getElementById("closeCart").onclick=()=>{
    cartModal.classList.add("hidden");overlay.classList.add("hidden");
  };
}

// Abrir modales
cartBtn.onclick=()=>{renderCart();cartModal.classList.remove("hidden");overlay.classList.remove("hidden");};
userBtn.onclick=()=>{userModal.classList.remove("hidden");overlay.classList.remove("hidden");};

// Cerrar modales
overlay.onclick=()=>{
  cartModal.classList.add("hidden");
  userModal.classList.add("hidden");
  overlay.classList.add("hidden");
};
closeUserBtn.onclick=()=>{userModal.classList.add("hidden");overlay.classList.add("hidden");};

// Guardar usuario
saveUserBtn.onclick=()=>{
  if(userName.value.trim()){
    user={name:userName.value,phone:userPhone.value};
    localStorage.setItem(USER_KEY,JSON.stringify(user));
    alert("Usuario guardado");
    userModal.classList.add("hidden");overlay.classList.add("hidden");
  }else alert("Completa tu nombre");
};

// Protección básica
document.addEventListener("contextmenu",e=>e.preventDefault());
document.addEventListener("keydown",e=>{
  if(e.key==="F12")e.preventDefault();
});




// Bloquear clic derecho
document.addEventListener("contextmenu", e => {
  e.preventDefault();
  alert("No está permitido inspeccionar este sitio 🚫");
});

// Bloquear teclas como F12, Ctrl+Shift+I, Ctrl+U
document.addEventListener("keydown", e => {
  if (e.key === "F12" || 
     (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J")) ||
     (e.ctrlKey && e.key === "U")) {
    e.preventDefault();
    alert("Acceso restringido 🚫");
  }
});
