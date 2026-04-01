// de esta manera estariamos importando de un archivo
// uansdo destructuring
/* const { emailTemplate } = require('./js-foundation/01-template'); */
// const { getUserById } = require('./js-foundation/03-callbacks');
const { getAge, getUUID, buildLogger } = require('./plugins/index');
const getPokemonById = require('./js-foundation/06-promesas');

const logger = buildLogger('app.js');
logger.log("hola Mundo");
logger.error("Ocurrio un erro");



// usando fetch y axios
/* getPokemonById(1)
    .then( pokemon => console.log({pokemon}))
    .catch ( error => console.log('Por favor intente de nuevo'))
    // este finally se ejecuta si o si, ya sea que la promesa termine este en resolve o reject, el finally se ejecutara al final de todo
    .finally( () => console.log("Termino la ejecucion"));
 */


    // podemos usar esta forma pero la que si coloque es mas novedosa y se ve mas pro
/* 
const newPokemon = getPokemonById(1);    
newPokemon
    .then( res => console.log({res})); */










// !Referencia a las factori function y como inyectamos dependecias, las cuales son los modulos que exportamos
/* const { buildMakePerson } = require('./js-foundation/04-factory');

const makePerson = buildMakePerson( getUUID, getAge);

const obj = { name: 'Frank', birthdate: "2006-08-09"
};

const frank = makePerson(obj);

console.log(frank);
 */
/* 
console.log(emailTemplate); */
