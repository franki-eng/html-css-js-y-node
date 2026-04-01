/* ejemplo facil de entender, cuando ponemos async antes de una funccion esta se convierte en una funcion asincrona
la cual devuelve una promesa, por ender debe de ser trata como una, por ellos uso then, uso el metodo then
y el mensaje que fue guardado en mensaje y lo muestro con un console.log */
async function saludar() {
    return "¡Hola!";
}

saludar().then((mensaje) => console.log(mensaje)); // Imprime: ¡Hola!

/* este es un ejemplo mas claro de como funciona await, await le dice a js que espere a que la promesa sea resulta
o rechazada */

function obtenerNumero() {
    return new Promise((resolve, reject) => {
        setTimeout(() => resolve(42), 2000);
    });
}

async function mostrarNumero() {
    console.log("Esperando al número...");
    const numero = await obtenerNumero();
    console.log("El número es:", numero);
}

mostrarNumero(); 
// Imprime "Esperando al número..."
// Luego, después de 2 segundos, imprime "El número es: 42"

