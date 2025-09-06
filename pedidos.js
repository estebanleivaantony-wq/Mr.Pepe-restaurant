// ---------------------------
// LOCALSTORAGE
// ---------------------------
const CART_KEY="MRPEPE_CART";
let cart=JSON.parse(localStorage.getItem(CART_KEY))||[];

const cartCount=document.getElementById("cartCount");
function updateCartCount(){
  cartCount.textContent=cart.reduce((s,i)=>s+i.qty,0);
}
updateCartCount();

// ---------------------------
// HEADER CART MODAL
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
    <button id="clearCart">Vaciar</button>
    <button id="closeCart">Cerrar</button>`;

  cartModal.querySelectorAll("button[data-act]").forEach(btn=>{
    btn.onclick=()=>{
      const i=+btn.dataset.i;
      if(btn.dataset.act==="dec"&&cart[i].qty>1)cart[i].qty--;
      else if(btn.dataset.act==="inc")cart[i].qty++;
      else if(btn.dataset.act==="del")cart.splice(i,1);
      localStorage.setItem(CART_KEY,JSON.stringify(cart));
      updateCartCount();renderCartModal();renderPedidoTable();
    };
  });
  document.getElementById("clearCart").onclick=()=>{
    cart=[];localStorage.setItem(CART_KEY,"[]");
    updateCartCount();renderCartModal();renderPedidoTable();
  };
  document.getElementById("closeCart").onclick=()=>{
    cartModal.classList.add("hidden");overlay.classList.add("hidden");
  };
}

cartBtn.onclick=()=>{renderCartModal();cartModal.classList.remove("hidden");overlay.classList.remove("hidden");};
overlay.onclick=()=>{cartModal.classList.add("hidden");overlay.classList.add("hidden");};

// ---------------------------
// TABLA "TU PEDIDO"
// ---------------------------
const pedidoBody=document.querySelector("#pedidoTable tbody");
const subtotalEl=document.getElementById("subtotal");
const deliveryEl=document.getElementById("delivery");
const totalEl=document.getElementById("total");
let deliveryCost=0;

function renderPedidoTable(){
  pedidoBody.innerHTML="";
  if(cart.length===0){
    pedidoBody.innerHTML=`<tr><td colspan="5">No hay productos en tu pedido</td></tr>`;
  } else {
    cart.forEach((item,i)=>{
      const tr=document.createElement("tr");
      tr.innerHTML=`
        <td>${item.name}</td>
        <td>
          <button data-act="dec" data-i="${i}">-</button>
          ${item.qty}
          <button data-act="inc" data-i="${i}">+</button>
        </td>
        <td>S/ ${item.price.toFixed(2)}</td>
        <td>S/ ${(item.price*item.qty).toFixed(2)}</td>
        <td><button data-act="del" data-i="${i}">x</button></td>`;
      pedidoBody.appendChild(tr);
    });
  }
  updateTotals();

  pedidoBody.querySelectorAll("button[data-act]").forEach(btn=>{
    btn.onclick=()=>{
      const i=+btn.dataset.i;
      if(btn.dataset.act==="dec"&&cart[i].qty>1)cart[i].qty--;
      else if(btn.dataset.act==="inc")cart[i].qty++;
      else if(btn.dataset.act==="del")cart.splice(i,1);
      localStorage.setItem(CART_KEY,JSON.stringify(cart));
      updateCartCount();renderPedidoTable();
    };
  });
}

function updateTotals(){
  const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0);
  subtotalEl.textContent=`S/ ${subtotal.toFixed(2)}`;
  deliveryEl.textContent=`S/ ${deliveryCost.toFixed(2)}`;
  totalEl.textContent=`S/ ${(subtotal+deliveryCost).toFixed(2)}`;
}

document.getElementById("vaciarPedido").onclick=()=>{
  cart=[];localStorage.setItem(CART_KEY,"[]");
  updateCartCount();renderPedidoTable();
};

renderPedidoTable();

// ---------------------------
// CHECKOUT FORM
// ---------------------------
const modeRadios=document.querySelectorAll("input[name=deliveryMode]");
modeRadios.forEach(r=>{
  r.onchange=()=>{
    if(r.value==="delivery"&&r.checked){
      document.querySelectorAll(".delivery-only").forEach(el=>el.classList.remove("hidden"));
      deliveryCost=5;
    } else if(r.value==="local"&&r.checked){
      document.querySelectorAll(".delivery-only").forEach(el=>el.classList.add("hidden"));
      deliveryCost=0;
    }
    updateTotals();
  };
});

// ---------------------------
// GENERAR PDF con LOGO + VACIAR CARRITO
// ---------------------------
document.getElementById("checkoutForm").onsubmit=(e)=>{
  e.preventDefault();

  const datosCliente = {
    nombre: document.getElementById("cName").value,
    dni: document.getElementById("cDni").value,
    telefono: document.getElementById("cPhone").value,
    direccion: document.getElementById("cAddress")?.value || "",
    distrito: document.getElementById("cDistrict")?.value || "",
    referencia: document.getElementById("cReference")?.value || ""
  };

  const fecha = new Date().toLocaleString();
  const numeroBoleta = "B001-" + String(Math.floor(Math.random()*100000)).padStart(5,"0");

  // tabla productos
  const body = [
    [{text:"Producto", bold:true}, {text:"Cant.", bold:true}, {text:"Precio", bold:true}, {text:"Subtotal", bold:true}]
  ];
  let subtotal=0;
  cart.forEach(item=>{
    const st=item.price*item.qty;
    subtotal+=st;
    body.push([item.name, item.qty, `S/ ${item.price.toFixed(2)}`, `S/ ${st.toFixed(2)}`]);
  });
  const total=subtotal+deliveryCost;

  const docDefinition={
    content:[
      {
  columns:[
    { text:"Mr. Pepe - El Rey del Broaster\nRUC: 20602953638", alignment:"left", margin:[0,20,0,0] }
  ]
},

      {text:"\nBOLETA ELECTRÓNICA", style:"header", alignment:"center"},
      {text:numeroBoleta, alignment:"center", margin:[0,0,0,10]},
      {text:`Fecha: ${fecha}`, margin:[0,0,0,10]},

      {text:"Datos del Cliente", style:"subheader"},
      {ul:[
        `Nombre: ${datosCliente.nombre}`,
        `DNI: ${datosCliente.dni}`,
        `Teléfono: ${datosCliente.telefono}`,
        datosCliente.direccion?`Dirección: ${datosCliente.direccion}`:"",
        datosCliente.distrito?`Distrito: ${datosCliente.distrito}`:"",
        datosCliente.referencia?`Referencia: ${datosCliente.referencia}`:""
      ].filter(Boolean), margin:[0,0,0,10]},

      {text:"Detalle del Pedido", style:"subheader"},
      {
        table:{widths:["*","auto","auto","auto"], body:body},
        layout:"lightHorizontalLines"
      },

      {
        alignment:"right",
        margin:[0,10,0,0],
        table:{
          widths:["*","auto"],
          body:[
            ["Subtotal:",`S/ ${subtotal.toFixed(2)}`],
            ["Delivery:",`S/ ${deliveryCost.toFixed(2)}`],
            [{text:"TOTAL VENTA:", bold:true},{text:`S/ ${total.toFixed(2)}`, bold:true}]
          ]
        },
        layout:"noBorders"
      },

      {text:"\nRepresentación impresa de la boleta electrónica\nGracias por su preferencia",alignment:"center",margin:[0,20,0,0],italics:true}
    ],
    styles:{
      header:{fontSize:16,bold:true},
      subheader:{fontSize:12,bold:true,margin:[0,10,0,5]}
    }
  };

  pdfMake.createPdf(docDefinition).download(`Boleta_${numeroBoleta}.pdf`);

  // 🔹 Vaciar carrito después de confirmar
  cart=[];
  localStorage.setItem(CART_KEY,"[]");
  updateCartCount();
  renderPedidoTable();
  renderCartModal();

  alert("✅ Pedido confirmado. Se descargó la boleta.");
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
