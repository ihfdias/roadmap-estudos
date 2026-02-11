// Função Simples  

function saudar(nome) {
    console.log("Olá, " + nome + "!");
}

saudar("João");
saudar("Maria");

// Função com retorno

function somar(a, b) {
    return a + b;
}

let resultado = somar(5, 3);
console.log("Resultado:", resultado);

// Função de cálculo de IMC

function calcularIMC(peso, altura) {
    let imc = peso / (altura * altura);
    return imc.toFixed(2);
}

function classificarIMC(imc) {
    if (imc < 18.5) return "Abaixo do peso";
    if (imc < 25) return "Peso normal";
    if (imc < 30) return "Sobrepeso";
    return "Obesidade";
}

let meuIMC = calcularIMC(70, 1.75);
console.log("IMC:", meuIMC);
console.log("Classificação:", classificarIMC(meuIMC));

// DESAFIO: Função que verifica se número é primo
function ehPrimo(num) {
    if (num < 2) return false;
    for (let i = 2; i < num; i++) {
        if (num % i === 0) return false;
    }
    return true;
}

console.log("7 é primo?", ehPrimo(7));
console.log("10 é primo?", ehPrimo(10));