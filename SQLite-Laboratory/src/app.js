const SQLite3 = require("sqlite3");
const path = require("path");
const { error } = require("console");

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
          // db.all(`SELECT * FROM Usuarios`, (error, filas) => {
          //   if (error) {
          //     console.log("Error al consultar los usuarios: ", error.message);
          //   } else {
          //     console.log("Usuarios consultados: ", filas);
          //   }
          //   db.close((error) => {
          //     if (error) {
          //       console.log(
          //         "Ocurrio un error a la hora de cerrar la conexión con la base de datos: ",
          //         error.message,
          //       );
          //     } else {
          //       console.log("Base de datos cerrada correctamente 👍");
          //     }
          //   });
          // });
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

// ---> Sección de promesas

// function consultarUsuarios() {
//   return new Promise((resolve, reject) => {
//     db.all(`SELECT * FROM Usuarios`, (error, filas) => {
//       if (error) {
//         reject(error)
//       } else {
//         resolve(filas)
//       }
//     });
//   });
// }

// consultarUsuarios().then((respuesta)=>{
//   console.log("Filas de usuarios obtenidas: ", respuesta)
// }).catch((error)=>{
//   console.log("Ha ocurrido un error: ", error.message)
// })

function insertarUsuario(nombre, email) {
  return new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO Usuarios (Nombre, Email) VALUES(?,?)`,
      [nombre, email],
      function (error) {
        if (error) {
          reject(error);
        } else {
          // resolve([this.lastID, this.changes])
          resolve({
            ID: this.lastID,
            Changes: this.changes,
          });
        }
      },
    );
  });
}

// insertarUsuario("Jose Luis Borges", "JosesitoBabel@gmail.com").then(({ID, Changes })=>{
//   // console.log(`Usuario N°${respuesta[0]} insertado correctamente.\nFilas Cambiadas: ${respuesta[1]}`)
//   // console.log(`Usuario N°${respuesta.ID} insertado correctamente.\nFilas Cambiadas: ${respuesta.Changes}`)
//   console.log(`Usuario N°${ID} insertado correctamente.\nFilas Cambiadas: ${Changes}`)
// }).catch((error)=>{
//   console.log("Ha ocurrido un error: ", error.message)
// })

// function promesa() {
//   return new Promise((resolve,reject)=>{
//     resolve("Todo bien")
//     reject("Todo mal")
//   })
// }

// promesa().then((respuesta)=>{
//   return respuesta + " (O tal vez no)"
// }).then((respuesta)=>{
//   console.log(respuesta)
// })

// function buscarUsuario(id) {
//     return new Promise((resolve, reject) => {
//         db.get(
//             "SELECT * FROM Usuarios WHERE ID = ?",
//             [id],
//             (error, fila) => {
//               if (error) {
//                 reject(error)
//               } else if (!fila) {
//                 reject(new Error("Usuario no encontrado"))
//               } else {
//                 resolve(fila)
//               }
//             }
//         );
//     });
// }

// buscarUsuario(9999).then((respuesta)=>{
//   console.log("Usuario encontrado: ", respuesta)
// }).catch((error)=>{
//   console.log("Ha ocurrido un error: ", error.message)
// })

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (error, filas) => {
      if (error) {
        reject(error);
      } else {
        resolve(filas);
      }
    });
  });
}

all(`SELECT * FROM Usuarios WHERE Nombre = ?`, ["Martina"])
  .then((respuesta) => {
    console.log("Usuarios obtenidos: ", respuesta);
  })
  .catch((error) => {
    console.log("Ha ocurrido un error: ", error.message);
  });

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (error, fila) => {
      if (error) {
        reject(error);
      } else {
        resolve(fila);
      }
    });
  });
}

get("SELECT * FROM Usuarios WHERE ID = ?", [1])
  .then((respuesta) => {
    console.log("Usuario encontrado:", respuesta);
  })
  .catch((error) => {
    console.log("Error:", error.message);
  });

function run(sql, params = []) {
  return new Promise((resolve,reject)=>{
    db.run(sql,params,function (error) {
      if (error) {
        reject(error)
      } else {
        resolve({lastID: this.lastID, changes: this.changes})
      }
    })
  })
}

run("INSERT INTO Usuarios (Nombre, Email) Values(?,?)",["Danielo","CafeteraDanielo@gmail.com"]).then(({lastID, changes})=>{
  console.log(`Usuario N°${lastID} insertado correctamente.\nCambios realizados: ${changes}`)
}).catch((error)=>{
    console.log(`Ha ocurrido un error: `, error.message)
})

// 1. Insertar un producto
run(
  "INSERT INTO Usuarios (Nombre, Email) VALUES (?, ?)",
  ["Varita mágica", "15000"]
);

// 2. Consultar todos los Usuarios
console.log(all("SELECT * FROM Usuarios"));

// 3. Buscar un producto por ID
console.log(get("SELECT * FROM Usuarios WHERE ID = ?", [1]));

// *> initDB.js
// const db = require("./Conexion")
// const { all, get, run } = require("./Consultas")

// run(
//     `CREATE TABLE IF NOT EXISTS Usuarios(
//     ID INTEGER PRIMARY KEY,
//     Nombre TEXT,
//     EMAIL TEXT UNIQUE
//     )`
// )
//     .then(()=>{
//         console.log("¡Tabla usuarios creada con exito! (si no existia)")
//     }).catch((error)=>{
//         console.log("Ha ocurrido un error :C ", error.message)
//     })
