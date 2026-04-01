// esto es un patron de adaptador, ya que si en algun momento deseamos cambiar nuestros modulos, solo seria necesario cambiarlo en esta parte mas no en todo el el main principal, y solo seria cambiarlo aqui y exportalo

const { v4: uuidv4 } = require('uuid');

// getUUID is a function that return only UUID

const getUUID = () => {
    return uuidv4();
}

module.exports = {
    getUUID
}