// Tabuada

let numero = 7;

console.log("Tabuado do", numero + ":");
for (let i = 1; i <= 10; i++) {
    console.log(numero + " x " + i + " =", numero * i);    
}

// Contagem regressiva

console.log("\nContagem regressiva:");
for (let i = 10; i >= 0; i--) {
    console.log(i);
}
console.log("Lançamento!");

// Soma de 1 a 100

let soma = 0;
for (let i = 1; i <= 100; i++) {
    soma += i;
}
console.log("\nNúmeros pares de 0 a 50");
for (let i = 0; i <= 50; i +=2) {
    console.log(i);
}