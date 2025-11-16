import express from "express";
import cors from "cors"; 
import connection from "./bd.js"; 

const app = express();
app.use(cors());
app.use(express.json());

// 1. CREAR (C - Create) - POST /api/alumnos
app.post('/api/alumnos', (req, res) => {
    const { nombre, edad, curso } = req.body;
    const sql = "INSERT INTO alumnos (nombre, edad, curso) VALUES (?, ?, ?)";
    connection.query(sql, [nombre, edad, curso], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.status(201).json({ message: "Alumno agregado correctamente", id: result.insertId });
    });
});

// 2. LEER TODOS (R - Read) - GET /api/alumnos
app.get('/api/alumnos', (req, res) => {
    connection.query("SELECT * FROM alumnos", (err, result) => {
        if (err) return res.status(500).json({ error: err }); // Corregido: eliminado la coma
        res.json(result);
    });
});

// 3. LEER POR ID (R - Read) - GET /api/alumnos/:id <-- RUTA AGREGADA
app.get('/api/alumnos/:id', (req, res) => {
    const { id } = req.params;
    const sql = "SELECT * FROM alumnos WHERE id = ?";
    connection.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        
        if (result.length === 0) {
            return res.status(404).json({ message: "Alumno no encontrado" });
        }
        res.json(result[0]); // Devuelve el primer resultado
    });
});


// 4. ACTUALIZAR (U - Update) - PUT /api/alumnos/:id
app.put('/api/alumnos/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, edad, curso } = req.body;
    const sql = "UPDATE alumnos SET nombre = ?, edad = ?, curso = ? WHERE id = ?";
    connection.query(sql, [nombre, edad, curso, id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Alumno no encontrado o sin cambios" });
        }  
        res.json({ message: "Alumno actualizado correctamente" });
    });
});

// 5. BORRAR (D - Delete) - DELETE /api/alumnos/:id
app.delete('/api/alumnos/:id', (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM alumnos WHERE id = ?";
    connection.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        
        // Verifica si se eliminó alguna fila
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Alumno no encontrado" });
        }
        
        res.json({ message: "Alumno eliminado correctamente" });
    });
});

// Servir archivos estáticos
app.use(express.static('public')); 

const PORT = 3000;
// Corregido: usar backticks (`) para la interpolación de variables
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));