//Condiciones
//si queremos si un bloq de codigo se ejecute unicamente si un criterio se ha cumplido
/*if
se declara con la palabra reservada seguida de parentesis donde hay una expresion booleana,una expresion de comparacion, igualdad q no es tan estricta,combinacion de operador de comparacion y operadores logicos, incluso valores no son como tal booleanos implicitamente javaScript los convertira a booleano

if(true)        if(false)
if(5 == 5)      if(5 == "5")
if(10) console.log("10 es truthy")
 */
let edad=15;
if(edad > 18){
    console.log("Eres Mayor de Edad");
}else{
    console.log("Eres menor de Edad");
}
//estructrua elseIf
let calificacion=1;
if(calificacion == 10){
    console.log("Excelente");
}else if(calificacion > 7){
    console.log("Muy bien ");
}else if(calificacion > 5){
    console.log("Puedes mejorar");
}else{
    console.log("Repropado");
}
