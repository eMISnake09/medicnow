const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const USERS_FILE = "./data/users.json";

/* MEDICAMENTOS */
const medicamentos = [
  {
    id: 1,
    nombre: "Paracetamol",
    precio: 80,
    imagen: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88"
  },
  {
    id: 2,
    nombre: "Ibuprofeno",
    precio: 120,
    imagen: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2"
  },
  {
    id: 3,
    nombre: "Vitamina C",
    precio: 95,
    imagen: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843"
  },
  {
    id: 4,
    nombre: "Aspirina",
    precio: 75,
    imagen: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de"
  },
  {
    id: 5,
    nombre: "Omeprazol",
    precio: 110,
    imagen: "https://images.unsplash.com/photo-1628771065518-0d82f1938462"
  }
];

/* GET MEDICAMENTOS */
app.get("/medicamentos", (req, res) => {
  res.json(medicamentos);
});

/* PEDIDOS */
app.post("/pedido", (req, res) => {
  const pedido = req.body;

  fs.appendFileSync(
    "./data/pedidos.txt",
    JSON.stringify(pedido) + "\n"
  );

  res.json({ mensaje: "Pedido recibido" });
});

/* REGISTRO */
app.post("/register", (req, res) => {
  const { nombre, correo, password } = req.body;

  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));

  const existe = users.find(u => u.correo === correo);

  if (existe) {
    return res.status(400).json({ mensaje: "Usuario ya existe" });
  }

  users.push({ nombre, correo, password });

  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

  res.json({ mensaje: "Usuario registrado" });
});

/* LOGIN */
app.post("/login", (req, res) => {
  const { correo, password } = req.body;

  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));

  const usuario = users.find(
    u => u.correo === correo && u.password === password
  );

  if (!usuario) {
    return res.status(401).json({ mensaje: "Credenciales incorrectas" });
  }

  res.json({ mensaje: "Login exitoso", usuario });
});

app.listen(PORT, () => {
  console.log(`Servidor funcionando en puerto ${PORT}`);
});
