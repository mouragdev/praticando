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