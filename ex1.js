//declare un empty array para almacenar los números
let numbersArray = [];

// inicialice una variable para controlar el bucle
let i = 1;

//use un bucle while para iterar desde 1 hasta 20
while (i <= 20) {
  // use el método push para agregar el número actual al array
  numbersArray.push(i);
  
  //incremente la variable para evitar un bucle infinito
  i++;
}

// imprime el array resultante en la consola
console.log(numbersArray);