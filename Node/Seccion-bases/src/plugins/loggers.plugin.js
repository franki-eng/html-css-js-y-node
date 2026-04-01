const winston = require('winston');
const { combine, timestamp, json } = winston.format;

// con el combine, estamos combinando 2 funciones, la timestamp es para obtener la fecha y hora en al cual fue el error o info, con el json, era igual al que estaba como default, osea, le decimos que los mensajes se mostraran en formato json

// winstons es un logger es cual nos ayuda a ordenar y organizar los errores para que sean mas legibles y tengamos mayor productividad

const logger = winston.createLogger({
    level: 'info',
    format: combine(
        timestamp(),
        json(),
    ),
/*     defaultMeta: { service: 'user-service' }, */
    transports: [
      //
      // - Write all logs with importance level of `error` or higher to `error.log`
      //   (i.e., error, fatal, but not other levels)
      //
        //   esas nuevas carpetas que se crearon, son debido a esto 
      new winston.transports.File({ filename: 'error.log', level: 'error' }),
      //
      // - Write all logs with importance level of `info` or higher to `combined.log`
      //   (i.e., fatal, error, warn, and info, but not trace)
      //
      new winston.transports.File({ filename: 'combined.log' }),
    ],
});


logger.add(new winston.transports.Console({
    format: winston.format.simple(),
}));

// esto seria una forma de usar el console.log(), usando winston, ya que aparte de mostrar el mensaje estariamos mosntrado de donde VideoEncoder, osea el servicio

module.exports = function buildLogger (service) {
    return {
        log: (message) => {
            logger.log('info', {message, service});
        },
        error: (message) => {
            logger.error('error', {message, service});
        }
    }
}
