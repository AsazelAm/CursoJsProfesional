//Nos permite formular expresiones booleanas que retornan true o false

// 8 operadores de Comparacion
/*
    == Igual
    === Estrictamente Igual con el tipo de dato

    != Desigualdad
    !== Desigualdad estricta

    x > y Mayor que
    x < y Menor que

    >= Mayor o igual que
    <= Menor o igual que
*/

let resultado = 2 < 4;
console.log(resultado);//nos tiene que dar un resultado booleano

let edad =18;
let $resultado = edad == 18; //compara si ambos valores son iguales
console.log($resultado);

let ed_ad = 12;
let resul_tado = ed_ad != 18;//la desigualdad o diferente que va retornar true cuando los valores son diferentes
console.log(resul_tado);

//se puede comparar cadena de texto
let nombre = "Asaf";
let reLsuTado = nombre == "Cody";
console.log(reLsuTado);

//Se comparan utilizando el orden lexicografico estandar utilizando valores unicos se utilizan el valor numerico de los caracteres de como aparece para hacer esa comparacion las que estan al inicio del abecedario tienen un valor menor y las que estan al final tienen un valor mayor, Cuando las dos letras son iguales pues se utiliza las que siguen

let $Nombres = "Pedro";
let reSuLTadO = $Nombres > "Juan";
console.log(reSuLTadO);



let $name= "Uiel"; 
let $re_sultado = $name > "Uody";
console.log($re_sultado);

let _Name= "aaiel";
let _resulTado = _Name > "Uody";//las minusculas aparecen despues de la mayusculas
console.log(_resulTado);