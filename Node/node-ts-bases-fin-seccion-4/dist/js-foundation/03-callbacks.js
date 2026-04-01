"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserById = void 0;
const users = [
    {
        id: 1,
        name: 'Jhon Doe',
    },
    {
        id: 2,
        name: 'Jane Doe',
    }
];
// callback: (err?: string, user?:User) => void, se que no vas a recordar esto, pero esta es una funcion callbackify, la cual no retorna nada, ya que retorna void, tiene 2 parametros los cuales no son opcionales, al tener "?", al tener esto, se hacen opcional y cuando ya si se usen tendran un valor
function getUserById(id, callback) {
    const user = users.find(function (user) {
        return user.id === id;
    });
    if (!user) {
        return callback(`User not found with id ${id}`);
    }
    return callback(undefined, user);
}
exports.getUserById = getUserById;
