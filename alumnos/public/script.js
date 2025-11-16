// script.js

const API_URL = 'http://localhost:3000/api/alumnos';
const form = document.getElementById('alumnoForm');
const tableBody = document.getElementById('alumnosTableBody');
const submitBtn = document.getElementById('submitBtn');
const alumnoIdField = document.getElementById('alumnoId');

// --- 1. LEER (GET) ---

/**
 * Carga todos los alumnos y los muestra en la tabla.
 */
async function cargarAlumnos() {
    tableBody.innerHTML = ''; // Limpiar la tabla

    try {
        const response = await fetch(API_URL);
        const alumnos = await response.json();

        alumnos.forEach(alumno => {
            const row = tableBody.insertRow();
            row.insertCell().textContent = alumno.id;
            row.insertCell().textContent = alumno.nombre;
            row.insertCell().textContent = alumno.edad;
            row.insertCell().textContent = alumno.curso;
            
            // Botones de acción
            const actionCell = row.insertCell();
            
            // Botón Editar
            const editBtn = document.createElement('button');
            editBtn.textContent = 'Editar';
            editBtn.onclick = () => llenarFormularioParaEdicion(alumno);
            actionCell.appendChild(editBtn);

            // Botón Eliminar
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Eliminar';
            deleteBtn.onclick = () => eliminarAlumno(alumno.id);
            actionCell.appendChild(deleteBtn);
        });
    } catch (error) {
        console.error('Error al cargar los alumnos:', error);
        // Mostrar un mensaje si el servidor no está disponible
        tableBody.innerHTML = '<tr><td colspan="5">Error al conectar con el servidor. ¿Está ejecutándose?</td></tr>';
    }
}


// --- 2. CREAR (POST) y ACTUALIZAR (PUT) ---

form.addEventListener('submit', async function(event) {
    event.preventDefault();

    const id = alumnoIdField.value;
    const nombre = document.getElementById('nombre').value;
    const edad = document.getElementById('edad').value;
    const curso = document.getElementById('curso').value;

    const data = { nombre, edad, curso };
    let method, url;

    if (id) {
        // Modo Actualización (PUT)
        method = 'PUT';
        url = `${API_URL}/${id}`;
    } else {
        // Modo Creación (POST)
        method = 'POST';
        url = API_URL;
    }

    try {
        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            alert(`Alumno ${id ? 'actualizado' : 'agregado'} correctamente.`);
            form.reset(); // Limpiar el formulario
            alumnoIdField.value = ''; // Resetear ID oculto
            submitBtn.textContent = 'Agregar Alumno'; // Restaurar texto del botón
            cargarAlumnos(); // Recargar la lista
        } else {
            const error = await response.json();
            alert(`Error en la operación: ${error.error || error.message || 'Error desconocido'}`);
        }
    } catch (error) {
        console.error('Error al enviar el formulario:', error);
        alert('Error de conexión con el servidor.');
    }
});

/**
 * Llena el formulario con datos de un alumno para prepararlo para la edición.
 */
function llenarFormularioParaEdicion(alumno) {
    alumnoIdField.value = alumno.id;
    document.getElementById('nombre').value = alumno.nombre;
    document.getElementById('edad').value = alumno.edad;
    document.getElementById('curso').value = alumno.curso;
    submitBtn.textContent = 'Guardar Cambios';
    window.scrollTo(0, 0); // Opcional: desplazar al formulario
}

// --- 3. ELIMINAR (DELETE) ---

/**
 * Envía una solicitud DELETE para eliminar un alumno.
 */
async function eliminarAlumno(id) {
    if (!confirm('¿Estás seguro de que quieres eliminar el registro con ID ' + id + '?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            alert('Alumno eliminado correctamente.');
            cargarAlumnos(); // Recargar la lista
        } else {
            const error = await response.json();
            alert(`Error al eliminar: ${error.message || 'Error en la solicitud.'}`);
        }
    } catch (error) {
        console.error('Error al eliminar el alumno:', error);
    }
}

document.addEventListener('DOMContentLoaded', cargarAlumnos);