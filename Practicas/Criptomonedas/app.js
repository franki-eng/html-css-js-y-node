const criptomonedasSelect = document.querySelector("#criptomoneda");
const monedaSelect = document.querySelector("#moneda");
const ubicacionResultado = document.querySelector(".resultados");
const alertUbication = document.querySelector(".alerta");
const formulario = document.querySelector(".formulario");
const objetoBusqueda = {
    moneda: '',
    criptomoneda: ''
}

// creando una Promesa para crear los elementos
const ObtenerCriptmonedas = criptomonedas => new Promise( resolve =>{
    resolve(criptomonedas);
});

document.addEventListener('DOMContentLoaded', () =>{
    // esta funcion se esta creando para poder rellenar las 10 criptomonedas mas utilizadas, los cuales seran inyectadas al DOM
    consultarCriptomonedas();
    formulario.addEventListener('submit', submitFormulario);
    criptomonedasSelect.addEventListener('change', leerValor)
    monedaSelect.addEventListener('change', leerValor)
})

function consultarCriptomonedas() {
    const url = 'https://min-api.cryptocompare.com/data/top/mktcapfull?limit=10&tsym=USD';
    fetch(url)
        .then(response => response.json())
        .then(datos => ObtenerCriptmonedas(datos.Data))
        .then(criptomonedas => selectCriptomonedas(criptomonedas))
}

function selectCriptomonedas (criptomonedas) {
    criptomonedas.forEach(cripto => {
        const { FullName, Name } = cripto.CoinInfo;
        crearSelect(FullName, Name);
    });
}

function leerValor (event) {
    // esto es algo nuevo, para que entiendas esta funcion esta siendo llamada por 2 eventos a la vez, cuando cambia de select tanto en la moneda conmo el la criptomoneda, estos 2 eventos llaman a esta funcion, la cual esta funcion lo que hace es que en el objetoBusqueda, que es global, mediante "objetoBusqueda[event.target.name]", que esto ingresa al objetoBusqueda, busca el una propiedad que tenga el mismo nombre que el name, del select, y si existe los reemplaza o actualiza pero si no existe se crea uno nuevo, todo ello gracias a los []
    objetoBusqueda[event.target.name] = event.target.value;
}

function crearSelect (FullName, Name) {
    const elementCripto = document.createElement('option');
    elementCripto.textContent = FullName;
    elementCripto.value = Name;

    criptomonedasSelect.append(elementCripto);
}

function submitFormulario (event) {
    event.preventDefault();
    const { moneda, criptomoneda } = objetoBusqueda;

    if(moneda=== '' || criptomoneda=== ''){
        mostrarAlerta('Campos invalidos', 'error');
        return
    }
    //Consultado el API
    consultarAPI();
}

function mostrarAlerta (mensaje, tipo) {
    if(alertUbication.firstChild === null){
        const alerta = document.createElement('div');

        alerta.textContent = mensaje;
        alerta.classList.add(tipo);
        alertUbication.append(alerta);

        setTimeout(() => {
            alerta.remove();
        }, 1500);
    }
}

function consultarAPI(){
    const {moneda, criptomoneda} = objetoBusqueda;
    url = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${criptomoneda}&tsyms=${moneda}`;
    
    mostrarSpinner();

    fetch(url)
        .then(resolve => resolve.json())
        .then(datos => {
            mostrarConsultaHTML(datos.DISPLAY[criptomoneda][moneda]);
        });
}

function mostrarConsultaHTML (consulta) {
    limpiarHTML();

    const {PRICE, HIGHDAY, LOWDAY, CHANGEPCT24HOUR, LASTUPDATE} = consulta;

    const divResultado = document.createElement('div');

    divResultado.classList.add('resultado_consulta');

    divResultado.innerHTML = `
        <p>Precio:     ${PRICE}</p>
        <p>Maximo precio del dia:     ${HIGHDAY}</p>
        <p>Minimo precio del dia:     ${LOWDAY}</p>
        <p>Cambio en las ultimas 24 horas:     ${CHANGEPCT24HOUR}</p>
        <p>Ultima actualizacion:    ${LASTUPDATE}</p>
    `;
    ubicacionResultado.append(divResultado)
}

function limpiarHTML () {
    while(ubicacionResultado.firstChild){
        ubicacionResultado.firstChild.remove();
    }
}

function mostrarSpinner (){
    limpiarHTML();
    const divSpinner = document.createElement('div');
    divSpinner.classList.add("sk-cube-grid")
    
    divSpinner.innerHTML = `
        <div class="sk-cube sk-cube1"></div>
        <div class="sk-cube sk-cube2"></div>
        <div class="sk-cube sk-cube3"></div>
        <div class="sk-cube sk-cube4"></div>
        <div class="sk-cube sk-cube5"></div>
        <div class="sk-cube sk-cube6"></div>
        <div class="sk-cube sk-cube7"></div>
        <div class="sk-cube sk-cube8"></div>
        <div class="sk-cube sk-cube9"></div>
    `;

    ubicacionResultado.append(divSpinner);
}