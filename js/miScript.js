class ConvertidorDivisas {
    constructor() {
        this.form = document.getElementById("forma");
        this.input = document.getElementById("importe");
        this.select = document.getElementById("divisas");
        this.resultado = document.getElementById("resumen");

        if (this.form && this.input && this.select && this.resultado) {
            this.form.addEventListener("submit", (e) => {
                e.preventDefault();
                this.convertir();
            });
        } else {
            console.error("No se encontraron los elementos del formulario.");
        }
    }

    convertir() {
        const cantidad = parseFloat(this.input.value);
        const moneda = this.select.value;

        if (isNaN(cantidad) || cantidad <= 0) {
            this.resultado.innerHTML = "Ingresa una cantidad válida.";
            return;
        }

        let tasa = 0;
        let simbolo = "";

        switch (moneda) {
            case "USD": tasa = 0.055; simbolo = "$"; break;
            case "EUR": tasa = 0.051; simbolo = "€"; break;
            case "CAD": tasa = 0.073; simbolo = "C$"; break;
            case "ARS": tasa = 16.2; simbolo = "$"; break;
            default:
                this.resultado.innerHTML = "Selecciona una moneda válida.";
                return;
        }

        const total = cantidad * tasa;
        this.resultado.innerHTML = `Resultado: ${simbolo}${total.toFixed(2)}`;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new ConvertidorDivisas();
});