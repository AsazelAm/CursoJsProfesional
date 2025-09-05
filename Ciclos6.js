//Imprimir numeros del 1 al 10
//ciclo for
//Ciclos se declara en 3 partes
/*instruccion inicial
condicion
instrucion despues de cada iteracion    iteracion es un sinonimo de repeticion*/
for(let i=1;i<=10; i= i+1){ //el valor actual de la variable incrementale 1
    console.log(i);
    if(i == 5){
        break;
    }
}
/*se puede ocupar break en un ciclo lo q va hacer terminar el codigo, terminar el ciclo  */
//se cumple el ciclo y despues sigue el codigo
console.log("asag");

for(let i=1; i<=10; i++){
    console.log(i);
    if (i % 2 != 0) {
        continue;
    }
    console.log("Es par");//se salta este codigo si el residuo es diferente de 0
}
console.log("Asaf");

//ciclo while
/* es un poco mas abierto tenemos una condicion mientras la condicion sea verdadera se cumple el bloq
primero se cumple la condicion luego la iteracion*/
while(false){//si es falso no se ejecuta el codigo
    console.log("Hola");
}
let i = 1;
while(i<=10){
    console.log(i);
    i++ //si ignora el incremeto estariamos creando un ciclo infinito
}
/*while(prompt()){
    console.log("ejecucion");
}
prompt habre una ventanita para si ingresa un vlor se ejecuta infinita veces si no ingresa algun valor se toma como false
*/

//do while
/*la diferecia entre do while ejecuta el bloq primero y luego verfica si se cumple el la condicion despues de la iteracion */