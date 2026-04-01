/* en esta parte ya vamos subiendo el nivel, ahora vamos a crear un proyecto
donde ingrese un valor y este se imprimira en al pantalla, usando eventos etc */

// lo primero es obtener el valor del input y debemos de saber donde queremos colocar las tareas agregadas
// ahora ubicamos donde esta el form y donde se mostrara todo
const taskForm = document.getElementById("task-form");

const taskList = document.getElementById("task-list");

loadTasks();

taskForm.addEventListener("submit",(event) =>{
    event.preventDefault();
    const taskInput =document.getElementById("task-input");
    const task = taskInput.value;
    console.log(task);

    // ahora toca ponerlo en el DOM
    if(task) {
        /* aca mando a llamar a la funncion, la cual me ayuda a crear los elementos para luego añadirlos al DOM */
        taskList.append(createTaskElement(task));
        console.log(taskList);
        storeTaskInLocalStorage(task);
        taskInput.value = ''
      }
});

/* aca se crea un nuevo li el cual sera la nueva tarea ingresada, primero se crea el li, luego se le agrega el contenido
osea el texto, que fue pasado como argumento, y se le crea los botones, los cuales tenemos que llamar a esa funccion, se le pone
append por que se van a colocar dentro del li */
function createTaskElement(task) {
    const li = document.createElement('li')
    li.textContent = task
    li.append(createButton('❌','delete-btn'), createButton('✏️','edit-btn'))
    return li
}

/*  aca se crea una funcion para crear los botones, donde se envia el logo "X" o "edit=lapiz"
    y se les añade una clase que fue enviada, esa clase tiene CSS y se retorna el btn, para que pueda subirse al DOM */
function createButton(text, className) {
    const btn = document.createElement('span')
    btn.textContent = text
    btn.className = className
    return btn
}

/* aca se esta creando un delegador de botones y dentro de el estan las respectivas funciones que haran el trabajo de editar
y eliminar las tareas, preguntaran a que se refiere con  event.target.classList.contains("delete-btn")  es que el event.target
se refire a buscar el elemento donde ocurrio el evento de click, el classList se usa para poder ver y manejar correctamente todas las
clases que tiene el elemento seleccionado, y contains se refiere al contenido, osea esta pregunta si el objetivo tiene una clase llamada
class-btn, si pasa eso, llama a su respectiva funcion.
Cabe aclarar que  event.target.parentElement  es facil de entender, ya que nos dice donde se ubica el objetivo, nos muestre cual es su padre
osea en que elemento esta contenido el event.target, eso lo ponemos para poder eliminar todo ello, ya que si solo enviamos el event.target
solo estariuamos elimnando el span de editar o el de eliminar. luego cada uno tiene su respectiva funcion*/

taskList.addEventListener("click",(event) => {
    if(event.target.classList.contains("delete-btn")){
        deleteTask(event.target.parentElement);
    }
    else if(event.target.classList.contains("edit-btn")){
        console.log(event.target),
        editTask(event.target.parentElement);
    }
});

/* esta es la funcion para poder eliminar la tarea, al enviar el padre de span, del boton de editar o el de eliminar, el el confirm() 
funciona casi igual al alert, osea nos sale una alerta, donde confirmamos o no, como esta dentro de un if, devuelve un true o false,
y dentro de ello al tener el padre del event.target se removera, osea todo el li. */

function deleteTask (taskItem) {
    if(confirm("Estas seguro de eliminar esta tarea")){
        taskItem.remove();
        updateLocalStorage();
    }
}

/* aca esta la funcion de editar la tarea al tener el padre del event,target, todo es mas facil y podemos movernos por dentro del li
usamos el promopt para que el usuario ingrese su nueva tarea, el task.firstChild.textContent, se refiere a que el primer elemento
osea el li y busca su textConten, y con el if estamos evitando a que el usuario ingrese un texto vacio, dentro del if, igualamos el contenido
del texto anterior con el nuevo texto ingresado por el usuario */

function editTask (taskItem) {
    const newTask = prompt("Edita la tarea: ", taskItem.firstChild.textContent);
    if(newTask !== null){
        taskItem.firstChild.textContent = newTask;
        updateLocalStorage();
    }
}

// ahora vamos a usar LocalStorage, es una API, que nos ayuda a almacenar la informacion en el navegador
//  aunque recargemos la pagina, los elementos añadidos nose perderan


