/* para las funciones constructoras debemos de usar la primera letra 
en mayuscula */
// {id:1, recuperarClave: function( ){}

function Usuario(){
    this.id = 1;
    this.recuperarClave= function(){
        return ($id);
    }
}

let usuario = new Usuario();
console.log(usuario.recuperarClave());
console.log(); // En el navegador, esto imprimirá el objeto `window`.
