// reto de crear una lista de tareas, la cual tenga categorias, donde podamos añadir tareas, en 3 categorias, ejemplo
//  trabajao, personal y urgente, ademas todo guardarlo en el localStorage, debe de recargarse todo, osea aunque
// recargue la pagina todo debe de estar ahi, ademas de que pueda editar la tarea, eliminar y cambiar de categoria, todo 
// con estilos css

const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("list-tasks");
const allFormulario1 = document.getElementById("sinHidden");

cargarTask();

taskForm.addEventListener("submit", (event)=>{
    event.preventDefault();
    const inputTask = document.getElementById("inputTask");
    const optionTask = document.getElementById("optionTask");
    const optionsValue = optionTask.value;
    const task = inputTask.value;
    console.log(taskList);
  
    taskList.append(createElementTask(optionsValue, task));
    storeTaskInLocalStorage(optionsValue, task);
    inputTask.value="";

});

function createElementTask(valueTask, task){
    const div = document.createElement("div");
    const li = document.createElement("li");
    const h3 = document.createElement("h3");
    li.textContent = task;
    h3.textContent = valueTask;
    h3.className = "tipoTask";
    li.append(createButtonsTasks('❌',"delete-btn"), createButtonsTasks('✏️', "edit-btn"));
    div.append(h3);
    div.append(li);
    div.className = "containerTask";
    return div;
}

function createButtonsTasks(text, className){
    const newButton = document.createElement("span");
    newButton.className = className;
    newButton.textContent= text;
    return newButton;
}

taskList.addEventListener("click",(event)=>{
    if(event.target.classList.contains("delete-btn")){
        deleteTask(event.target.parentElement.parentElement);
    }else if(event.target.classList.contains("edit-btn")){
        editTask(event.target.parentElement.parentElement);
    }
});

function deleteTask(task){
    if(confirm("Estas seguro de Eliminar la tarea")){
        task.remove();
        updateLocalStorage();
    }
}

function editTask(task) {
    const allFormulario2 = document.getElementById("sinHidden");
    const mostrarEditTools = document.getElementsByClassName("contains1");

    // Mostrar y ocultar los elementos necesarios
    mostrarEditTools[0].classList.toggle("hidden");
    allFormulario2.classList.toggle("hidden");

    const form = document.getElementById("fomrNewElements");

    // Eliminar cualquier event listener anterior para evitar que se acumulen
    const formClone = form.cloneNode(true); // Clonamos el formulario para limpiar todos los event listeners
    form.parentNode.replaceChild(formClone, form);

    // Agregar el event listener al nuevo formulario
    formClone.addEventListener("submit", (event) => {
        event.preventDefault();

        const selectOption = document.getElementById("newOptionTask").value;
        const newValueTask = document.getElementById("newTask").value;

        // Actualizar la tarea
        task.firstChild.textContent = selectOption;
        task.lastChild.firstChild.textContent = newValueTask; // Actualizamos el texto del li

        // Ocultar los formularios de edición
        allFormulario2.classList.toggle("hidden");
        mostrarEditTools[0].classList.toggle("hidden");
        updateLocalStorage();
    });
}

function storeTaskInLocalStorage (optionsValue, task){
    const tasks = JSON.parse(localStorage.getItem("DataTask")|| "[]");
    const alltask = {
        tipo: optionsValue,
        valor: task,
    };
    tasks.push(alltask);

    localStorage.setItem("DataTask", JSON.stringify(tasks));
}

function cargarTask(){
    const tasks = JSON.parse(localStorage.getItem("DataTask") || "[]");
    tasks.forEach(task => {
        taskList.append(createElementTask(task.tipo, task.valor))
    });
}

function updateLocalStorage() {
    // Convertir el HTMLCollection a un array
    const tasks = Array.from(taskList.getElementsByClassName("containerTask")).map(taskElement => {
        // Asegúrate de que estás accediendo correctamente a los hijos
        const tipo = taskElement.firstChild.textContent; // Esto obtiene el h3
        const valor = taskElement.lastChild.firstChild.textContent; // Esto obtiene el texto del li

        return {
            tipo: tipo,
            valor: valor,
        };
    });

    localStorage.setItem("DataTask", JSON.stringify(tasks));
    console.log(tasks);
}

