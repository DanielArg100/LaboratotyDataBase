const { all, get, run } = require("../DataBase/Consultas");

async function listarProductos() {
  const productos = await all("SELECT * FROM Productos");

  return productos;
}

async function buscarProductoPorId(id) {
  const producto = await get("SELECT * FROM Productos WHERE ID = ?", [id]);

  if (!producto) {
    throw new Error("Producto no encontrado");
  }

  return producto;
}

function crearProducto(nombre, precio, stock) {
  if (typeof nombre !== "string" || !nombre.trim()) throw new Error("Nombre de producto incorrecto");

  if (!Number.isFinite(precio) || precio <= 0)
    throw new Error("Precio de producto incorrecto");

  if (!Number.isInteger(stock) || stock < 0)
    throw new Error("Stock de producto incorrecto");

  return run("INSERT INTO Productos (Nombre, Precio, Stock) VALUES(?,?,?)", [
    nombre.trim(),
    precio,
    stock,
  ]);
}

async function actualizarProducto(id, nombre, precio, stock) {
  const producto = await get("SELECT * FROM Productos WHERE ID = ?", [id]);

  if (!producto) {
    throw new Error("Producto no encontado");
  }

  const nuevoNombre = nombre === undefined ? producto.Nombre : nombre;
  const nuevoPrecio = precio === undefined ? producto.Precio : precio;
  const nuevoStock = stock === undefined ? producto.Stock : stock;

  if (typeof nuevoNombre !== "string" || !nuevoNombre.trim())
    throw new Error("Nombre de producto incorrecto");
  if (!Number.isFinite(nuevoPrecio) || nuevoPrecio <= 0)
    throw new Error("Precio de producto incorrecto");
  if (!Number.isInteger(nuevoStock) || nuevoStock < 0)
    throw new Error("Stock de producto incorrecto");

  return run(
    "UPDATE Productos SET Nombre = ?, Precio = ?, Stock = ? WHERE ID = ?",
    [nuevoNombre.trim(), nuevoPrecio, nuevoStock, id],
  );
}

async function eliminarProducto(id) {
  const resultado = await run("DELETE FROM Productos WHERE ID = ?", [id]);
  if (resultado.changes === 0)
    throw new Error(`No existe un producto con el ID: ${id}`);
  return resultado;
}

module.exports = {
  listarProductos,
  buscarProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
};