/* aca se pasa el task el cual es el valor, el localStorage.getItem("tasks") || "[]") este consulta en el localStorage
si hay una cadena de texto que tiene por clave, tasks, y si encuentra algo lo retorna  || "[]"  esto se cumple si no hay nada
en el localStorage, cabe aclara que el localStorage trabaja con cadena de texto, y una clave, la clave tiene un valor y el
valor son los elementos.  ya despues que retorne el valor de tasks o un array vacio, el JSON.parse, transforma esa cadenade texto
en un array de JavaScript, y ese array se almacena en la variable tasks. */
function storeTaskInLocalStorage(task) {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  
   /*  cono tasks, es un array con valor o un array vacio, este añadira el task que fue pasado como parametro, osea añadiria 
    una nueva tarea */
    tasks.push(task);
/*     aca esta transformado el array de tasks, en un cadena de texto, para que la proxima vez que se ingrese a la funcion
    se pueda trabajar con normalidad ya que el localStorage solo trabaja con cadenas de texto y no con array de JavaScript
    y el "tasks" dentro de setItem este es la ClipboardEvent, con la cual se identificaran los valores, */
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* esta funcion se usa para poder cargar las tareas que fueron añadidas anteriormente, funciona igual que el anterior
pregunta si hay una clave tasks que contiene elmentos, si no encuentra nada, devuelve un array vacio, el JSON.parse tranforma la
cadena de texto del localStorage a un array de JavaScript, que se almacena en lavariable task
 */
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
/*     al tasks ser un Array, se puede usar el forEach, el cual recorrera los valores de tasks, pero en cada iteracion se mandara 
    a crear los elementos de tipo li, osea en cada iteracion llamamos a la funcion de createTaskElement para crear un li
    con el valor de task en cada iteracion. los cuales luego seran enviados al DOM, debido a que el retorno de la funcion, se
    usara el apppendChild para incustrarlo al DOM */
    tasks.forEach((task) => {
        taskList.appendChild(createTaskElement(task));
    });
}

/* en esta parte vamos a actualizar, osea si se elimina un tarea o se edita, para que esos cambios se guarden en el localStorage
, primero crearmos una constante, que guardara todo, primero buscamos en el taskList, osea donde se colocan las tareas
todas las tareas, osea todos los li, el querySelectorAll devuelve un Nodelist, pero queres recorrer un array para obetener
el texto que contiene cada li, por ello usamos Array.from, ya que este lo convierte en un array, todos los li estan en el array
ya que ahora es un array podemos usar un map, ya que este recorre todo el array y crea una nuevo a partir de una modificacion
usamos un varibale li y un arrow function, donde por cada li, queremos el primer elemento, cabe recalcar que el primer elemento
es el texto que esta adentro y con textContent obtenemos el valor del texto y se guarda en un nuevo array.
 */
function updateLocalStorage(){
    const tasks = Array.from(taskList.querySelectorAll("li")).map(li => li.firstChild.textContent);
    
/*     ahora debemos de actualizar el localStorage, por ello usamos setItem, ya que este guarda mientras que getItem, lo usamos
    para obtener el valor, usamos el JSON.stringify para convertir todo en cadena JSON */

    localStorage.setItem("tasks", JSON.stringify(tasks));
    console.log(tasks);
}
// aca  estamos seleccionando el boton de cambiar el tema
const themeToggleButton = document.getElementById("toggle-theme-btn");
// aca estamos preguntado si en el localStorage hay una clave llamada theme, y queremos saber su valor, esto bloque de codigo se activara
// cada que ingresamos a la pagina, ya que cabe aclarar que cuando recargamos la pagina el DOM, no se recuerda de las clases aplicadas anteriormente

const currentTheme = localStorage.getItem("theme");

// aca creamos un evento para el boton
themeToggleButton.addEventListener("click", () =>{
    // aca estamos agregando una clase llamada dark-theme, al body, si no tiene esa clase se le añade y si ya la tenia, se le elimina
    document.body.classList.toggle("dark-theme");
    // aca estamos preguntado si body tiene la clase dark-theme, si la tiene devulve dark y si no devuelve ligth
    // este se guarda en la variable theme
    const theme = document.body.classList.contains("dark-theme")? "dark" : "ligth";
    // aca se carga al localStorage una clave theme y el valor de la variable theme ya sea dark o
    localStorage.setItem("theme", theme);
});

/* aca esta preguntando si hay un tema guardado en el localStorage, ya que si el tema es dark, entrara a qui y se añadira al body la
clase de dark-theme, ya que como dije el DOM no recuerda las clases añadidas anteriormente, ya que cuando preguntamos si hay un valor de theme
en el localStorage, significa que el usuario ya habia dado click en cambiar tema y ahora estariamos volviendo a cambiar el tema, ya que en el
localStorage hay un tema */
if(currentTheme === "dark"){
    document.body.classList.add("dark-theme");
}