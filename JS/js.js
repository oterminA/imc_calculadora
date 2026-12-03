let calcular = document.getElementsByTagName('button')[0]; //RE IMPORTANTE EL [0]!!!! PORQUE SI NO LO PONGO NO ME TOMA EL BOTON, O NO SÉ QUE PASA PERO NO FUNCIONA SIN ESO, debe ser xq es como un class

calcular.addEventListener('click', calculo);

function calculo(e) {
    e.preventDefault();

    let limpiar = document.getElementsByTagName('button')[1]; //para poder tomar al otro boton
    limpiar.addEventListener('click', () => {
        resultado.textContent = "";
        msjError.textContent = "";
        alturaInput.value = "";
        pesoInput.value = "";
        pesoInput.style.border = "";
        alturaInput.style.border = "";
        resultado.dataset.estado = "default";
    })

    let alturaInput = document.getElementById('altura');
    let pesoInput = document.getElementById('peso');
    let resultado = document.getElementById('resultado');
    let msjError = document.querySelector('#error');

    if (alturaInput.value == "") {
        alturaInput.style.border = "1px solid red";
        msjError.textContent = "Campo/s requerido/s.";
    } else {
        alturaInput.style.border = "";
        msjError.textContent = " ";
    }

    if (pesoInput.value == "") {
        pesoInput.style.border = "1px solid red";
        msjError.textContent = "Campo/s requerido/s.";
    } else {
        pesoInput.style.border = "";
        msjError.textContent = "";
    }


    if ((alturaInput.value !== "") && (pesoInput.value !== "")) {
        let calculoAltura;
        let operacion;

        calculoAltura = (parseFloat(alturaInput.value) * parseFloat(alturaInput.value));

        operacion = parseFloat(parseInt(pesoInput.value) / calculoAltura);

        if (operacion < 18.50) {
            resultado.textContent = "Bajo peso";
            resultado.dataset.estado = 'bajo';
        } else if ((operacion >= 18.50) && (operacion < 24.90)) {
            resultado.textContent = "Peso normal";
            resultado.dataset.estado = 'normal';
        } else if ((operacion >= 25.00) && (operacion < 29.90)) {
            resultado.textContent = "Sobrepeso";
            resultado.dataset.estado = 'sobrepeso';
        } else if ((operacion >= 30.00) && (operacion < 34.90)) {
            resultado.textContent = "Obesidad clase I";
            resultado.dataset.estado = 'obI';
        } else if ((operacion >= 35.00) && (operacion < 39.90)) {
            resultado.textContent = "Obesidad clase II";
            resultado.dataset.estado = 'obII';
        } else if ((operacion >= 40.00)) {
            resultado.textContent = "Obesidad clase III";
            resultado.dataset.estado = 'obIII';
        }
    }

}
