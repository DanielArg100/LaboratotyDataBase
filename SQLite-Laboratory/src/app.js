const { initDb } = require("./DataBase/InitDB")
const db = require("./DataBase/Conexion")

async function main() {
    try {
        await initDb();
        console.log("¡Inicialización terminada correctamente! 🗿")
    } catch (error) {
        console.log("Ha ocurrido un error 💀: ", error.message);
    } finally {
        db.close((error)=>{
            if (error) {
                console.log("Error al cerrar la conexión con la base de datos: ", error.message)
            } else {
                console.log("¡Base de datos cerrada correctamente!")
            }
        })
    }
}

main()