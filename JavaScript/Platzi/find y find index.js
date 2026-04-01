// find() aplica una funcion a un array, iterando cada elemento, busca el primer elemento que cumpla
// con las condicion y ahi termina, si no encuentra nada devuelve undefined
// Find()
let numbers = [5, 12, 8, 130, 44];
let found = numbers.find(element => element > 10);
// aunque 130 y 44 cumplen con la condicion, no se toman en cuenta por que solo devuelve el primer elemento que encuetra
// que cumpla la funcion
console.log("El primer elemento mayor a 10 es: "+found); // 12
//ejemplo con un objeto
let productos = [
    {producto: "avion", price: 150000, cantida: 3},
    {producto: "carro", price: 3000, cantidad: 6},
    {producto: "phone", price: 900, cantidad: 10},
];

let productoEncontrado = productos.find(product => product.price<=1000);
console.log(productoEncontrado);

// el findIndex() es igual al find normal, pero este nos retorna el indice, mas no el valor del elementos, si no 
// la posicion del elementos y si no lo encuentra nos retorna -1

let platos= [1,15, 65, 78, 120, 5];
let newPlatos= platos.findIndex(element => element>=5);
// busca el primer valor que sea mayor o igual a 15, y nos retorno la posicion de este, osea 1
console.log("La posicion de "+platos[newPlatos]+" en el array es : "+newPlatos);

// ejemplo con un objeto 
let products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Phone", price: 500 },
    { id: 3, name: "Tablet", price: 300 }
];

let productIndex = products.findIndex(product => product.name === "Tablet");
console.log(productIndex); // 2
