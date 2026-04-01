let tareas=[
    {id:1, tarea:"Viajar"},
    {id:2, tarea:"Estudiar"},
];

let newTarea;

async function getTask() {
    return new Promise((resolver) =>{
        setTimeout(() =>{
            resolver(tareas);
        },2000);
    });
}

async function addTask(tareas) {
    let index = tareas.slice(0,-1);
    index.id++;
    newTarea= prompt("Ingrese el nombre de la tarea");
    tareas.push({id:lastIndex+1,tarea:newTarea});
    console.log("Tarea agregada");
    let newTareas = await getTask();
    console.log("Lista de tareas actualizada: "+newTarea);
}

addTask(tareas);