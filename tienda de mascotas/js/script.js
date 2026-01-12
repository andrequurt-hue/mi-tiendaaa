const PASSWORD_ADMIN = "Mascotas2026";

let productos = JSON.parse(localStorage.getItem("productos")) || [];
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function loginAdmin() {
  const pass = document.getElementById("password").value;
  if (pass === PASSWORD_ADMIN) {
    localStorage.setItem("admin", "true");
    mostrarPanel();
  } else {
    alert("Contraseña incorrecta");
  }
}

function mostrarPanel() {
  document.getElementById("login-admin").style.display = "none";
  document.getElementById("panel-admin").style.display = "block";
  cargarAdmin();
}

if (localStorage.getItem("admin") === "true") {
  mostrarPanel();
}

function logoutAdmin() {
  localStorage.removeItem("admin");
  location.reload();
}

function agregarProducto() {
  const nombre = document.getElementById("nombre").value;
  const descripcion = document.getElementById("descripcion").value;
  const precio = document.getElementById("precio").value;
  const stock = document.getElementById("stock").value;

  if (!nombre || !descripcion || !precio || !stock) {
    alert("Completa todos los campos");
    return;
  }

  const producto = {
    id: Date.now(),
    nombre,
    descripcion,
    precio: Number(precio),
    stock: Number(stock),
    imagen: nombre.toLowerCase().replace(/ /g, "-") + ".png"
  };

  productos.push(producto);
  localStorage.setItem("productos", JSON.stringify(productos));

  document.getElementById("nombre").value = "";
  document.getElementById("descripcion").value = "";
  document.getElementById("precio").value = "";
  document.getElementById("stock").value = "";

  cargarAdmin();
  cargarCatalogo();
}

function cargarAdmin() {
  const cont = document.getElementById("lista-admin");
  if (!cont) return;
  cont.innerHTML = "";

  productos.forEach((p, i) => {
    cont.innerHTML += `
      <div>
        ${p.nombre} - Bs ${p.precio}
        <button onclick="eliminarProducto(${i})">X</button>
      </div>`;
  });
}

function eliminarProducto(i) {
  productos.splice(i, 1);
  localStorage.setItem("productos", JSON.stringify(productos));
  cargarAdmin();
  cargarCatalogo();
}

function cargarCatalogo() {
  const cont = document.getElementById("lista-productos");
  if (!cont) return;
  cont.innerHTML = "";

  productos.forEach(p => {
    cont.innerHTML += `
      <div class="card">
        <img src="img/${p.imagen}" class="img-producto">
        <h3>${p.nombre}</h3>
        <p>${p.descripcion}</p>
        <p>Bs ${p.precio}</p>
        <button onclick="agregarCarrito(${p.id})">Agregar</button>
      </div>`;
  });
}

function agregarCarrito(id) {
  const p = productos.find(x => x.id === id);
  carrito.push(p);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  alert("Agregado al carrito");
}

function cargarCarrito() {
  const cont = document.getElementById("carrito");
  const totalEl = document.getElementById("total");
  const btn = document.getElementById("btn-whatsapp");
  if (!cont) return;

  cont.innerHTML = "";
  let total = 0;
  let msg = "Hola quiero comprar:%0A";

  carrito.forEach((p, i) => {
    total += p.precio;
    msg += `- ${p.nombre} Bs ${p.precio}%0A`;
    cont.innerHTML += `
      <div>${p.nombre} - Bs ${p.precio}
      <button onclick="eliminarCarrito(${i})">X</button></div>`;
  });

  totalEl.innerText = total;
  btn.href = `https://wa.me/591XXXXXXXXX?text=${msg}%0ATotal Bs ${total}`;
}

function eliminarCarrito(i) {
  carrito.splice(i, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  cargarCarrito();
}

cargarCatalogo();
cargarCarrito();