//Dado un párrafo que contiene números mezclados con texto, extrae todos los números usando expresiones regulares. Calcula el promedio de esos números y muestra cuántos de ellos son mayores que el promedio.

const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

function analizarNumerosEnTexto(parrafo) {
    const numerosEncontrados = parrafo.match(/\d+(\.\d+)?/g);
    
    if (!numerosEncontrados || numerosEncontrados.length === 0) {
        return "No hay numeros en el texto";
    }
    
    const numeros = numerosEncontrados.map(num => parseFloat(num));
    const suma = numeros.reduce((total, num) => total + num, 0);
    const promedio = suma / numeros.length;
    const mayoresAlPromedio = numeros.filter(num => num > promedio).length;
    
    return {
        numeros: numeros,
        promedio: promedio.toFixed(2),
        totalNumeros: numeros.length,
        mayoresAlPromedio: mayoresAlPromedio
    };
}

readline.question('Ingresa un texto con datos numericos incluidos: ', (texto) => {
    const resultado = analizarNumerosEnTexto(texto);
    console.log('Numeros encontrados:', resultado.numeros);
    console.log('Promedio:', resultado.promedio);
    console.log('Total de numeros:', resultado.totalNumeros);
    console.log('Numeros mayores al promedio:', resultado.mayoresAlPromedio);
    readline.close();
});