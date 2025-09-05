/*ARREGLOS Y SUS USOS 
En programacion un arreglo es una coleccion de datos agrupados en una sola Estructura
En terminos de Uso son colecciones de Dato q podemos prosesar en conjunto
-Si los Datos q vas a usar en tu programan se acceden en algun orden o se seleccionan de alguna manera 
definida nesecitas ocupar Arreglo*/
let calificacion = [10,9,8,7,9];
//el primer elemento (10) esta en la posicion 0
/*Caracteristicas del arreglo
-Pueden almacenar cualquier tipo de dato de primera clase, funciones, objetos, numeros,cadenas, booleanos e incluso otros arreglos
-Una de las propiedades de los arreglos es su longitud, la longitud es igual a la cantidad de elementos dentro del arreglo
-Cada elemento en el arreglo ocupa una posicion, y se addede adicho elemento usando el nombre del arreglo mas la posicion del elemento q queremos, a dicha posicion tambien se la conoce como indice
-Las posiciones de los elementos inician a contar desde 0, de manera q el primer elemento del arreglo tiene como indice 0
-La ultima posicion del arreglo es igual a la longitud del arreglo, menos uno, ese menos uno responde al hecho de q la cuenta inicia desde 0*/

//CONCEPTOS BASICOS DE LOS ARREGLOS
let arreglo = [];
//Un arreglo puede almacena diferentes tipos de datos
arreglo = ["rail", "adf", "da", 1, {},function(){},[1,23]];
console.log(arreglo);//mostrar arreglo
console.log(arreglo[5]);//mostrar el elemento 1 en posicion 0
arreglo[0]= "expres";//le reagsianmos el valor y le indicamos en cual posicion
console.log(arreglo);
//arreglo.push(3)podemos agregar nuevos elementos al arreglo, nos agrega al ultimo elemento del array
arreglo.push(3);
console.log(arreglo);
//el metodo unshift(3); agrega el elemento al principio del arreglo
arreglo.unshift(3);
console.log(arreglo);
//pop(); elimina el ultimo elemento del arreglo
arreglo.pop();
console.log(arreglo);
//shift(); elimina el primer elemento del arreglo
arreglo.shift();
console.log(arreglo);

//el metodo pop,shift retorna el valor eliminado
/*let eliminado = arreglo.shift();
console.log(arreglo);
console.log(eliminado);
let eliminad = arreglo.pop();
console.log(arreglo);
console.log(eliminad); */
/*El metodo unshift,push el resultado q retorna es la nueva longitud o dimension del arreglo
let resultado = arreglo.push(10);
console.log(arreglo);
console.log(resultado);
let result = arreglo.unshift(10);
console.log(arreglo);
console.log(result);*/

//RECORRER UN ARREGLO
/*Usaremos ciclos parra recorrer un arreglo el ciclo mas comodo es el For
Siempre se inicializa en 0 por q los arreglos se manejan en 0 y luego la condicion si "i" es menor a la Longitud del arreglo y luego se incrementa el indice para pasarse de posicion, para saber la longitud del arreglo es la ultima de la posicion por la longitud menos 1 
for(let i = 0; i< arreglo.length; i++){

}
*/
let arregloFor=[1,2,3,4];
for(let i =0; i<arregloFor.length; i++){
    console.log(arregloFor[i]);
}
//si queremos mostrar el arreglo de atras hacia delante
for(let i = arregloFor.length-1 ; i >=0; i--){
    console.log(arregloFor[i]);
}
//luego en ocaciones sabemos guardar el elemento q estamos iterando en una variable el resualtado deberia ser el mismo
for(let i =0; i<arregloFor.length; i++){
    let elemento = arregloFor[i];
    console.log(elemento);
} 

//RECORRER UN ARREGLO CON  forEach 
/*forEach es um metodo q nos permite recorrer el arreglo es una alternativa al ciclo for con la diferencia de que siertos argumentos forEach se puede percibir mas Expresivo al momento de leer el codigo */
let lenguajes = ["ruby","php","javaScript","python"];
for(let i=0; i<lenguajes.length; i++){
    console.log(lenguajes[i]);
}
/*forEach es un metodo del arreglos mismo donde abrimos parentesis y llamamos como parametro una funcion anonima
En el parametro de la funccion el primer parametro es arbitrario en el primer argumento muestra con el elemento q estamos iterando en ese espacio va estar recibiendo cada uno de los elementos del arreglo
En el segundo parametro es para la posicion del elemento 
el Tercer parametro es para mostrar el arreglo completo con el q estamo iterando 
Como segundo argumento es el this pero es opcional*/
lenguajes.forEach(function(lenguajes,indice,arreglo){
    console.log(lenguajes);
    console.log(lenguajes,indice);
    console.log(lenguajes,indice,arreglo);
});

//MODIFICAR ARREGLOS CON MAP
/*map es un metodo, map lo q hace es generar un nuevo arreglo luego de aplicar una operacion de modificacion para cada elemento de la coleccion original es decir de una coleccion original se produce un nuevo arreglo despues de ejecutar una funcion de modificacion para cada uno de los elementos del arreglo original */
let numeros_map=[2,3,5,1,34];
//map es solo un metodo q se ejecuta despues del arreglo
//recibe una funcion q tambien se va ejecutar una ves para cada elemento
/*La caracteristica distintiva de map q utilizara aquello q retorne la funcion para crear un nuevo arreglo el resultado de map es el nuevo arreglo generado
El metodo map no modifica el arreglo original
*/

//numeros_map.map(function(){});  Esta la SINTAXIS
//se coloca un argumento el nombre del argumento es arbitrario haci se almacena el elemento del array 

let cuadrados = numeros_map.map(function(numeros_map){
    return numeros_map * numeros_map;
});
console.log(cuadrados);
/*Esto es lo q pasa con el metodo map
2 => [4] Ejecuta la funcion y retornar el arreglo en un nuevo arreglo donde se almacena en el cuadrados donde respeta su posicion original
3 => [4,9] 
5 => [4,9,25] 
1 => [4,9,25,1] 
34 => [4,9,25,1,1156]
cuadrados = [4,9,25,1,1156] 

*/
let numeroS = ["10","5","4","3"];
//igual acepta los tres argumentos de la funcion y el segundo parametro del metodo map el this
//haca le estamos reacinando el valor a numeroS
numeroS=numeroS.map(function(numeroString,indice,arreglo){
    console.log(numeroString,indice,arreglo);
    return parseInt(numeroString);//lo convertimos a numero Enteros
});
console.log(numeroS);
//NORMALMENTE SE OCUPA EL map CUANDO QUEREMOS TRANSFORMAR TODOS LOS ELEMENTOS A UNO NUEVO PODEMOS OCUPAR EL map
