const db = require("./Conexion");

// *> Función para ejecutar consultas SQL que devuelvan una o mucha filas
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

// *> Función para ejecutar consultas SQL que devuelvan una fila
function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (error, fila) => {
      if (error) {
        reject(error);
      }
      else {
        resolve(fila);
      }
    });
  });
}

// *> Función para ejecutar consultas SQL que inserten o modifiquen datos
function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (error) {
      if (error) {
        reject(error);
      } else {
        resolve({
          lastID: this.lastID,
          changes: this.changes
        });
      }
    });
  });
}

// var Nombres = ["Jorge", "Miguel", "Tomas", "Paco", "Lucas", "Bruno", "Pablo"]

// for(let i = 0; i <= Nombres.length; i++) {
//     run(`INSERT INTO Usuarios (Nombre, EMAIL) VALUES(?, ?)`, [Nombres[i], `${Nombres[i]}1234@gmail.com`]).then(({lastID, changes})=>{
//         console.log("Se ha insertado con exito el usuario: ", lastID)
//     }).catch((error)=>{
//         console.log("Ha ocurrido un error 🗿: ", error.message)
//     })
// }

// all(`SELECT * FROM Usuarios`).then((req)=>{
//     console.log("Usuarios traido con exito: ", req)
// }).catch((error)=>{
//     console.log("Ha ocurrido un error :C ", error,message)
// })

// get(`SELECT * FROM USUARIOS WHERE ID = ?`, [3]).then((req)=>[
//     console.log("¡Usuario llamado con exito! ", req)
// ]).catch((error)=>{
//     console.log("Ha ocurrido un error 👁️👄👁️: ", error.message)
// });

module.exports = { run, all, get };
