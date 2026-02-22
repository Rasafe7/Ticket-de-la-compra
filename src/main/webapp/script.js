/**
 * 
 */
class Producto {
	constructor(nombre, coste) {
		this.nombre = nombre;
		this.cantidad = 1;
		this.coste = coste;
	}

	aumentarCantidad() {
		this.cantidad += 1;
	}

	obtenerTotal() {
		return this.coste * this.cantidad;
	}
}

class Carrito {
	constructor() {
		this.id = Math.floor(Math.random() * 500) + 1;
		this.listaProductos = [];
	}

	agregarProducto(nombre, coste) {
		let productoExistente = this.listaProductos.find(
			producto => producto.nombre === nombre
		);

		if (productoExistente) {
			productoExistente.aumentarCantidad();
		} else {
			const nuevoProducto = new Producto(nombre, coste);
			this.listaProductos.push(nuevoProducto);
		}

		this.escribirCarrito();
		this.guardarEnMemoria();
	}

	calcularTotal() {
		let total = 0;
		for (let producto of this.listaProductos) {
			total += producto.obtenerTotal();
		}
		return total;
	}

	escribirCarrito() {
		const tbody = document.getElementById("tbodyCarrito");
		const totalCelda = document.getElementById("totalCarrito");
		tbody.innerHTML = "";

		for (let producto of this.listaProductos) {
			const fila = document.createElement("tr");

			const celdaNombre = document.createElement("td");
			celdaNombre.textContent = producto.nombre;

			const celdaCantidad = document.createElement("td");
			celdaCantidad.textContent = producto.cantidad;

			const celdaCoste = document.createElement("td");
			celdaCoste.textContent = producto.obtenerTotal().toFixed(2) + " €";

			fila.appendChild(celdaNombre);
			fila.appendChild(celdaCantidad);
			fila.appendChild(celdaCoste);

			tbody.appendChild(fila);
		}

		totalCelda.textContent = this.calcularTotal().toFixed(2) + " €";
	}

	guardarEnMemoria() {
		localStorage.setItem("carrito", JSON.stringify(this.listaProductos));
	}

	cargarDeMemoria() {
		const datos = localStorage.getItem("carrito");
		if (datos) {
			const lista = JSON.parse(datos);
			this.listaProductos = [];

			for (let p of lista) {
				const producto = new Producto(p.nombre, p.coste);
				producto.cantidad = p.cantidad;
				this.listaProductos.push(producto);
			}

			this.escribirCarrito();
		}
	}
}

const carrito = new Carrito();
carrito.cargarDeMemoria();

const productos = [
	["Monster Verde", 1.15],
	["Monster Azul", 1],
	["Monster Rojo", 1],
	["Monster Blanco", 1.15],
	["Monster Mango", 0.5],
	["Monster Rosa", 1.30],
	["Monster Amarillo", 1],
	["Monster Ultra", 1.30]
];

for (let i = 0; i < productos.length; i++) {
	const boton = document.getElementById("boton" + (i + 1));
	boton.dataset.nombre = productos[i][0];
	boton.dataset.coste = productos[i][1];

	boton.addEventListener('click', (e) => {
		const nombre = e.target.dataset.nombre;
		const coste = Number(e.target.dataset.coste);
		carrito.agregarProducto(nombre, coste);
	});
}

const botonVaciar = document.getElementById("vaciarCarrito");

botonVaciar.addEventListener('click', () => {
    carrito.listaProductos = []; // Vacía la lista de productos
    carrito.escribirCarrito();   // Actualiza la tabla y total
    localStorage.removeItem("carrito"); // Borra la persistencia
});