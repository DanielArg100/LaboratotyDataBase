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
          /*
          db.run(
            `INSERT INTO Usuarios (Nombre, Email) VALUES(?,?)`,
            ["Martina", "Martina@Example.com"],
            function (error) {
              if (error) {
                console.log(
                  "Ha ocurrido un error al momento de insertar el usuario... ",
                  error.message,
                );
              } else {
                console.log(
                  `Usuario N°${this.lastID} insertado a la tabla de la base de datos correctamente 👍\nCantidad de filas modificadas: ${this.changes}`,
                );
              }
            },
          );*/
          db.all(`SELECT * FROM Usuarios`, (error, filas) => {
            if (error) {
              console.log("Error al consultar los usuarios: ", error.message);
            } else {
              console.log("Usuarios consultados: ", filas);
            }
            db.close((error) => {
              if (error) {
                console.log(
                  "Ocurrio un error a la hora de cerrar la conexión con la base de datos: ",
                  error.message,
                );
              } else {
                console.log("Base de datos cerrada correctamente 👍");
              }
            });
          });
          /*
          db.get(
            `SELECT * FROM Usuarios WHERE ID = ?`,
            [5],
            function (error, fila) {
              if (error) {
                console.log("Ha ocurrido un error a la hora de buscar al usuario: ", error.message)
              } else {
                console.log(`Usuario encontrado: `, fila)
              }
            },
          );*/
        }
      },
    );
  }
});
