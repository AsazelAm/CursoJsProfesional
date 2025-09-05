/*
    los operadores logicos retornan cualquier tipo de valor ya sea booleano o numericos cadenas objetos etc
    
    4 OPERADORES LOGICOS 
    && El operador AND
    || El operador OR
    ! El operador de negacion  o Not
    ?? El operador nullish coalecing // fusion de nulos o union nulosa
*/

 //el operador AND se declara con el ampersan se declara podemos pasar cualquier tipo de dato de izquierda o derecha
 /* 
    20 && 10 
    "Hola" && ""
    true && false

    El resulatado de este operador es truthy va retornar el valor verdadero si todos los valores son verdaderos en cambia si algono de los valores son falsos nos dara una expresion false
 */
console.log(true && true);
console.log(true && false);
console.log(false && true);
console.log(false && false);

let edad= 28;
console.log(edad > 18 && edad < 30);

console.log(10 && 0);//en este caso javascript lo transforma de forma implicita a representaciones booleanas el AND busca el primer valor false o lo retorna 
let fal = 0;
f = Boolean(fal);
console.log(10 && f);

console.log(20 && 10)//en cambio si no encuetra ningun valor false retorna el ultimo valor truth

console.log(0 && true && false);

 //EL OPERADOR OR ||
 /*LO QUE HACE RETORNAR EL Operador OR si almenos un valor es verdadero envia verdadero y retorna false si ninguno lo es */
 console.log(true || true);
 console.log(true || false);
 console.log(false || true);
 console.log(false || false);
 //algo interesante del operador OR trasque encuentra un valor verdadero ya no continua ejecutando la expresion
 let $edad= 20;
 console.log($edad > 10 || $edad < sdaagffa);
    console.log($edad < asasdfas || edad > 18);

 //el operador OR retorna el primer valor verdadero perro si no hay ningun valor truth retorna el primero valor false