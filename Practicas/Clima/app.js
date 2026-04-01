// varibles
const container = document.querySelector(".container");
const resultado = document.querySelector(".datos_container");
const formulario = document.querySelector(".formulario");
const alertasUbication = document.querySelector(".alertas");
const textDefault = document.querySelector(".default");

window.addEventListener('load', () => {
    formulario.addEventListener('submit', buscarClima);
});

function buscarClima(event) {
    event.preventDefault();

    //validar
    const ciudad = document.querySelector("#ciudad").value;
    const pais = document.querySelector("#pais").value;

    if(ciudad === '' || pais=== ''){
        crearAlerta('Ambos campos son necesarios', 'error');
        return;
    }
    //Consultando API

    consultarAPI(ciudad, pais);
}

function crearAlerta(mensaje, tipo) {
    if(alertasUbication.firstChild === null){
        const alerta = document.createElement("div");
        alerta.classList.add(tipo);
        alerta.textContent = mensaje;

        alertasUbication.append(alerta);

        setTimeout(() => {
            alerta.remove();
        }, 1800);
    }
    else{
        console.log("tienes un hijo")
    }
}
function consultarAPI(ciudad, pais) {
    const appID = '26253239427b39763af436dd0221ebee';

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad},${pais}&appid=${appID}`;

    fetch(url)
        .then( resolve => {
            return resolve.json();
        })
        .then( datos => {
            if(datos.cod === 200){
                mostrarCLima(datos);
            }
            else{
                crearAlerta('Ciudad no valida', 'error');
            }
        })
        .catch( error => {
            console.log(error);
        });
}

function mostrarCLima (datos) {
    // estamos sacando un objeto que esta dentro de otro objeto
    const { name, main: { temp, temp_max, temp_min } } = datos;

    const  grados = conversionGrados (temp, temp_max, temp_min);
    
    const { gradosNormales, grados_min, grados_max } = grados;
    
    insertarClima(gradosNormales, grados_min, grados_max, name);

}

function insertarClima (gradosNormales, grados_min, grados_max, name){
    const clima = document.createElement('div');
    textDefault.remove();
    resultado.lastChild.remove();
    clima.classList.add("nuevo");
    if(resultado.firstChild.classList === 'nuevo'){
        resultado.firstChild.remove();
        console.log(resultado.firstChild);
    }
    console.log()
    clima.innerHTML += `
        <h3 class="titulo_clima">${name}</h3>
        <div class="clima_central">${gradosNormales}°C</div>
        <div class="max_clima">min ${grados_min}°C</div>
        <div class="min_clima">max ${grados_max}°C</div>
    `;

    resultado.append(clima);
    formulario.reset();

}

function conversionGrados (temp, temp_max, temp_min) {

    const gradosNormales = Math.round(temp - 273.1);
    const grados_min =  Math.round(temp_max - 273.1) ;
    const grados_max =  Math.round(temp_min - 273.1) ;

    return {
        gradosNormales,
        grados_min,
        grados_max
    }
}