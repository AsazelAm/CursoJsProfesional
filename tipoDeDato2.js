/*JavaScript es caracterizado como debilmente tipado
auque la flexibilidad de las variables es mucho del tipado,las variables tiene tipo de dato

los tipos de datos son anotaciones que agregamos a la informacion de nuestro programa para que el interprete o el compilador use y maneje esta informacion por Ej
Un programa puede decidir cuanto espacio de memoria de ram nesecita un dato atravex del tipo que se le fue asignado


TIPOS DE DATOS
los tipos de datos primitivos de javascript son inmutables
- String = para texto
-number = numeros
-boolean = para verdadero o falso
-undefined = para la ausensia del valor
-symbol
-null

no nesecitamos definir el tipos de dato para trabajar con ellos el interprete se encargara de definir el tipo de dato
*/

let number = "hola";//inmutables que quiere decir que no puede cambiar su valor no puede ser alterado
number= 20; //en este ejemplo no estamos modificanod la cadena de texto el "hola", simplemente le estamos diciendo a la variable 
// que apunte a un nuevo valor en este momento javaScript cambiara el tipo de dato a Number
 
//Cada valor Primitipo tiene un equibalente en objeto
//podemos ocupar las funciones
String();
Number();
Boolean();
Symbol();

//BigInt();//para trasforma un primitivo en su  equivalente de un objeto

//algo interesante de estas funciones las podemos ocupar para cambiar el tipo de dato

console.log(Number("20"));//le comvertimos de cadena de texto a number
console.log(String(20));//de number a string

console.log(parseInt("200"));//nos permite cambiar un valor a un number Entero
console.log(parseFloat("20.32"));//par cambiar el valor a number con su decimal

//todos los objetos tiene un methodo especial
console.log(Number(200).toString());//estoy convirtiendo el number 200 hacia el objeto Number su equivalente en objeto para poder llamar el methodo toString()

//toString() nos permite cambiar todo los objetos en una representacion en texto utilizando este objeto
let n = "4";
console.log(n);
console.log(Number(n).toString());