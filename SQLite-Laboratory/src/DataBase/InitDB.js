const db = require("./Conexion");
const { run, all, get } = require("./Consultas");

async function initDb() {
  await run(`CREATE TABLE IF NOT EXISTS Productos (
        ID INTEGER PRIMARY KEY,
        Nombre TEXT NOT NULL,
        Precio REAL NOT NULL,
        Stock INTEGER NOT NULL
        )`).catch((error) => {
    console.log("Ha ocurrido un error: ", error.message);
  });

  await run(`CREATE TABLE IF NOT EXISTS Usuarios (
        ID INTEGER PRIMARY KEY,
        Nombre TEXT,
        Email TEXT UNIQUE
        )`).catch((error) => {
    console.log("Ha ocurrido un error: ", error.message);
  });

  const resultado = await get(
    `SELECT COUNT(*) AS cantidad FROM Productos`,
  ).catch((error) => {
    console.log("Ha ocurrido un error: ", error.message);
  });

  try {
    if (resultado.cantidad === 0) {
      const insercion = await run(
        `INSERT INTO Productos (Nombre, Precio, Stock) VALUES (?,?,?),(?,?,?),(?,?,?)`,
        ["Teclado", 15000, 10, "Mouse", 8500, 20, "Monitor", 120000, 5]
      )
      console.log(
            "¡Productos iniciales añadido con exito! Filas modificadas: ", insercion.changes
          );
    } 
  } catch (error) {
    console.log("Error al inicializarse la base de datos: ", error.message);
    throw error;
  }
}

module.exports = { initDb }