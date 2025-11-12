class CalculadoraIMC {
    constructor(botonId, pesoId, alturaId, resultadoId, sexoId, edadId) {
        this.boton = document.getElementById(botonId);
        this.peso = document.getElementById(pesoId);
        this.altura = document.getElementById(alturaId);
        this.resultado = document.getElementById(resultadoId);
        this.sexo = document.getElementById(sexoId);
        this.edad = document.getElementById(edadId);

        if (this.boton && this.peso && this.altura && this.resultado && this.sexo && this.edad) {
            this.boton.addEventListener("click", () => this.calcular());
        } else {
            
        }
    }

    calcular() {
        const peso = parseFloat(this.peso.value);
        const altura = parseFloat(this.altura.value);
        const sexo = this.sexo.value;
        const edad = parseInt(this.edad.value);

        if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0 || !sexo || isNaN(edad) || edad <= 0) {
            this.resultado.innerHTML = "Ingresa valores válidos. Completa todos los campos correctamente";
            return;
        }

        const imc = peso / (altura * altura);
        let categoria = "";

        if (imc < 18.5) categoria = "Bajo peso";
        else if (imc < 25) categoria = "Normal";
        else if (imc < 30) categoria = "Sobrepeso";
        else categoria = "Obesidad";

        this.resultado.innerHTML = `Tu IMC es: <strong>${imc.toFixed(2)}</strong><br>
            Tu categoría es: <strong>${categoria}</strong>`;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new CalculadoraIMC("btnIMC", "peso", "altura", "resultadoIMC", "sexo", "edad");
});