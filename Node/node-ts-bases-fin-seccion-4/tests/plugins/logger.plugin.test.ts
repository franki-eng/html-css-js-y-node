import { logger as winstonLogger, buildLogger } from "../../src/plugins/logger.plugin";


describe('plugins/logger.plugins.ts', ()=> {
  
  test('buildLogger should return a function logger', ()=>{
    const logger = buildLogger('test');
    
    expect(typeof logger.log).toBe('function');
    expect(typeof logger.error).toBe('function');
  
    });
  
  test('logger.log should log a message', ()=> {
    // aca estamos poniendo un spia para que cada que se mande a la llamar a esa funcion con log, se active el spia
    const winstonLoggerMock = jest.spyOn(winstonLogger, 'log');

    
    // log
    const message = 'test Message';
    const service = 'test Service';
    const logger = buildLogger(service);
    // aca estamos llamando a la funcion logger.log, para que el spia se active 
    logger.log(message);
    
    // aca estamos esperando que la funcion sea llamada y que contenga estos arguemntos y dentro de ello estamos esperando que minimamente tenga level, message e service
    expect(winstonLoggerMock).toHaveBeenCalledWith(
        'info',
        expect.objectContaining({
            level: 'info',
            message,
            service,
        }),
    );
  });

  test('logger.error should error message', ()=> {
    const winstonLoggerMock = jest.spyOn(winstonLogger, 'error');

    const message = 'test Error Message';
    const service = 'test Service';
    const logger = buildLogger(service);

    logger.error(message);

    expect(winstonLoggerMock).toHaveBeenCalledWith(
      'error',
      expect.objectContaining({
        message,
        service,
      })
    )
  });
});