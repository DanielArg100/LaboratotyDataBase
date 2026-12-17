const SQLite3 = require("sqlite3");
const path = require("path");

const ubicacion_DB = path.join(
  __dirname,
  "..",
  "..",
  "DataBase",
  "DataBase.db",
);

const db = new SQLite3.Database(ubicacion_DB, (error) => {
  if (error) {
    console.log("Error a la hora de crear la base de datos: ", error.message);
  } else {
    console.log("¡Base de datos creada si no lo estaba!");
  }
});



module.exports = db;
