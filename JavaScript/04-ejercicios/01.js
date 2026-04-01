function cualEsMayor(a, b){
    /* son lo mismo; */
    
    /* let yara;
    if(a>b){
        yara=a;
    }
    else if(a===b){
        yara=b;
    }
    else{
        yara =b;
    }
    return yara; */

    return a>b ? a:b;
}
let mayor =cualEsMayor(30, 8);
console.log(mayor);