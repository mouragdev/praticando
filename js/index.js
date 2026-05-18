function calcularDesconto() {
    // Entrada
    let valorOriginal = document.getElementById("valor").valueAsNumber;
    let desconto = document.getElementById("desconto").valueAsNumber;
    let resultado = document.getElementById("resultado");

    // Processamento
    let valorDesconto = (valorOriginal * desconto) / 100;
    let valorFinal = valorOriginal - valorDesconto;

    // Saida
    resultado.textContent = "O valor com desconto é de: " + valorFinal;
}

function calcularImc() {
    // Entrada
    let peso = document.getElementById("peso").valueAsNumber;
    let altura = document.getElementById("altura").valueAsNumber;
    let resultadoImc = document.getElementById("resultado-imc");
    let categoriaImc = document.getElementById("resultado-categoria");

    console.log(peso)
    console.log(altura)


    // Processamento
    let imc = peso / (altura * altura);

    // Saida

    resultadoImc.textContent = "Seu IMC é de: " + imc.toFixed(2)

    if (imc >= 18.5 && imc <= 24.9 ) {
        categoriaImc.textContent = "Resultado: Normal"
    } else if (imc >= 25 && imc <= 29.9) {
        categoriaImc.textContent = "Resultado: Sobrepeso"
    } else if (imc >= 30 && imc <= 39.9) {
        categoriaImc.textContent = "Resultado: Obesidade"
    } else if (imc >= 40) { 
        categoriaImc.textContent = "Resultado: Obesidade Grave"
    } else {
        categoriaImc.textContent = "Resultado Invalido (Verifique e insira os dados corretamente)"
    }

}