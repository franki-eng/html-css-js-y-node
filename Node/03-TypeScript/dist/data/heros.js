"use strict";
// este interface, es como una restriccion o mejor dicho como una guia del objeto, la cual debe de seguir, como una estructa
Object.defineProperty(exports, "__esModule", { value: true });
exports.heroes = void 0;
exports.heroes = [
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
