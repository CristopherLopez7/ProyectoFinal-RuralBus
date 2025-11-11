const express = require('express');
const XLSX = require('xlsx');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;
const EXCEL_FILE = './data/UsuariosRuralBus.xlsx';

app.use(cors());
app.use(bodyParser.json());

// Leer usuarios desde Excel
function leerUsuarios() {
    const workbook = XLSX.readFile(EXCEL_FILE);
    const worksheet = workbook.Sheets['usuarios'];
    return XLSX.utils.sheet_to_json(worksheet);
}

// Escribir usuarios en Excel
function escribirUsuarios(datos) {
    const workbook = XLSX.readFile(EXCEL_FILE);
    const worksheet = XLSX.utils.json_to_sheet(datos);
    workbook.Sheets['usuarios'] = worksheet;
    XLSX.writeFile(workbook, EXCEL_FILE);
}

// Login
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const usuarios = leerUsuarios();
    const user = usuarios.find(u => u.username === username && u.password === password);
    if (user) {
        res.json({ success: true });
    } else {
        res.json({ success: false, message: 'Usuario o contraseña incorrectos' });
    }
});

// Obtener todos los usuarios
app.get('/usuarios', (req, res) => {
    const usuarios = leerUsuarios();
    res.json(usuarios);
});

// Crear nuevo usuario
app.post('/usuarios', (req, res) => {
    const usuarios = leerUsuarios();
    const { username, password } = req.body;
    const nuevoUsuario = { id: usuarios.length + 1, username, password };
    usuarios.push(nuevoUsuario);
    escribirUsuarios(usuarios);
    res.json({ success: true, usuario: nuevoUsuario });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});