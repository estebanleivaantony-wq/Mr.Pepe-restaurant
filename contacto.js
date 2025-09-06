// ---------------------------
// LOCALSTORAGE CARRITO
// ---------------------------
const CART_KEY="MRPEPE_CART";
let cart=JSON.parse(localStorage.getItem(CART_KEY))||[];
const cartCount=document.getElementById("cartCount");
function updateCartCount(){ cartCount.textContent=cart.reduce((s,i)=>s+i.qty,0); }
updateCartCount();

// ---------------------------
// HEADER CART MODAL (igual a otros)
// ---------------------------
const cartBtn=document.getElementById("cartBtn");
const cartModal=document.getElementById("cartModal");
const overlay=document.getElementById("overlay");

function renderCartModal(){
  cartModal.innerHTML="<h3>Carrito</h3>";
  if(cart.length===0){cartModal.innerHTML+="<p>Tu carrito está vacío</p>";return;}
  cart.forEach((item,i)=>{
    const row=document.createElement("div");
    row.className="cart-item";
    row.innerHTML=`
      <img src="${item.img}" width="40">
      <div><strong>${item.name}</strong><br>S/ ${item.price}</div>
      <div class="cart-controls">
        <button class="btn-qty" data-act="dec" data-i="${i}">-</button>
        <span>${item.qty}</span>
        <button class="btn-qty" data-act="inc" data-i="${i}">+</button>
        <button class="btn-del" data-act="del" data-i="${i}">x</button>
      </div>`;
    cartModal.appendChild(row);
  });
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  cartModal.innerHTML+=`<p><strong>Total: S/ ${total.toFixed(2)}</strong></p>
  <button id="clearCart">Vaciar</button><button id="closeCart">Cerrar</button>`;
  
  cartModal.querySelectorAll("button[data-act]").forEach(btn=>{
    btn.onclick=()=>{
      const i=+btn.dataset.i;
      if(btn.dataset.act==="dec"&&cart[i].qty>1)cart[i].qty--;
      else if(btn.dataset.act==="inc")cart[i].qty++;
      else if(btn.dataset.act==="del")cart.splice(i,1);
      localStorage.setItem(CART_KEY,JSON.stringify(cart));
      updateCartCount();renderCartModal();
    };
  });
  document.getElementById("clearCart").onclick=()=>{cart=[];localStorage.setItem(CART_KEY,"[]");updateCartCount();renderCartModal();};
  document.getElementById("closeCart").onclick=()=>{cartModal.classList.add("hidden");overlay.classList.add("hidden");};
}
cartBtn.onclick=()=>{renderCartModal();cartModal.classList.remove("hidden");overlay.classList.remove("hidden");};
overlay.onclick=()=>{cartModal.classList.add("hidden");overlay.classList.add("hidden");};

// ---------------------------
// FORM CONTACTO
// ---------------------------
document.getElementById("contactForm").onsubmit=(e)=>{
  e.preventDefault();
  alert("Gracias por tu mensaje, pronto nos pondremos en contacto.");
  e.target.reset();
};

// ---------------------------
// FORMULARIO DE RESEÑAS
// ---------------------------
const REVIEWS_KEY="MRPEPE_REVIEWS";
let reviews=JSON.parse(localStorage.getItem(REVIEWS_KEY))||[];
const reviewsList=document.getElementById("reviewsList");

function renderReviews(){
  reviewsList.innerHTML="";
  if(reviews.length===0){
    reviewsList.innerHTML="<p>No hay reseñas todavía. ¡Sé el primero en opinar!</p>";
    return;
  }
  reviews.forEach(r=>{
    const div=document.createElement("div");
    div.className="review";
    div.innerHTML=`<strong>${r.name}</strong> 
      <span class="stars">${"⭐".repeat(r.stars)}</span>
      <p>${r.comment}</p>`;
    reviewsList.appendChild(div);
  });
}
renderReviews();

document.getElementById("reviewForm").onsubmit=(e)=>{
  e.preventDefault();
  const name=document.getElementById("rName").value;
  const stars=parseInt(document.getElementById("rStars").value);
  const comment=document.getElementById("rComment").value;
  reviews.push({name,stars,comment});
  localStorage.setItem(REVIEWS_KEY,JSON.stringify(reviews));
  renderReviews();
  e.target.reset();
};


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
