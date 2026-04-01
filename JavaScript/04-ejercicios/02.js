function nombre_resolucion(ancho, alto){
    switch(ancho>=0 && alto >=0){
        case(ancho>=7680 && alto>=4320):
            console.log("8K");
            break;
        case(ancho>=3840 && alto>=2160):
            console.log("4K");
            break;
        case(ancho>=2560 && alto>=1440):
            console.log("WQHD");
            break;
        case(ancho>=1920 && alto>=1080):
            console.log("FHD");
            break;
        case(ancho>=1280 && alto>=720):
            console.log("HD");
            break;
        default:
            console.log("Falso");
    }
}
let nombre = nombre_resolucion(3840,2160);
/* console.log(nombre) */;