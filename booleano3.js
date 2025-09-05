//Booleano lo ocupamos para definir dos posibles valores verdadero o falso TRUE / FALSE

//estas operaciones se ocupan en operadores logicos o de comparacion 

//algunas estructuras de control como ciclos / Condiciones utilizan estas expresiones boolenas

//tambien se ocupa como una bandera osea como un registro de que algo paso o No paso 


/*los valores que da falso o false son;
    undefined
    NaN
    null
    -0
    0
    ""   esto es cadena vacia y nos retorna false
    false
*/
/* los valores que retornan   verdadero
    1 el valor numerico 1 retorna true
    "false" nos da true cualquier cadena q no sea vacia nos retorna true
    true 
    -1 cualquier valor negativo nos evalua como  true

*/
//Una forma sencilla de saber si una exprecion es verdadero o falso es ocupar la funcion booleano

Boolean()//tenemos que cualquier expresion dato o variable de javascript y la funcion nos retornara como resultado si es true o false
var verdadero = Boolean(1);
console.log(verdadero);

var $verdadero = Boolean("false");
console.log($verdadero);

var _verdadero = Boolean("asdfa");
console.log(_verdadero);

var verda_dero = Boolean(true);
console.log(verda_dero);
 

var falso= Boolean(0);
console.log(falso);

var $falso = Boolean("");
console.log($falso);

var _falso = Boolean(false);
console.log(_falso);

var fal_so = Boolean(undefined);
console.log(fal_so);

var fal = Boolean(undefined);
console.log(fal);

var f = Boolean(NaN);
console.log(f);



// COERCION DE TIPOS  type coercion
/*cuando en nuestro codigo interacturan dos tipos de datos distintos en una misma operacion javascript hara una conversion implicita de datos a lal que llamos Type coercion  */
parseInt("200");
// el parseInt podemos decir que son conversiones explicitas quiere decir que visualmente yo puedo percibir un cambio en el tipo de dato  a demas que yo mismo estoy mandano a llamr a la conversion de este tipo de dato con el parseInt


//Las conversiones implicitas no son tan visibles y no las llamos nosotros se hacen automaticamente por ej.
console.log("10" + 5);//para llegar a este resultado se realiso un proceso de convercion implicita del numero que fue comvertido a un string 

console.log("10" == 10)//Aca lo que pasa no Ignora el tipo de dato simplemete esta sucediendo una conversion implicita de alguno o de ambos dato hacia un tipo de dato en comun luego de eso se compara

// el interprete se encargar de llevarles un tipo de dato nesesario para que sea en comun

// Es por eso que para evitar estos comportamiento se dice que la conversion se haga explicitamente

console.log(Number("10") + 5);//haca cambiamo el tipo de dato del 10 a number para que se sume
console.log("10" === 10); // aca comparamo el tipo de dato mas
//
