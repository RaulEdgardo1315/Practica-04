//Crea una función que reciba una fecha en formato "YYYY-MM-DD" como string. Valida que la fecha sea correcta (por ejemplo, que el mes esté entre 1 y 12, y el día sea válido para ese mes). Si es válida, convierte la fecha a timestamp numérico usando Date.parse() y muestra el resultado. Si no es válida, muestra un mensaje de error.

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Introduzca una fecha con el formato YYYY-MM-DD: ", (fecha) => {
  let partes = fecha.split("-");
  if (partes.length !== 3) {
    console.log("Formato no valido. Use YYYY-MM-DD");
    rl.close();
    return;
  }

  let año = parseInt(partes[0]);
  let mes = parseInt(partes[1]);
  let dia = parseInt(partes[2]);

  if (mes < 1 || mes > 12) {
    console.log("Mes no valido");
    rl.close();
    return;
  }

  let diasMes = new Date(año, mes, 0).getDate();
  if (dia < 1 || dia > diasMes) {
    console.log("⚠️ Dia no valido");
    rl.close();
    return;
  }

  console.log("FECHA VALIDA");
  console.log("Timestamp:", Date.parse(fecha));
  rl.close();
});
