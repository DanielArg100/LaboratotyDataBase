const sqlite3 = require("sqlite3");
const path = require("path");

const ubicacion_db = path.join(__dirname, "DataBase", "SecondDB.db");

function crearDB(Ruta) {
    return new Promise((resolve,reject)=>{
        const db2 = new sqlite3.Database(Ruta, (error) => {
        if (error) {
            reject(error)
        } else {
            resolve(db2)
        }
  });
    })  
}

crearDB(ubicacion_db).then((respuesta)=>{
    respuesta.run(`CREATE TABLE IF NOT EXISTS Peluches (
            ID INTEGER PRIMARY KEY,
            Nombre TEXT,
            Tipo TEXT
        )`, (error) => {
        if (error) {
            console.log("Ha ocurrido un error: ", error.message)
        } else {
            console.log("Tablas creadas correctamente si no existian")
        }
    })
}   
).catch((error)=>{
    console.log("Ha ocurrido un error catastrófico: ", error)
})