const { all, get, run } = require("../DataBase/Consultas");

async function listarProductos() {
  try {
    const productos = await all("SELECT * FROM Productos");

    return productos;
  } catch (error) {
    console.log("Ha ocurrido un error: ", error.message);
    throw error;
  }
}

async function buscarProductoPorId(id) {
  const producto = await get("SELECT * FROM Productos WHERE ID = ?", [id]);

  if (!producto) {
    throw new Error("Producto no encontrado");
  }

  return producto;
}

function crearProducto(nombre, precio, stock) {
    if (!nombre || !nombre.trim()) throw new Error ("Nombre de producto incorrecto");

    if (!Number.isFinite(precio) || precio <= 0) throw new Error("Precio de producto incorrecto");
    
    if (!Number.isInteger(stock) || stock < 0) throw new Error("Stock de producto incorrecto");
    
    return run("INSERT INTO Productos (Nombre, Precio, Stock) VALUES(?,?,?)", [
      nombre.trim(),
      precio,
      stock,
    ]);
}

async function actualizarProducto(id, nombre, precio, stock) {
    const producto = await get("SELECT * FROM Productos WHERE ID = ?", [id]);

    const nuevoNombre = !nombre || !nombre.trim() ? producto.Nombre : nombre;
    const nuevoPrecio = precio <= 0 || !Number.isFinite(precio) ? producto.Precio : precio
    const nuevoStock = stock < 0 || !Number.isInteger(stock) ? producto.Stock : stock    

    return run("UPDATE Productos SET Nombre = ?, Precio = ?, Stock = ? WHERE ID = ?", [nuevoNombre,nuevoPrecio,nuevoStock,id])
}

actualizarProducto(9,false, 15000, false).then((value) => {
    console.log(`Cambios ocurridos: `, value.changes)
})

module.exports = { listarProductos, buscarProductoPorId, crearProducto };
