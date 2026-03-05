class Formulario {

    constructor(){
        this.elementos = [];
    }

    agregarElemento(html){
        this.elementos.push(html);
    }

    mostrar(){
        return this.elementos.join("");
    }

}

class FormularioBuilder{

    constructor(){
        this.formulario = new Formulario();
    }

    agregarTitulo(texto){
        this.formulario.agregarElemento(`<h3>${texto}</h3>`);
        return this;
    }

    agregarInput(tipo, placeholder){
        this.formulario.agregarElemento(
            `<input type="${tipo}" placeholder="${placeholder}">`
        );
        return this;
    }

    agregarBoton(texto){
        this.formulario.agregarElemento(
            `<button>${texto}</button>`
        );
        return this;
    }

    obtenerFormulario(){
        return this.formulario;
    }

}

function crearFormularioA(){

    const builder = new FormularioBuilder();

    const formulario = builder
        .agregarTitulo("Formulario A")
        .agregarInput("text","Nombre")
        .agregarInput("email","Correo")
        .agregarBoton("Enviar")
        .obtenerFormulario();

    document.getElementById("contenedorFormulario").innerHTML =
    `<div class="formulario">${formulario.mostrar()}</div>`;
}

function crearFormularioB(){

    const builder = new FormularioBuilder();

    const formulario = builder
        .agregarTitulo("Formulario B")
        .agregarInput("text","Usuario")
        .agregarInput("password","Contraseña")
        .agregarInput("tel","Teléfono")
        .agregarBoton("Registrarse")
        .obtenerFormulario();

    document.getElementById("contenedorFormulario").innerHTML =
    `<div class="formulario">${formulario.mostrar()}</div>`;
}