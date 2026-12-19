const { initDb } = require("./DataBase/InitDB");
const db = require("./DataBase/Conexion");
const { run, all, get } = require("./DataBase/Consultas");
const {
  listarProductos,
  buscarProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} = require("./Services/ProductosService");

// async function cerrarConexion() {
//   return new Promise((resolve, reject) => {
//     db.close((error) => {
//       if (error) {
//         reject(error);
//       } else {
//         resolve();
//       }
//     });
//   });
// }

// async function all2Tablas(Nombre1, Nombre2) {
//   return Promise.all([
//     all(`SELECT * FROM ${Nombre1}`),
//     all(`SELECT * FROM ${Nombre2}`),
//   ]);
// }

// const resultado = await Promise.all([all("SELECT * FROM Usuarios"), all("SELECT * FROM Productos")])
// console.log("\n\n\n",resultado[1][0],"\n\n\n")

// async function Main() {
//   try {
//     await initDb();

//     console.log("¡Inicialización terminada correctamente! 🗿");
//   } catch (error) {
//     console.log("Ha ocurrido un error 💀: ", error.message);
//     throw error;
//   } finally {
//     cerrarConexion()
//       .then(() => {
//         console.log("Base de datos cerrada correctamente");
//       })
//       .catch((error) => {
//         console.log(
//           "Ha ocurrido un error durante el cierre de la DB: ",
//           error.message,
//         );
//       });
//   }
// }

function cerrarConexion() {
  return new Promise((resolve, reject) => {
    db.close((error) => {
      if (error) {
        reject(error);
      } else {
        resolve();
      }
    });
  });
}

async function main() {
  try {
    let productos = await listarProductos();
    console.log(productos);

    const { lastID } = await crearProducto("Cámara", 9500, 1);

    const producto = await buscarProductoPorId(lastID);
    console.log("Nuevo producto: ", producto);

    await actualizarProducto(lastID, undefined, undefined, 0);

    productos = await listarProductos();
    console.log(productos);

    await eliminarProducto(lastID);

    productos = await listarProductos();
    console.log(productos);
  } catch (error) {
    console.error("🧯🔥 Ha ocurrido un error: ", error.message);
    throw error;
  } finally {
    try {
      await cerrarConexion();
      console.log("¡Conexión con la DB cerrada con exito!");
    } catch (error) {
      console.log("Error a la hora de cerrar la DB: ", error.message);
    }
  }
}

main();

// function obtenerProductos() {
//   return all("SELECT * FROm Productos");
// }

// function obtenerUsuarios() {
//   return all("SELECT * FROM Usuarios");
// }

// function obtenerCantidadProductos() {
//   return get("SELECT COUNT(*) AS cantidad FROM Productos");
// }

// async function consultarTodo() {
//   try {
//     const [productos, usuarios, cantidadProductos] = await Promise.all([
//       obtenerProductos(),
//       obtenerUsuarios(),
//       obtenerCantidadProductos(),
//     ]);
//     console.log(
//       "Productos: ",
//       productos,
//       "\nUsuarios: ",
//       usuarios,
//       "\nCantidad de productos: ",
//       cantidadProductos.cantidad,
//     );
//   } catch (error) {
//     console.log("Ha ocurrido un error: ", error.message);
//     throw error;
//   }
// }

// async function consultarTodoSettled() {
//   const resultados = await Promise.allSettled([
//     obtenerProductos(),
//     obtenerUsuarios(),
//     obtenerCantidadProductos(),
//   ]);
//   resultados.forEach((resultado) => {
//     if (resultado.status === "fulfilled") {
//       console.log("Operación exitosa: ", resultado.value);
//     } else {
//       console.log("Operación fallida: ", resultado.reason.message);
//     }
//   });
// }

// async function buscarPedidosUsuarios(Email) {
//   try {
//     const usuario = await get("SELECT * FROM Usuarios WHERE Email = ?", [
//       Email,
//     ]);

//     if (!usuario) return new Error("No existe el usuario");

//     const pedidos = await all("SELECT * FROM Pedidos WHERE ID_Usuario = ?", [
//       usuario.ID,
//     ]);

//     return pedidos;
//   } catch (error) {
//     console.log(error);
//   }
// }

// async function buscarUsuarioPorEmail(email) {
//   const usuario = await get(`SELECT * FROM Usuarios WHERE Email = ?`, [email]);

//   if (!usuario) throw new Error("Usuario no encontrado");

//   console.log(`Nombre: ${usuario.Nombre}\nEmail: ${usuario.Email}`);

//   return usuario;
// }

// async function buscarUsuario() {
//   try {
//     const usuario = await buscarUsuarioPorEmail("martina@example.com");
//     console.log("ID del usuario:", usuario.ID);
//   } catch (error) {
//     console.log("Error desde main:", error.message);
//   }
// }
