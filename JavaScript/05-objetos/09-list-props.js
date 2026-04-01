const punto = {
    x: 10,
    y: 15,
    dibujar(){
        console.log("dibujando");
    }
    /* lo mismo que el de arriba */
    /* dibujar: function(){
        console.log("dibujando");
    } */
};
/* delete punto.dibujar; */
if("dibujar" in punto){
    punto.dibujar();
}

/* es lo mismo que el de mas abajo */
/* ley keys = Object.keys(punto); */
/* console.log(Object.keys(punto)); */ 

/* Object.keys(punto); el parametro que pasamos, osea punto, este metodo de keys, nos devuelve
solo el valor de las propiedades mediante un array */
for (let item of Object.keys(punto)){
    console.log(item, punto[item]);
}
console.log("-------------")

/* es lo mismo que el arriba pero este nos devuelve un array par por cada valor del arrya,
quiere decir que nos devuelve la propiedad y el valor */
for ( let entry of Object.entries(punto)){
    console.log(entry);
}

let nose= {
    name: "Tio ñawi",
    yara: function(message){
        console.log(`${this.name} dice:  ${message}`);
    }
}
nose.yara("hoy te toca")

function ahorra(){
    let nombre= "frank";
    function losa (){
        console.log("me llamo "+nombre);
    }
    return losa;
}

const nose2 = ahorra();
nose2();