/*Es un conjunto de instrucciones que se ejecutan cuando llamamos a la funcion por lo general recibe dato y retinar un valor tiene como proposito de dividr el trabajo*/
//declaracion de funcion
function saludar(){ //se le conoce como declaracion de funcion
    /*Codigo */
    console.log("Hola dev");
}
/*Una Expresion de funcion se diferencia de una declaracion de funcion en q la expresin no inicia con la palabra function*/
let funt=function saluda(){}
//el nombre de la function es opcional
let fun=function(){}

saludar();//Para llamar a la funcion y se ejecute el bloq del codigo
/*si nos topapos con la palabra return la ejecucion de la funcion se termina*/
function cuadrado(numero){
    return numero*numero;
    console.log("ajo");
}
let cuadradroDeDos=cuadrado(2);
console.log(cuadradroDeDos);

//Alcanse de funcion y de bloq
/*Las variables que esten en el bloq solo van estar disponible dentro del bloq 
-Las declartiones con let y conts alojan el recurso en el alcnase de bloq y no en le alcanse funcional siempre y cuando esten en el mismos bloq pero afuera no pedemos 
-En cambio si ocupamos las variables con la palabra var se pone en le alcanse de solo de la funcion*/
function hola(nombre){
    if(nombre){
        //let saludo= "Hola "+nombre;
        var saludo = "Hola " + nombre;
    }
    console.log(saludo);
}
hola("Uriel");
    //console.log(saludo);
/*Cada funcion de de javaSript crea su propio scope local  */


//PARAMETROS Y ARGUMENTO
function cuadrado(numero){//El parametro es la variable que colocamos en el parentesis
    return numero * numero;
}
cuadrado(2);//el argumento es numero que los estamos pasando
/*Caracteristica
Primero no tienen un tipo de dato definido es decir un parametros puede ocupar cual quier tipo de dato 
-Al llamar la funcion No se revisan la cantidad de parametros enviados puedes enviar mas o menos argumentos de los listados
*/
function cuadra (numero = 20){ //(numero=20) podemos asignarles para que no nos salgo undefine pero si enviamos unvalor ignora el valor por defecto y nos retorna el que envio
    console.log(numero);//Me retornar undefined cuando no le enviamos un valor
    return numero*numero;
}
let resultado = cuadra(23);//Me retorna NaN
//let resultado = cuadra(2,3,4,1,3);//El interprete de Js no valua la cantidad de argumentos enviador  
console.log(resultado);
//Otra regla los valores por defecto se deben colacar despues de los parametros sin valor por defecto
function saludarr(apellido,nombre=" ++"){
    console.log(nombre,apellido);
}
saludarr("Hernandez");
//Arreglo arguments
/*Me permite recuperar un listado de los parametros que a recibido con el arreglo arguments*/ 
function sumaTodos(){
    console.log(arguments);//Dentro de una funcion me devuelve un array con los datos que enviaron 
    let suma=0;
    for(let i =0; i< arguments.length; i++){
        suma=suma + arguments[i];
        
    }
    
    console.log(suma);
}
sumaTodos(1,2,3,4,5,6,7,8,9);

/*SCOPE O ALCANSE
Es la regla que define en que parte del codigo una variable esta disponibles y en cuales no
 * Scope global:hace referencias a las variables a las funciones y objetos que pueden ser usadas cualquier parte del codigo otra de las caracteristicas las modificaciones que apliquemos sobre ellas afectan en su valor en cualquier otro lado
 * Scope Local:Nos permite definir variables con un alcanse mucho mas limitado y controlado
 *Dos varibles puede tener el mismo nombre siempre y cuando no esten en el mismo Scope o alcanse
 */
//Scope Global
var nombre="Uriel";
decirHola();
console.log(nombre);//Se modifico el valor 
function decirHola(){
    nombre="Cody";
    console.log("Hola "+ nombre);
}
//Scope local
var nomb="Cody";
function decirHolaa(){
    var nombre = "Uriel";
    console.log("Hola "+ nombre);
}
decirHolaa();
console.log(nombre);

//PASE POR VALOR Y POR REFERENCIA
/*Un argumento puede ser enviado como valor o como referencia 
* Decimos q un valor a sido enviado por referencia cuando el parametro apunta ala misma direccion q al argumento original
de manera q cuado modificamos este valor tambien afecta al argumento original
*Decimo q pasamos un valor cuando se envia una copia del argumento original esta copia esta en una dirrecion distinta
y el parametro esta apuntando a otra direccion diferente cualquie modificacion al parametro no afecta al valor original */

