const express = require('express'); // Asegúrate de tener esta línea para importar express

// Creamos una instancia de la aplicación (nuestro servidor)
const app = express();

// Indicamos que el servidor puede recibir datos en formato JSON
app.use(express.json());

// ==========================================
// RUTA DE PRUEBA (GET /)
// ==========================================

// Definimos una ruta de tipo GET para la raíz (/)
// Esta ruta se ejecuta cuando abrimos el navegador en localhost:3000
app.get('/', (req, res) => {

    // Enviamos una respuesta simple al navegador
    res.send("Servidor activo");
});

// ==========================================
// ENDPOINT REGISTRO (POST)
// ==========================================

// Creamos una ruta POST llamada /registro
// Esta se usa para registrar usuarios
app.post('/registro', (req, res) => {

    // Extraemos los datos enviados desde Postman (usuario y password)
    const { usuario, password } = req.body;

    // Verificamos que los datos no estén vacíos
    if (usuario && password) {

        // Si los datos existen, enviamos una respuesta exitosa
        res.json({
            mensaje: "Usuario registrado correctamente"
        });

    } else {

        // Si faltan datos, enviamos error con código 400
        res.status(400).json({
            mensaje: "Faltan datos"
        });
    }
});

// ==========================================
// ENDPOINT LOGIN (POST)
// ==========================================

// Creamos una ruta POST llamada /login
// Esta se usa para validar el inicio de sesión
app.post('/login', (req, res) => {

    // Obtenemos los datos enviados desde Postman
    const { usuario, password } = req.body;
    console.log(req.body)

    // Validamos si el usuario y contraseña coinciden
    if (usuario === "brayan_guecha" && password === "1234") {

        // Si son correctos, enviamos respuesta positiva
        res.json({
            mensaje: "Autenticación satisfactoria"
        });

    } else {

        // Si son incorrectos, enviamos error con código 401
        res.status(401).json({
            mensaje: "Error en autenticación"
        });
    }
});

// ==========================================
// INICIO DEL SERVIDOR
// ==========================================

// Indicamos que el servidor funcionará en el puerto 3000
app.listen(3000, () => {

    // Mostramos un mensaje en la consola cuando el servidor esté activo
    console.log("Servidor en http://localhost:3000");
});