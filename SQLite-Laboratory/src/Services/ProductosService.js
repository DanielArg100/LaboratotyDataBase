const { all } = require("../DataBase/Consultas")

async function listarProductos() {
    try {
        return await all("SELECT * FROM Prductos")    
    } 
    catch (error) {
        console.log("Ha ocurrido un error: ", error.message)
        throw error;
    }
}

listarProductos().then((value)=>{
    console.log(value)
})

module.exports = { listarProductos }