//por valor
//cualquier valor q no sea objeto o arreglo es PASADO POR VALOR
//las variable solo comparte el nombre pero no el valor
let ed= 20;
function modificador(ed){
    ed = 25;
    console.log("Dentro de la funcion: "+ ed);//imprime el valor modificado
}
console.log(ed);//imprimimos el primer valor
modificador(ed);//mandamos el valor envia una copia del valor original
console.log(ed);//despues de ejecucion dela function sigue conservando el valor inicial o original

//enviamos por referencia acepta arreglos y objetos
let edades= [20];
//al tener ambas apuntando ala misma direccion en ambas ocurre el cambio
function modificaro(edades){
    edades[0]= 25;
    console.log("Dentro de la funcion: "+ edades);
}
console.log(edades);//mantiene el valor original
modificaro(edades);//pasamo el valor y lo modificamos
console.log(edades);//vemos q el cambio q ocurio dentro de la funcion se conserva q ocurio en la funcion

//FUNCIONES PURAS
/*A los cambios a la referencia original las llamamos mutaciones en terminos practicos una mutacion es una modificacion a un valor*/
let arreglo = [1,2,3];
arreglo[0]= 2;//Mutacion

let valor =2;
valor+=1; //Mutacion

//Decimos q una funcion pura es aquella q no produce efectos secundarios Ej: la mutacion,cuando el valor sale por refencia o cambia su valor esa no es una funcion pura

//funcionPura
let eda = [20];
function modificadorAr(eda){
    let copia = [...eda];//Genero una copia
    copia[0]= 25;//modifico la copia y no el valor original
    return copia;//para comunicar los cambios con el exterior es preferible ocupar return
}
console.log(eda);
modificadorAr(eda);
console.log(eda);

//FIRST CLASS OBJECTS
/*En programacion decimos cuando un tipo de dato puede ser asigando a una variable retornado o envaiado como argumento se trata de un FIRST CLASS OBJECTS CITY CEN en español ciudano de primera clase para q un objeto se ha considerado de primera clase tiene q cumplir las sgtes propiedades
-Debe ser posible retornarlo
-Debe ser posible asignarlo a una variable
-Debe ser posible enviarlos como argumentos
 En JavaScript los numeros los objetos las cadenas los arreglos los booleanos son considerados primera clase*/
//Ej
return 2;
let numer=2; //el numero dos se considera un objeto de primera clase
hola(2);

function executor(funcion){
    funcion();
}
function decirHola(){
    console.log("Hola");
}
executor(decirHola);//Nota inportante cuando se esta pasando como argumento una funcion no se coloca Parentesis, los parentesis es solo para ejecutar o llamar la funcion

//Es lo mismo de sumaTodos pero ocupando conceptos de programacion funcional
function sumaTodosAlt(){
                                //estamos enviando una funcion para la ejecucion de otra   
    return Array.from(arguments).Nombrefunreduce((acc,argument)=>argument + acc,0);
}
console.log(sumaTodosAlt(1,2,3,4));

//una funcion puede retornar otra esta tipo de function tiene la tares de preconfigurar otra
function build(){
    function a(){console.log("Hola ");}
    return a;
}
let f=build();
f();//se muestra haci

//funcion anonima,aquellas q no se coloq nombre a una function pero se le asigna a una variable no se considera funciones anonimas porq adopta el nombre de la variable
function buildd(){
    return function(){console.log("hola");}
}
let ff=build();
ff();

let fff = function(){console.log("hola");}//esto no es una funcion anomima por q le asigna el nombre de la variable

//HOISTING
/*las funciones y las variables en javaScript pueden ser usadas incluso antes de ser declaradas esto se debe al proceso por el cual Js mueve la declaracion de elementos a la parte superior del Scope a eso lo llamamos hoisting */
//ejemplo a esto se refiere Hoisting
console.log(x);
var x;
//este proceso de hoisting solo se aplica para declaraciones con var y funciones

//las variables declaradas con let y const arrojaran un error
console.log(y);
let y;

//el hoisting solo aplica en declaracion de la variable y no en la asignacion
console.log(z);//nos sale error
var z=10;
console.log(z);//la asigancion es llevada hasta la sgt linea

//en las funciones son mas flexibles
/*internamente esto sucede
function suma(a,b){return a + b;}
console.log(suma(10,10));
 */
console.log(suma(10,10));
function suma(a,b){return a + b;}