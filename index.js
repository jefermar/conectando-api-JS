/*function saludar(nombre, callback) {
  console.log(`Hola, ${nombre}`);
  callback();
}
function despedirse() {
    console.log("Adiós");
}
saludar("Jeferson", despedirse);

//nomina:

function calcularNomina(salario, callback) {
  let salarioFinal = salario - (callback(salario));
  return salarioFinal;
}
// Uso de la función calcularNomina con la función prestamos como callback
function prestamos(salario) {
   return salario = 100000;
}

let pagoTotal = calcularNomina(1800000, prestamos);
console.log(`El pago total del salario es: ${pagoTotal}
    su descuento por prestamos es de 1000.000`);*/

/*uso de setTimeout para simular asincronismo
setTimeout(saludar, 3000, "Jeferson", despedirse);
*/

//reto:

function reto(hechizo, callback) {
    console.log(`el hechizo, ${hechizo}`);
    callback();
}

function ataque() {
    console.log("Ataque con varita mágica");
}   

reto("Expecto Patronum", ataque);
setTimeout(reto, 5000, "alacazammm!!", ataque);