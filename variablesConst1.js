/*las palabras let var seguido del nombre o identificador la variable nombre esta indicando a un valor 

las const se les declara con la palabra reservada const le colocamo su nombre y le asignamos un valor

javascript es un lenguaje de tipado dinamico quiere decir una variable puede almacenar distintos tipos de datos y el programa se encargara de asignar un tip o el tipo

para obtener el valor de una variable hacemos referencias a su identificador

los nombres de las variables no pueden contener espacio 
"let mi nombre"
tambien no se pueden ocupar como nombre las palabras reservadas
let var= Uriel;

 Tienen que enpezar con una letra con signo de dolar una barra hacia abajo 
 let $nombre
 let _nombre
 let nombre*/
let nombre= "asaf";
nombre=23;
nombre=2.3;
console.log(nombre);

/*Un numero es un valor que se puede usar en matematica en javascript se deci number sin importar si es Entero o float 
Operaciones aritmeticas

*/
let _Suma=2+2;
let sumaDecimal=2.5+2.5;
let multiplicacion=10*2;
let resta= 10-2;
let division=10/2;
let _residuo = 10%2;
let residuo= 10 %3;
console.log(_Suma);
console.log(sumaDecimal);
console.log(multiplicacion);
console.log(resta);
console.log(division);
console.log(_residuo);
console.log(residuo);
/*Para operaciones mas complejas podemos llamar a las librerias math*/
console.log(Math.PI);//si queremos el valor de PI
console.log(Math.pow(10,2));//si queremos el valor de 10 a al potencia de 2
console.log(Math.pow(10,3)); 
console.log(Math.round(10.2));//redondear un decimal al entero mas sercano
console.log(Math.round(5.6));
console.log(Math.sqrt(4));//para sacar la raiz cuadrada de un valor             