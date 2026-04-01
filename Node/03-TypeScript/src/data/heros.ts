// este interface, es como una restriccion o mejor dicho como una guia del objeto, la cual debe de seguir, como una estructa
// Una interfaz define un contrato que los objetos deben cumplir. Es como un "molde" que describe cómo debe lucir un objeto, incluyendo las propiedades y sus tipos.
interface Hero {
    id: number,
    name: string,
    owner: string
}

export const heroes: Hero[] = [
    {
        id: 1,
        name: 'Iron man',
        owner: 'marvel'
    },
    {
        id: 2,
        name: 'Spiderman',
        owner: 'marvel'
    },
    {
        id: 3,
        name: 'Batman',
        owner: 'DC'
    },
    {
        id: 4,
        name: 'Ñawi',
        owner: 'Llanteria'
    }
];

/* en ves de hacerlo de la manera antigua que era:

module.exports = {
    heroes
} */