const SQLite3 = require("sqlite3");
const path = require("path");

const ubicacion = path.join(__dirname, "DataBase", "DataBase.db");

const db = new SQLite3.Database(ubicacion, (error) => {
    if (error) {
        console.log("Error a la hora de crear la base de datos: ", error);
    } else {
        console.log("!Base de datos creada con exito¡")
        db.exec(`CREATE TABLE Usuarios (
                ID INTEGER PRIMARY KEY,
                Nombre TEXT,
                Email TEXT
            )`, (error) => {
                if (error) {
                    console.log("Error al momento de crear las tablas");
                } else {
                    console.log("!Tablas creadas con exito¡");
                }
            }) 
    }
});

