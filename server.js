const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public")); // 🔥 sirve los archivos HTML

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "hamburguesas"
});

db.connect(err => {
    if(err) {
        console.log("Error conexión MySQL");
        return;
    }
    console.log("Conectado a MySQL ✅");
});

app.post("/guardar-pedido", (req, res) => {
    const { cliente, productos, total } = req.body;

    const sql = "INSERT INTO pedidos (cliente, productos, total) VALUES (?, ?, ?)";

    db.query(sql, [cliente, JSON.stringify(productos), total], (err, result) => {
        if(err) {
            console.log(err);
            res.status(500).json({ error: "Error guardando pedido" });
        } else {
            res.json({ message: "Pedido guardado correctamente" });
        }
    });
});

app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});
