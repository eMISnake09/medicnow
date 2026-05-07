let carrito = [];
let usuario = JSON.parse(localStorage.getItem("usuario"));

const productosContainer = document.getElementById("productos");

async function cargar() {
  const res = await fetch("http://localhost:3000/medicamentos");
  const data = await res.json();

  data.forEach(p => {
    productosContainer.innerHTML += `
      <div class="card">
        <img src="${p.imagen}">
        <div class="card-content">
          <h3>${p.nombre}</h3>
          <p>$${p.precio}</p>
          <button onclick='agregar(${JSON.stringify(p)})'>Agregar</button>
        </div>
      </div>
    `;
  });
}

function agregar(p) {
  carrito.push(p);
  document.getElementById("cart-count").innerText = carrito.length;
}

function toggleCart() {
  document.getElementById("cart-modal").classList.toggle("active");
}

function actualizarUI() {
  document.getElementById("user-info").innerText =
    usuario ? "👤 " + usuario.nombre : "No login";
}

async function login() {
  const correo = document.getElementById("correo").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:3000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ correo, password })
  });

  const data = await res.json();

  if (res.ok) {
    usuario = data.usuario;
    localStorage.setItem("usuario", JSON.stringify(usuario));
    alert("Bienvenido");
  } else {
    alert(data.mensaje);
  }
}

async function register() {
  const correo = document.getElementById("correo").value;
  const password = document.getElementById("password").value;

  await fetch("http://localhost:3000/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre: "User", correo, password })
  });

  alert("Usuario creado");
}

async function finalizarCompra() {
  if (!usuario) return alert("Login primero");

  await fetch("http://localhost:3000/pedido", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usuario, carrito })
  });

  alert("Compra realizada");
  carrito = [];
}

cargar();
actualizarUI();
