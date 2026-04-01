const form = document.getElementById("formOption");
form.addEventListener("submit", (event)=>{
    event.preventDefault();
    const hiddenForm = document.getElementById("firstForm");
    const input = document.getElementById("option");
    const valor =parseInt(input.value);
    if(valor!=0){
        changeTipoTask(event.target.parentElment.parentElment);
        hiddenForm.classList.toggle("hidden");
    }
});

function changeTipoTask(alltask){
    const textTask = alltask.firsChild;
    const tipoTask = document.getElementById("newOptionTask");
    const value = tipoTask.value;
    textTask.textContent = value;
}