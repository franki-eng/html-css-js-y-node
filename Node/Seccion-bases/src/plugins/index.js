// este archivo es para poder juntar todo los modulos que vienen de una misma ruta, para poder juntar todo y para que sea mas ordenado

const { getUUID } = require('../plugins/get-id.plugin');
const { getAge } = require('../plugins/get-age.plugin');

const { http } = require('../plugins/htttp-client.plugin');
const buildLogger = require('../plugins/loggers.plugin');

module.exports = {
    getUUID,
    getAge,
    http,
    buildLogger,
}