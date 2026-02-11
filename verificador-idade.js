let idade = 25;

if (idade < 12) {
    console.log("Criança");
} else if (idade < 18) {
    console.log("Adolescente");
} else if (idade < 60) {
    console.log("Adulto"); 
} else {
    console.log("Idoso");
}

// DESAFIO: Sistema de notas
let nota = 7.5;

if (nota >= 7) {
    console.log("Aprovado!");
} else if (nota >= 5) {
    console.log("Recuperação");
} else {
    console.log("Reprovado");
}

// DESAFIO 2: Verificador de número par/ímpar
let numero = 42;

if (numero % 2 === 0) {
    console.log("Par");
} else {
    console.log("Ímpar");
}