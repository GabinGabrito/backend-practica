import mysql from "mysql2";

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "escuela"
});

connection.connect(err => {
    if (err) {
        console.error("Error al conectar la base de datos ", err);
    } else {
        console.log("Conexion a la base de datos exitosa");
    }
});

export default connection;
