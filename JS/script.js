const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault(); 

    const numero1 = Number(document.getElementById("numero1").value);
    const numero2 = Number(document.getElementById("numero2").value);

    const resultado = numero1 * numero2;

    const divResultado = document.getElementById("resultado");
   divResultado.innerHTML = "El resultado de la multiplicación es: " + resultado;
});
