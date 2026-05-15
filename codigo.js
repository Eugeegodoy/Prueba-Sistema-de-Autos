function operacion(){
    var a=parseInt(document.getElementById("n1").value);
    var b=parseInt(document.getElementById("n2").value);
    var op=document.getElementById("operar").value;
    var resultado;
    if (op=="1") {
        resultado=a+b;
    }
    if (op=="2") {
        resultado=a-b;
    }
    if (op=="3") {
        resultado=a*b;
    }

    document.getElementById("resultado2").textContent="El resultado es: "+resultado;
}


function validar() {
    var usuario=document.getElementById("usuario").value;
    var clave=document.getElementById("clave").value;
    
    if (usuario=="eugenia" && clave=="12345") {
        window.location.href="sistemas2.html";
    } else {
        alert("USUARIO INVÁLIDO");
    }
}


function limpiar() {
    document.getElementById("usuario").value="";
    document.getElementById("clave").value="";
}


function afiliar() {
    var ema=document.getElementById ("email").value
    document.getElementById("nombre").value="";
    document.getElementById("apellido").value="";
    document.getElementById("edad").value="";
    document.getElementById("email").value="";

    if (ema=="euge.godoy77@gmail.com") {
        document.getElementById("resultado3").textContent="USUARIO YA EXISTE"
    }
    else {
        document.getElementById("resultado3").textContent="USUARIO AFILIADO"
    }
}


function cotizar () {
    var mar=document.getElementById("marca").value;
    var ti=document.getElementById("tipo").value;

    if (mar=="1" && ti=="1") {
        document.getElementById("resultado4").textContent="$120.000"
    }

    if (mar=="1" && ti=="2") {
        document.getElementById("resultado4").textContent="$80.000"
    }

    if (mar=="1" && ti=="3") {
        document.getElementById("resultado4").textContent="$90.000"
    }

    if (mar=="1" && ti=="4") {
        document.getElementById("resultado4").textContent="$50.000"
    }
}
