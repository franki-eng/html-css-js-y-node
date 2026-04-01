document.addEventListener('DOMContentLoaded', loadedTasks);
const titleInput = document.querySelector('#task-title');
const taskList = document.getElementById('tasks');

// Ejemplo básico para manejar tareas (simulación)
document.getElementById('task-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const title = titleInput.value;
    if (!title) return;

  // Aquí harías la llamada a tu API para crear la tarea
    // Simulamos la inserción:
    const response = await fetch('http://localhost:3000/api/task', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('authToken')}`, // Aquí enviarías el token
        },
        body: JSON.stringify({ title }),
    });

    if(response.status !== 200) {
        alert('No se ha podido crear la tarea');
        return;
    }

    const data = await response.json();
    createTask(data);
      
    titleInput.value = "";
    
});

    // Ejemplo de logout
document.getElementById('logout-btn').addEventListener('click', function() {
      // Aquí eliminarías el token y redirigirías al login
    window.location.href = "index.html";
});

function createTask (task) {

    const li = document.createElement('li');
        li.innerHTML = `
            <strong>${task.title}</strong>
            <p>Estado: ${task.done ? '✅ Completado' : '❌ Pendiente'}</p>
            <p>Creado: ${task.createdAt}</p>
            <p>Última actualización: ${task.updatedAt}</p>
            <button class="edit-btn" data-id="${task.id}">✏️ Editar</button>
            <button class="delete-btn" data-id="${task.id}">🗑️ Eliminar</button>
        `;
        taskList.appendChild(li);

}


// Función para mostrar las tareas
async function loadedTasks() {
    const allTasks = await fetch('http://localhost:3000/api/task',
    {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('authToken')}`, // Aquí enviarías el token
        }
    });

    if(allTasks.status !== 200) {
        alert('No se ha podido obtener las tareas');
        return;
    }

    const data = await allTasks.json();
    renderTasks(data);
}
async function renderTasks(tasks) {
    taskList.innerHTML = ''; // Limpiar lista antes de volver a renderizar

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>${task.title}</strong>
            <p>Estado: ${task.done ? '✅ Completado' : '❌ Pendiente'}</p>
            <p>Creado: ${task.createdAt}</p>
            <p>Última actualización: ${task.updatedAt}</p>
            <button class="edit-btn" data-id="${task.id}">✏️ Editar</button>
            <button class="delete-btn" data-id="${task.id}">🗑️ Eliminar</button>
        `;
        taskList.appendChild(li);

    });
}


taskList.addEventListener('click', async function(event) {
    //deleted
    if (event.target.classList.contains('delete-btn')) {
        const taskId = event.target.dataset.id;

        const deletedTask = await fetch(`http://localhost:3000/api/task/${taskId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('authToken')}`, 
            }
        });

        if (deletedTask.status !== 200) {
            alert('No se ha podido eliminar la tarea');
            return;
        }

        // Eliminar la tarea del DOM
        event.target.parentElement.remove();
        console.log('Tarea eliminada');
    }

    //updated
    // Editar tarea
    if (event.target.classList.contains('edit-btn')) {
        const taskItem = event.target.parentElement;
        const taskId = event.target.dataset.id;
        const titleElement = taskItem.querySelector('strong');

        // Crear input para editar
        const input = document.createElement('input');
        input.type = 'text';
        input.value = titleElement.textContent;

        // Reemplazar título por input
        taskItem.replaceChild(input, titleElement);

        // Cambiar botón Editar por Guardar
        event.target.textContent = '💾 Guardar';
        event.target.classList.remove('edit-btn');
        event.target.classList.add('save-btn');
    }

    // Guardar edición
    if (event.target.classList.contains('save-btn')) {
        const taskItem = event.target.parentElement;
        const taskId = event.target.dataset.id;
        const input = taskItem.querySelector('input');

        const updatedTask = await fetch(`http://localhost:3000/api/task/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
            },
            body: JSON.stringify({ title: input.value })
        });

        if (updatedTask.status !== 200) {
            alert('No se pudo actualizar la tarea');
            return;
        }

        // Reemplazar input con nuevo título
        const titleElement = document.createElement('strong');
        titleElement.textContent = input.value;
        taskItem.replaceChild(titleElement, input);

        // Cambiar botón Guardar a Editar
        event.target.textContent = '✏️ Editar';
        event.target.classList.remove('save-btn');
        event.target.classList.add('edit-btn');
    }
});


// Renderizar tareas al cargar
