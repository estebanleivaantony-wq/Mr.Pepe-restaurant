// ---------------------------
// DATOS DE PRODUCTOS
// ---------------------------
const products = [
  // Pollos
  {name:"Pollo entero a la brasa", category:"pollos", price:55, img:"https://jameaperu.com/assets/images/pollo-a-la-brasa_800x534.webp", featured:true},
  {name:"1/4 Pollo a la brasa", category:"pollos", price:15, img:"https://compraenuna.pe/vendedor/upload/imagen/producto/1-4-de-pollo-a-la-brasa-240000000003_20241209_223427.jpg", featured:true},
  {name:"1/8 Pollo a la brasa", category:"pollos", price:10, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0M9aFx8LQcwTCOKqdpreDAXxJQacdv7JD1w&s"},
  {name:"Pollo entero broaster", category:"pollos", price:60, img:"https://jameaperu.com/assets/images/pollo-broaster_800x534.webp"},
  {name:"1/4 Pollo broaster", category:"pollos", price:18, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfVyEfHaxdqtaapeQEFjGCLI48M-oh3iYtvg&s"},
  {name:"1/4 Mostraso broaster", category:"pollos", price:22, img:"https://static.wixstatic.com/media/9e30c4_62415b5eb8184585a08b6ef688da7402~mv2.jpg/v1/fill/w_480,h_322,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/9e30c4_62415b5eb8184585a08b6ef688da7402~mv2.jpg", featured:true},
  {name:"1/4 Mostraso brasa", category:"pollos", price:20, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_0VDo68iPosoPgEXgWDH2nPHcKVfaLZxykA&s"},
  {name:"1/4 Salchibrasa", category:"pollos", price:18, img:"https://tofuu.getjusto.com/orioneat-local/resized2/eSfgMap5LQa8jdbtv-2400-x.webp"},
  {name:"Salchipapa", category:"pollos", price:14, img:"https://imag.bonviveur.com/emplatado-final-de-las-salchipapas.jpg"},
  {name:"Porción de papas", category:"pollos", price:7, img:"https://donvito.pe/wp-content/uploads/2020/05/porcion_de_papas_don_vito.jpg"},
  {name:"Choripapas", category:"pollos", price:17, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcMDqw8i-mxESXw6w9IJyrm7jER3wsuTlzhPLRQfDMXSPn-1Rf6R_p6PNxRI2bv2Twn7k&usqp=CAU", featured:true},
  {name:"nugguets de pollo", category:"pollos", price:19, img:"https://auralg.com/cdn/shop/products/NuggetsconpapasAura.jpg?v=1659729024&width=2048", featured:true},

  // Parrillas
  {name:"Parrilla de pollo", category:"parrillas", price:30, img:"https://www.shutterstock.com/image-photo/grilled-chicken-breast-fries-salad-260nw-125859374.jpg"},
  {name:"Parrilla mixta", category:"parrillas", price:45, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5JD2uKYpxxvHQc1jLcrBzdYdX-pOQHNtYrg&s", featured:true},
  {name:"Parrilla de carne", category:"parrillas", price:40, img:"https://cdn.pixabay.com/photo/2020/04/27/06/08/beef-5098287_1280.jpg"},
  {name:"Anticuchos", category:"parrillas", price:20, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEer6pG_cCX4STzDKBlvqgZZx_W3e0cXqOnw&s", featured:true},
  
  // Jugos
  {name:"Chicha morada", category:"jugos", price:8, img:"https://tofuu.getjusto.com/orioneat-local/resized2/Dq2a9m4rfFWNFDPuP-2400-x.webp"},
  {name:"Jugo de maracuyá", category:"jugos", price:8, img:"https://tofuu.getjusto.com/orioneat-local/resized2/jD6q82BE8umGoS276-2400-x.webp"},
  {name:"Limonada", category:"jugos", price:6, img:"https://peopleenespanol.com/thmb/em83Twz8Upw0ktCiE09nKqnu-SY=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/8714519b-06f8-4298-b9b0-d4137486666e-489367376f8f49f28aaf0d7e67a8f90c.jpg"},
  {name:"Jugo de naranja", category:"jugos", price:9, img:"https://cdn.milenio.com/uploads/media/2021/08/08/razon-debes-beber-jugo-naranja.jpg"},
  {name:"Jugo de piña", category:"jugos", price:7, img:"https://www.cocinadominicana.com/wp-content/uploads/2007/02/recipe-pera-pina-rice-pineapple-drink-ClaraGon2177.jpg"},
  
  // Gaseosas
  {name:"Coca Cola", category:"gaseosas", price:4.5, img:"https://www.lansgrupo.com/wp-content/uploads/2022/06/Coca-Cola-2.25-L-Bottle.jpg", featured:true},
  {name:"Inca Kola", category:"gaseosas", price:4.5, img:"https://frankoschicken.pe/wp-content/uploads/2022/05/ICA-KOLA-600ML-1200X1200-1.jpg", featured:true},
  {name:"Pepsi", category:"gaseosas", price:3, img:"https://dojiw2m9tvv09.cloudfront.net/53648/product/sintitulo8148.png"},
  {name:"Fanta", category:"gaseosas", price:2, img:"https://socialdrinks.pe/wp-content/uploads/2022/09/989_gldKg0uoHyX7lLzsO956GfYH9cbNPKl8LX2BouDx.png"},
  {name:"Sprite", category:"gaseosas", price:3, img:"https://www.coca-cola.com/content/dam/onexp/pe/es/brands/sprite/sprite_500ml.jpg"},

  // Postres
  {name:"Gelatina", category:"postres", price:3, img:"https://resizer.glanacion.com/resizer/v2/la-gelatina-es-una-proteina-hecha-de-colageno-DWMUHKZMKJFZ3J5BTVLCSX3KXM.jpg?auth=9949660ffcff3d920e127744c9f885aec71128ab7ac9f47ab53e4cb497eeb3cc&width=1200&quality=70&smart=false&height=910"},
  {name:"Helado", category:"postres", price:7, img:"https://www.shutterstock.com/image-photo/three-glasses-ice-cream-strawberry-260nw-2463468307.jpg", featured:true},
  {name:"Torta de 3 leches", category:"postres", price:6.5, img:"https://cuk-it.com/wp-content/uploads/2022/05/tres-leches-ig01-819x1024.webp"},
  {name:"Torta de chocolate", category:"postres", price:6.5, img:"https://cdn0.recetasgratis.net/es/posts/4/8/8/torta_humeda_de_chocolate_decorada_47884_orig.jpg", featured:true},
  {name:"Pudín", category:"postres", price:6, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtL4FH_2qXJ5-LNw-KcXRkNW_AhjRZzJvQOw&s"},
  {name:"Marmoleado", category:"postres", price:5.5, img:"https://imag.bonviveur.com/bizcocho-marmolado-casero.jpg"},
  {name:"Cheesecake", category:"postres", price:10, img:"https://www.recetasnestle.com.ec/sites/default/files/styles/recipe_detail_desktop_new/public/srh_recipes/7f9ebeaceea909a80306da27f0495c59.jpg?itok=_Xp6MoSe", featured:true},
  {name:"Pie de manzana", category:"postres", price:4, img:"https://recetasdecocina.elmundo.es/wp-content/uploads/2024/11/apple-pie-1024x683.jpg"}
];

// ---------------------------
// LOCALSTORAGE DEL CARRITO
// ---------------------------
const CART_KEY="MRPEPE_CART";
const USER_KEY="MRPEPE_USER";
let cart=JSON.parse(localStorage.getItem(CART_KEY))||[];
let user=JSON.parse(localStorage.getItem(USER_KEY))||null;

const cartCount=document.getElementById("cartCount");
function updateCartCount(){
  cartCount.textContent=cart.reduce((s,i)=>s+i.qty,0);
}
updateCartCount();

// ---------------------------
// RENDER PRODUCTOS EN GRID
// ---------------------------
const grid=document.getElementById("productGrid");
function renderProducts(list){
  grid.innerHTML="";
  list.forEach(p=>{
    const card=document.createElement("article");
    card.className="card";
    card.innerHTML=`
      ${p.featured?'<div class="badge">⭐ Destacado</div>':""}
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <span class="category">${p.category}</span>
      <span class="price">S/ ${p.price.toFixed(2)}</span>
      <div class="quantity">
        <button class="dec">-</button>
        <input type="text" value="1" readonly style="width:30px;text-align:center;">
        <button class="inc">+</button>
      </div>
      <button class="addCart">Añadir</button>`;
    grid.appendChild(card);

    let qty=1;
    const input=card.querySelector("input");
    card.querySelector(".dec").onclick=()=>{if(qty>1){qty--;input.value=qty;}};
    card.querySelector(".inc").onclick=()=>{qty++;input.value=qty;};
    card.querySelector(".addCart").onclick=()=>{
  const item=cart.find(i=>i.name===p.name);
  if(item) item.qty+=qty;
  else cart.push({...p,qty});
  localStorage.setItem(CART_KEY,JSON.stringify(cart));
  updateCartCount();
  // ❌ Quitamos el alert(), ahora no aparece nada
  // alert(${p.name} agregado (${qty}));
};

  });
}
renderProducts(products);

// ---------------------------
// FILTROS
// ---------------------------
const searchInput=document.getElementById("searchInput");
const categoryFilter=document.getElementById("categoryFilter");
const sortFilter=document.getElementById("sortFilter");

function applyFilters(){
  let list=[...products];
  const search=searchInput.value.toLowerCase();
  const cat=categoryFilter.value;
  const sort=sortFilter.value;

  if(search) list=list.filter(p=>p.name.toLowerCase().includes(search));
  if(cat!=="all") list=list.filter(p=>p.category===cat);
  if(sort==="asc") list.sort((a,b)=>a.price-b.price);
  if(sort==="desc") list.sort((a,b)=>b.price-a.price);

  renderProducts(list);
}

searchInput.oninput=applyFilters;
categoryFilter.onchange=applyFilters;
sortFilter.onchange=applyFilters;

// ---------------------------
// MODAL DEL CARRITO Y USUARIO
// ---------------------------
const cartBtn=document.getElementById("cartBtn");
const cartModal=document.getElementById("cartModal");
const overlay=document.getElementById("overlay");
const userBtn=document.getElementById("userBtn");
const userModal=document.getElementById("userModal");
const closeUser=document.getElementById("closeUser");
const saveUser=document.getElementById("saveUser");
const userName=document.getElementById("userName");
const userPhone=document.getElementById("userPhone");

function renderCart(){
  cartModal.innerHTML="<h3>Carrito</h3>";
  if(cart.length===0){cartModal.innerHTML+="<p>Tu carrito está vacío</p>";return;}
  cart.forEach((item,i)=>{
    const row=document.createElement("div");
    row.className="cart-item";
    row.innerHTML=`
      <img src="${item.img}" width="50">
      <div><strong>${item.name}</strong><br>S/ ${item.price}</div>
      <div class="cart-controls">
        <button data-act="dec" data-i="${i}">-</button>
        <span>${item.qty}</span>
        <button data-act="inc" data-i="${i}">+</button>
        <button data-act="del" data-i="${i}">x</button>
      </div>`;
    cartModal.appendChild(row);
  });
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  cartModal.innerHTML+=`<p><strong>Total: S/ ${total.toFixed(2)}</strong></p>
  <button id="clearCart">Vaciar</button>
  <button id="payCart">Pagar</button>
  <button id="closeCart">Cerrar</button>`;

  // Eventos
  cartModal.querySelectorAll("button[data-act]").forEach(btn=>{
    btn.onclick=()=>{
      const i=+btn.dataset.i;
      if(btn.dataset.act==="dec"&&cart[i].qty>1)cart[i].qty--;
      else if(btn.dataset.act==="inc")cart[i].qty++;
      else if(btn.dataset.act==="del")cart.splice(i,1);
      localStorage.setItem(CART_KEY,JSON.stringify(cart));
      updateCartCount();renderCart();
    };
  });
  document.getElementById("clearCart").onclick=()=>{
    cart=[];localStorage.setItem(CART_KEY,"[]");updateCartCount();renderCart();
  };
  document.getElementById("payCart").onclick=()=>alert("Aquí se genera la boleta en PDF");
  document.getElementById("closeCart").onclick=()=>{cartModal.classList.add("hidden");overlay.classList.add("hidden");};
}

cartBtn.onclick=()=>{renderCart();cartModal.classList.remove("hidden");overlay.classList.remove("hidden");};
overlay.onclick=()=>{cartModal.classList.add("hidden");userModal.classList.add("hidden");overlay.classList.add("hidden");};
userBtn.onclick=()=>{userModal.classList.remove("hidden");overlay.classList.remove("hidden");};
closeUser.onclick=()=>{userModal.classList.add("hidden");overlay.classList.add("hidden");};
saveUser.onclick=()=>{
  if(userName.value.trim()){
    localStorage.setItem(USER_KEY,JSON.stringify({name:userName.value,phone:userPhone.value}));
    alert("Usuario guardado");
    userModal.classList.add("hidden");overlay.classList.add("hidden");
  } else alert("Completa tu nombre");
};

// ---------------------------
// PROTECCIÓN BÁSICA
// ---------------------------
document.addEventListener("contextmenu",e=>e.preventDefault());
document.addEventListener("keydown",e=>{if(e.key==="F12")e.preventDefault();});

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
