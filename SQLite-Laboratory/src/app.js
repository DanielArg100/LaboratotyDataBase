const SQLite3 = require("sqlite3");
const path = require("path");

const ubicacion = path.join(__dirname, "DataBase", "DataBase.db");

const db = new SQLite3.Database(ubicacion, (error) => {
  if (error) {
    console.log("No se pudo abrir la base de datos: ", error);
  } else {
    console.log("¡Base de datos abierta correctamente!");
    db.exec(
      `CREATE TABLE IF NOT EXISTS Usuarios (
                ID INTEGER PRIMARY KEY,
                Nombre TEXT,
                Email TEXT
            )`,
      (error) => {
        if (error) {
          console.log("Error al crear la tabla Usuarios:", error);
        } else {
          console.log("¡Tabla Usuarios creada correctamente!");
          db.run(`INSERT INTO Usuarios (Nombre, Email) VALUES(?,?)`, [
            "Martina",
            "Martina@Example.com"
          ], function (error) {
            if (error) {
                console.log("Ha ocurrido un error al momento de insertar el usuario... ", error.message)
            } else {
                console.log(`Usuario N°${this.lastID} insertado a la tabla de la base de datos correctamente 👍\nCantidad de filas modificadas: ${this.changes}`)
            }
          });
        }
      },
    );
  }
});
