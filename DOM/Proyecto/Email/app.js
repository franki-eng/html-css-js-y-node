
document.addEventListener("DOMContentLoaded", function() {
    // seleccionando los elementos del interfaz
    const inputEmail = document.querySelector("#email");
    const inputAsunto = document.querySelector("#asunto");
    const inputMessage = document.querySelector("#message");
    const formulario = document.querySelector(".formulario");
    const buttonSend = document.querySelector('.formulario button[type="submit"]');
    const buttonReset = document.querySelector('.formulario button[type="reset"]');
    const spinner = document.querySelector(".spinner-container");
    const alerta = document.querySelector(".alerta");
    
    const email = {
        email: "",
        asunto: "",
        message: "",
    };



    // asignacion de eventos
    inputEmail.addEventListener("input", validar);
    inputAsunto.addEventListener("input", validar);
    inputMessage.addEventListener("input", validar);
    formulario.addEventListener("submit", enviarEmail);
    
    buttonReset.addEventListener("click", function(event){
        event.preventDefault();
        resetForm();
    });

    function enviarEmail (event){
        event.preventDefault();
        spinner.style.display = "flex";

        setTimeout(() => {
            spinner.style.display = "none";
            alerta.style.display = "block"
            setTimeout(() => {
                alerta.style.display = "none"
            }, 3000);
            resetForm();
        }, 3000);

    }

    function validar (event){
        if(event.target.value.trim()===""){
            showAlert(`El campo ${event.target.id} es obligatorio`,event.target.parentElement);
            email[event.target.name] = "";
            comprobarEmail();
            return
        }
        if(event.target.id === "email" && !validarEmail(event.target.value)){
            showAlert(`El email no es valido`,event.target.parentElement);
            email[event.target.name] = "";
            comprobarEmail();
            return
        }

        removeAlert(event.target.parentElement);

        email[event.target.name] = event.target.value.trim().toLowerCase();

        comprobarEmail();
    }

    function showAlert (mensaje, referencia){

        removeAlert(referencia);

        const error = document.createElement("div");
        error.textContent = mensaje;
        error.classList.add("error");
        referencia.appendChild(error);
    }

    function removeAlert (referencia){
        const alerta = referencia.querySelector(".error");
        if(alerta){
            alerta.remove();
        }
    }

    function validarEmail (email){
        const regex =  /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/;
        const resultado = regex.test(email);
        return resultado;
    }

    function comprobarEmail (){
        if(!Object.values(email).includes("")){
            buttonSend.classList.remove("send");
            buttonSend.disabled = false;
        }
        else{
            buttonSend.classList.add("send");
            buttonSend.disabled = true;
        }
    }

    function resetForm (){

        email.email="";
        email.asunto="";
        email.message="";

        formulario.reset();
        comprobarEmail();
    }
});

