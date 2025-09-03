function calculateLove(){
    const name1 = document.getElementById("name1").value;
    const name2 = document.getElementById("name2").value;

    if(name1 && name2){
        const regexSoloLetras =/^[A-Z a-zÁÉÍÓÚáéíóú\s]+$/;
        if(!regexSoloLetras.test(name1)){
            document.getElementById("result").style.color = "red";
            document.getElementById("result").textContent = "El primer nombre no puede contener carácteres especiales ni números"
            return;
        }
        if(!regexSoloLetras.test(name2)){
            document.getElementById("result").style.color = "red";
            document.getElementById("result").textContent = "El segundo nombre no puede contener carácteres especiales ni números"
            return;
        }
        const hash = (name1 + name2).split('').reduce((acc, char) => acc +char.charCodeAt(0), 0);
        const lovePorcentage = hash % 101;
        if(lovePorcentage >90){
             confetti({
                particleCount: 150,
                spread: 80,
                origin: {y: 0.6}
             });
        }

           document.getElementById("result").style.color = 'green';
           document.getElementById("result").textContent = `Tienes un ${lovePorcentage}% de compatibilidad`
    }else{
        let mensaje = "Se te rompio el teclado o q we";
        if(!name1 && name2) mensaje = "El primer nombre esta vacio";
        if(!name2 && name1) mensaje = "La segunda persona no existe";

        const regexNumeros = /[0-9]/;
        if(name1 && regexNumeros.test(name1)) mensaje += "El primer nombre no debe tener numeros"
        if(name1 && regexNumeros.test(name2)) mensaje += "El segundo nombre no debe tener numeros"

        document.getElementById("result").style.color = 'red';
        document.getElementById("result").textContent = mensaje;
    }
}