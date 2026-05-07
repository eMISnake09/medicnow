let carrito = [];
let usuario = JSON.parse(localStorage.getItem("usuario"));

let productosGlobal = [];

const productosContainer = document.getElementById("productos");

async function cargar() {
  const res = await fetch("http://localhost:3000/medicamentos");
  productosGlobal = await res.json();
  render(productosGlobal);
}

function render(lista) {
  productosContainer.innerHTML = "";

  lista.forEach(p => {
    productosContainer.innerHTML += `
      <div class="card">
        <div class="badge">Popular</div>
        <img src="${p.imagen}">
        <div class="card-content">
          <h3>${p.nombre}</h3>
          <div class="price">$${p.precio}</div>
          <button onclick='agregar(${JSON.stringify(p)})'>
            Agregar al carrito
          </button>
        </div>
      </div>
    `;
  });
}

/* BUSCADOR */
function buscar(texto) {
  const filtrados = productosGlobal.filter(p =>
    p.nombre.toLowerCase().includes(texto.toLowerCase())
  );
  render(filtrados);
}

/* CARRITO */
function agregar(p) {
  carrito.push(p);
  document.getElementById("cart-count").innerText = carrito.length;
  actualizarCarrito();
}

function actualizarCarrito() {
  let cont = document.getElementById("cart-items");
  let total = 0;

  cont.innerHTML = "";

  carrito.forEach(p => {
    total += p.precio;
    cont.innerHTML += `<p>${p.nombre} - $${p.precio}</p>`;
  });

  document.getElementById("cart-total").innerText = total;
}

function toggleCart() {
  document.getElementById("cart-modal").classList.toggle("active");
}

/* COMPRA */
async function finalizarCompra() {

  if (!usuario) return alert("Inicia sesión primero");

  await fetch("http://localhost:3000/pedido", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usuario, carrito })
  });

  alert("Compra realizada 🎉");

  carrito = [];
  actualizarCarrito();
  document.getElementById("cart-count").innerText = 0;
}

/* LOGIN SIMPLE */
function login() {
  alert("Ya lo tienes en backend (puedes abrir modal si quieres)");
}

/* USER */
function actualizarUI() {
  document.getElementById("user-info").innerText =
    usuario ? "👤 " + usuario.nombre : "Invitado";
}

cargar();
actualizarUI();
